import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import remarkDiagrams, { diagramOptions } from "../../plugins/remark-diagrams.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));

function render(options, url, alt) {
  const image = { type: "image", url, alt };
  remarkDiagrams(options)?.({ type: "root", children: [image] });
  return image;
}

test("every locale translates the shared drawings, including the chart on the English fallback page", () => {
  for (const dir of readdirSync(path.join(root, "i18n"), { withFileTypes: true })) {
    if (!dir.isDirectory() || dir.name === "en") continue;
    const options = diagramOptions(root, dir.name);
    for (const [url, source] of Object.entries(options.drawings)) {
      const title = source.match(/<title>(.*?)<\/title>/)[1];
      const fallback = url.endsWith("/hardware-requirements.svg");
      const image = render(options, url, fallback ? title : "A & B");
      const svg = Buffer.from(image.url.split(",")[1], "base64").toString();
      assert.notEqual(image.alt, title);
      assert.ok(svg.includes(fallback ? image.alt : "<title>A &amp; B</title>"));
      assert.equal(image.data.hProperties.width, source.match(/width="(\d+)"/)[1]);
      assert.notDeepEqual(
        svg.match(/<text[^>]*>.*?<\/text>/g),
        source.match(/<text[^>]*>.*?<\/text>/g),
        dir.name + url,
      );
    }
  }
});

test("English and screenshots use the normal image pipeline", () => {
  const diagram = "/img/diagrams/nostr.svg";
  const screenshot = "/img/apps/seedit-old.webp";
  assert.equal(render(diagramOptions(root, "en"), diagram, "Nostr").url, diagram);
  assert.equal(render(diagramOptions(root, "it"), screenshot, "Seedit").url, screenshot);
});

test("missing translations fail the build instead of leaking English labels", () => {
  const options = diagramOptions(root, "it");
  delete options.labels.Reader;
  assert.throws(
    () => render(options, "/img/diagrams/nostr.svg", "Nostr"),
    /Missing it diagram label: Reader/,
  );
});

test("the live dev server without a locale uses the English diagrams", () => {
  assert.deepEqual(diagramOptions(root, "undefined"), {});
});
