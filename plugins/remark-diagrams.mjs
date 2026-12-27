import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { visit } from "unist-util-visit";

// Product names, protocol terms, chart values and example identifiers.
const invariant = new Set([
  "SQLite",
  "Mastodon",
  "Bitsocial",
  "Aether",
  "Ethereum L1",
  "Bluesky",
  "AppView",
  "WebSocket",
  "Farcaster",
  "Cast",
  "Snapchain",
  "Node.js",
  "Kubo",
  "Lapis",
  "Mirage",
  "Pubsub",
  "Quorum",
  "IPFS / libp2p",
  "Reticulum",
  "Scuttlebutt",
  "Urbit",
  "ZeroTalk",
  "A",
  "B",
  "A1",
  "B1",
  "A2",
  "B2",
  "/s/funny",
  "0",
  "1",
  "1.66 GB",
  "210 MB",
  "6.4 GB",
  "914 MB",
]);

// Pass the inputs as plugin options so Docusaurus invalidates its MDX cache
// when either a shared drawing or this locale's labels change.
export function diagramOptions(root, locale) {
  // `docusaurus start` without --locale sets the variable to the string "undefined".
  if (!locale || locale === "undefined" || locale === "en") return {};
  const directory = path.join(root, "static/img/diagrams");
  const drawings = Object.fromEntries(
    readdirSync(directory)
      .filter((name) => name.endsWith(".svg"))
      .map((name) => [`/img/diagrams/${name}`, readFileSync(path.join(directory, name), "utf8")]),
  );
  const labels = JSON.parse(readFileSync(path.join(root, "i18n", locale, "diagrams.json"), "utf8"));
  return { locale, drawings, labels };
}

function escapeText(text) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export default function remarkDiagrams({ locale, drawings, labels }) {
  if (!locale) return;
  return (tree) => {
    visit(tree, "image", (node) => {
      const source = drawings[node.url];
      if (!source) return;

      // Fallback pages may have an English Markdown description.
      node.alt = labels[node.alt] ?? node.alt;
      const svg = source
        .replace(/<title>.*?<\/title>/, () => `<title>${escapeText(node.alt)}</title>`)
        .replace(/<text([^>]*)>([^<]+)<\/text>/g, (_, attributes, key) => {
          if (invariant.has(key)) return _;
          const entry = labels[key];
          if (!entry) throw new Error(`Missing ${locale} diagram label: ${key}`);
          // Constrain only labels that would otherwise cross a column boundary.
          const [text, width] = Array.isArray(entry) ? entry : [entry];
          const fit = width ? ` textLength="${width}" lengthAdjust="spacingAndGlyphs"` : "";
          const direction = /[\u0590-\u08ff]/u.test(text) ? ' direction="rtl"' : "";
          return `<text${attributes}${fit}${direction}>${escapeText(text)}</text>`;
        });
      const [, width, height] = source.match(/width="(\d+)" height="(\d+)"/);
      node.data = { ...node.data, hProperties: { width, height } };
      node.url = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
    });
  };
}
