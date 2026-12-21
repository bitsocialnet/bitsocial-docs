import clsx from "clsx";
import Link from "@docusaurus/Link";
import { translate } from "@docusaurus/Translate";

function tr(id: string, message: string, description: string) {
  return translate({ id, message, description });
}

const protocolCards = [
  {
    to: "/custom-challenges/",
    eyebrow: tr(
      "docs.home.protocol.card.antiSpam.eyebrow",
      "Anti-spam",
      "Eyebrow label for the custom challenges card on the docs home page.",
    ),
    title: tr(
      "docs.home.protocol.card.antiSpam.title",
      "Custom challenges",
      "Title for the custom challenges card on the docs home page.",
    ),
    body: tr(
      "docs.home.protocol.card.antiSpam.body",
      "Why each community can choose its own anti-spam policy instead of inheriting a global moderation stack.",
      "Description for the custom challenges card on the docs home page.",
    ),
  },
  {
    to: "/local-moderation/",
    eyebrow: tr(
      "docs.home.protocol.card.moderation.eyebrow",
      "Moderation",
      "Eyebrow label for the local moderation card on the docs home page.",
    ),
    title: tr(
      "docs.home.protocol.card.moderation.title",
      "Local moderation",
      "Title for the local moderation card on the docs home page.",
    ),
    body: tr(
      "docs.home.protocol.card.moderation.body",
      'What "no global bans" means in practice, and what still gets moderated locally by communities and apps.',
      "Description for the local moderation card on the docs home page.",
    ),
  },
  {
    to: "/identity-and-ownership/",
    eyebrow: tr(
      "docs.home.protocol.card.ownership.eyebrow",
      "Ownership",
      "Eyebrow label for the identity and ownership card on the docs home page.",
    ),
    title: tr(
      "docs.home.protocol.card.ownership.title",
      "Identity and community ownership",
      "Title for the identity and ownership card on the docs home page.",
    ),
    body: tr(
      "docs.home.protocol.card.ownership.body",
      "How keys, hosting delegation, and replaceable infrastructure fit together without turning service providers into custodians.",
      "Description for the identity and ownership card on the docs home page.",
    ),
  },
] as const;

const roadmapCards = [
  {
    to: "/flagship-bitsocial-app/",
    eyebrow: tr("docs.home.roadmap.card.flagship.eyebrow", "Phase 2", "Roadmap card eyebrow."),
    title: tr(
      "docs.home.roadmap.card.flagship.title",
      "Decentralize Twitter/X",
      "Roadmap card title for the Phase 2 Twitter/X alternative page.",
    ),
    body: tr(
      "docs.home.roadmap.card.flagship.body",
      "A focused, text-first public conversation client with replaceable feeds, algorithms, RPCs, and self-hostable profile nodes.",
      "Roadmap card description for the Phase 2 Twitter/X alternative page.",
    ),
  },
  {
    to: "/bitsocial-network/",
    eyebrow: tr("docs.home.roadmap.card.network.eyebrow", "Phase 3", "Roadmap card eyebrow."),
    title: tr(
      "docs.home.roadmap.card.network.title",
      "Bitsocial Chain",
      "Roadmap card title for Bitsocial Chain.",
    ),
    body: tr(
      "docs.home.roadmap.card.network.body",
      "The proposed Ethereum L2 appchain economic layer for .bso names, awards, tipping, monetization, and shared app network effects.",
      "Roadmap card description for Bitsocial Chain.",
    ),
  },
  {
    to: "/scale-bitsocial-economies/",
    eyebrow: tr("docs.home.roadmap.card.economies.eyebrow", "Phase 4", "Roadmap card eyebrow."),
    title: tr(
      "docs.home.roadmap.card.economies.title",
      "Scale Bitsocial economies",
      "Roadmap card title for the scale Bitsocial economies page.",
    ),
    body: tr(
      "docs.home.roadmap.card.economies.body",
      "Funding and infrastructure pluralism for many RPCs, media hosts, discovery services, operators, and developers.",
      "Roadmap card description for the scale Bitsocial economies page.",
    ),
  },
  {
    to: "/decentralize-all-social-media/",
    eyebrow: tr("docs.home.roadmap.card.social.eyebrow", "Phase 5", "Roadmap card eyebrow."),
    title: tr(
      "docs.home.roadmap.card.social.title",
      "Decentralize all social media",
      "Roadmap card title for the decentralize all social media page.",
    ),
    body: tr(
      "docs.home.roadmap.card.social.body",
      "The long tail: blogging, crowdfunding, video, niche clients, grants, and many independent builders.",
      "Roadmap card description for the decentralize all social media page.",
    ),
  },
] as const;

const appCards = [
  {
    to: "/apps/5chan/",
    eyebrow: tr("docs.home.apps.card.5chan.eyebrow", "Imageboard", "Apps card eyebrow for 5chan."),
    title: "5chan",
    body: tr(
      "docs.home.apps.card.5chan.body",
      "A decentralized imageboard where anyone can create and own boards, and multiple boards compete for each directory slot.",
      "Apps card description for 5chan.",
    ),
  },
  {
    to: "/apps/seedit/",
    eyebrow: tr("docs.home.apps.card.seedit.eyebrow", "Forum", "Apps card eyebrow for Seedit."),
    title: "Seedit",
    body: tr(
      "docs.home.apps.card.seedit.body",
      "An old.reddit-style alternative where communities are user-owned and compete for default listing slots.",
      "Apps card description for Seedit.",
    ),
  },
  {
    to: "/apps/bitbones/",
    eyebrow: tr(
      "docs.home.apps.card.bitbones.eyebrow",
      "Developer client",
      "Eyebrow for the bitbones card on the docs home page.",
    ),
    title: "bitbones",
    body: tr(
      "docs.home.apps.card.bitbones.body",
      "Inspect a post alongside its raw data and see which communities supply the feed.",
      "Body for the bitbones card on the docs home page.",
    ),
  },
  {
    to: "/apps/modelswarm/",
    eyebrow: tr(
      "docs.home.apps.card.modelswarm.eyebrow",
      "Experimental",
      "Eyebrow for the ModelSwarm card on the docs home page.",
    ),
    title: "ModelSwarm",
    body: tr(
      "docs.home.apps.card.modelswarm.body",
      "Find open-weight models and compare runs of the same file on different hardware.",
      "Body for the ModelSwarm card on the docs home page.",
    ),
  },
  {
    to: "/apps/wetube/",
    eyebrow: tr(
      "docs.home.apps.card.wetube.eyebrow",
      "Early preview",
      "Eyebrow for the WeTube card on the docs home page.",
    ),
    title: "WeTube",
    body: tr(
      "docs.home.apps.card.wetube.body",
      "Watch videos from creator-owned channels and switch sources when a host goes offline.",
      "Body for the WeTube card on the docs home page.",
    ),
  },
] as const;

const developerToolCards = [
  {
    to: "/build-your-own-client/",
    eyebrow: tr(
      "docs.home.devtools.card.buildClient.eyebrow",
      "Clients",
      "Developer tools card eyebrow for the build your own client page.",
    ),
    title: tr(
      "docs.home.devtools.card.buildClient.title",
      "Build your own client",
      "Developer tools card title for the build your own client page.",
    ),
    body: tr(
      "docs.home.devtools.card.buildClient.body",
      "A builder guide for independent Bitsocial clients across imageboards, forums, profile apps, and niche social products.",
      "Developer tools card description for the build your own client page.",
    ),
  },
  {
    to: "/developer-tools/react-hooks/",
    eyebrow: "React",
    title: tr(
      "docs.home.devtools.card.reactHooks.title",
      "React Hooks",
      "Developer tools card title for React Hooks.",
    ),
    body: tr(
      "docs.home.devtools.card.reactHooks.body",
      "A hooks API for fetching feeds, comments, profiles, publishing content, and managing accounts - all without a central server.",
      "Developer tools card description for React Hooks.",
    ),
  },
  {
    to: "/developer-tools/cli/",
    eyebrow: "CLI",
    title: tr(
      "docs.home.devtools.card.cli.title",
      "Bitsocial CLI",
      "Developer tools card title for Bitsocial CLI.",
    ),
    body: tr(
      "docs.home.devtools.card.cli.body",
      "Command-line interface for running a P2P node, creating communities, and managing settings.",
      "Developer tools card description for Bitsocial CLI.",
    ),
  },
] as const;

const antiSpamCards = [
  {
    to: "/anti-spam/spamblocker/",
    eyebrow: tr(
      "docs.home.antispam.card.spamBlocker.eyebrow",
      "Risk scoring",
      "Anti-spam card eyebrow for SpamBlocker.",
    ),
    title: tr(
      "docs.home.antispam.card.spamBlocker.title",
      "SpamBlocker",
      "Anti-spam card title for SpamBlocker.",
    ),
    body: tr(
      "docs.home.antispam.card.spamBlocker.body",
      "A centralized risk-scoring service with OAuth and CAPTCHA challenges, dynamic rate limiting, and a network indexer.",
      "Anti-spam card description for SpamBlocker.",
    ),
  },
  {
    to: "/anti-spam/captcha-canvas-challenge/",
    eyebrow: tr(
      "docs.home.antispam.card.captcha.eyebrow",
      "Image captcha",
      "Anti-spam card eyebrow for Captcha Canvas.",
    ),
    title: tr(
      "docs.home.antispam.card.captcha.title",
      "Captcha Canvas",
      "Anti-spam card title for Captcha Canvas.",
    ),
    body: tr(
      "docs.home.antispam.card.captcha.body",
      "Generates image captchas with configurable characters, dimensions, and colors.",
      "Anti-spam card description for Captcha Canvas.",
    ),
  },
  {
    to: "/anti-spam/voucher-challenge/",
    eyebrow: tr(
      "docs.home.antispam.card.voucher.eyebrow",
      "Invite codes",
      "Anti-spam card eyebrow for Voucher Challenge.",
    ),
    title: tr(
      "docs.home.antispam.card.voucher.title",
      "Voucher Challenge",
      "Anti-spam card title for Voucher Challenge.",
    ),
    body: tr(
      "docs.home.antispam.card.voucher.body",
      "Gate publishing behind unique voucher codes distributed by community owners to trusted users.",
      "Anti-spam card description for Voucher Challenge.",
    ),
  },
  {
    to: "/anti-spam/evm-contract-call/",
    eyebrow: tr(
      "docs.home.antispam.card.evm.eyebrow",
      "On-chain",
      "Anti-spam card eyebrow for EVM Contract Call.",
    ),
    title: tr(
      "docs.home.antispam.card.evm.title",
      "EVM Contract Call",
      "Anti-spam card title for EVM Contract Call.",
    ),
    body: tr(
      "docs.home.antispam.card.evm.body",
      "Verify on-chain conditions - token balances, NFT ownership, or any smart contract state - before allowing a post.",
      "Anti-spam card description for EVM Contract Call.",
    ),
  },
] as const;

const infrastructureCards = [
  {
    to: "/infrastructure/bso-resolver/",
    eyebrow: tr(
      "docs.home.infrastructure.card.bso.eyebrow",
      "Names",
      "Infrastructure card eyebrow for BSO Resolver.",
    ),
    title: tr(
      "docs.home.infrastructure.card.bso.title",
      "BSO Resolver",
      "Infrastructure card title for BSO Resolver.",
    ),
    body: tr(
      "docs.home.infrastructure.card.bso.body",
      "Reads the “bitsocial” text record in the .bso registry to find the public key for a name.",
      "Infrastructure card description for BSO Resolver.",
    ),
  },
  {
    to: "/infrastructure/telegram-bots/",
    eyebrow: tr(
      "docs.home.infrastructure.card.telegram.eyebrow",
      "Bots",
      "Infrastructure card eyebrow for Telegram Bots.",
    ),
    title: tr(
      "docs.home.infrastructure.card.telegram.title",
      "Telegram Bots",
      "Infrastructure card title for Telegram Bots.",
    ),
    body: tr(
      "docs.home.infrastructure.card.telegram.body",
      "Feed bots that monitor Bitsocial communities and forward new posts to Telegram channels.",
      "Infrastructure card description for Telegram Bots.",
    ),
  },
  {
    to: "/infrastructure/bitsocial-seeder/",
    eyebrow: tr(
      "docs.home.infrastructure.card.bitsocial-seeder.eyebrow",
      "Availability",
      "Eyebrow for the Bitsocial Seeder card on the docs home page.",
    ),
    title: "Bitsocial Seeder",
    body: tr(
      "docs.home.infrastructure.card.bitsocial-seeder.body",
      "Keep community pages reachable when few desktop readers are online.",
      "Body for the Bitsocial Seeder card on the docs home page.",
    ),
  },
  {
    to: "/infrastructure/bitsocial-indexer/",
    eyebrow: tr(
      "docs.home.infrastructure.card.bitsocial-indexer.eyebrow",
      "Search",
      "Eyebrow for the Bitsocial Indexer card on the docs home page.",
    ),
    title: "Bitsocial Indexer",
    body: tr(
      "docs.home.infrastructure.card.bitsocial-indexer.body",
      "Build a searchable archive of the communities you choose.",
      "Body for the Bitsocial Indexer card on the docs home page.",
    ),
  },
  {
    to: "/infrastructure/5archive/",
    eyebrow: tr(
      "docs.home.infrastructure.card.5archive.eyebrow",
      "Board archive",
      "Eyebrow for the 5archive card on the docs home page.",
    ),
    title: "5archive",
    body: tr(
      "docs.home.infrastructure.card.5archive.body",
      "Search archived 5chan threads and replies by board or keyword.",
      "Body for the 5archive card on the docs home page.",
    ),
  },
  {
    to: "/infrastructure/seedit-archive/",
    eyebrow: tr(
      "docs.home.infrastructure.card.seedit-archive.eyebrow",
      "Community archive",
      "Eyebrow for the Seedit Archive card on the docs home page.",
    ),
    title: "Seedit Archive",
    body: tr(
      "docs.home.infrastructure.card.seedit-archive.body",
      "Search public Seedit posts and comments, including discussions that have left the active feed.",
      "Body for the Seedit Archive card on the docs home page.",
    ),
  },
] as const;

const contributorCards = [
  {
    to: "/agent-playbooks/",
    eyebrow: tr(
      "docs.home.contributor.card.playbooks.eyebrow",
      "Workflow",
      "Contributor reference card eyebrow for playbooks.",
    ),
    title: tr(
      "docs.home.contributor.card.playbooks.title",
      "Contributor playbooks",
      "Contributor reference card title for playbooks.",
    ),
    body: tr(
      "docs.home.contributor.card.playbooks.body",
      "Hooks setup, bug investigation, translation workflow, long-running agent handoffs, and other repo-specific operating rules.",
      "Contributor reference card description for playbooks.",
    ),
  },
  {
    to: "/agent-playbooks/templates/",
    eyebrow: tr(
      "docs.home.contributor.card.templates.eyebrow",
      "Templates",
      "Contributor reference card eyebrow for templates.",
    ),
    title: tr(
      "docs.home.contributor.card.templates.title",
      "Progress and feature-list templates",
      "Contributor reference card title for templates.",
    ),
    body: tr(
      "docs.home.contributor.card.templates.body",
      "Reference documents for long-running work, including the machine-readable feature list template used by the repo workflow.",
      "Contributor reference card description for templates.",
    ),
  },
] as const;

const sections = [
  {
    title: tr(
      "docs.home.protocol.kicker",
      "Protocol notes",
      "Section kicker for the protocol notes section on the docs home page.",
    ),
    cards: protocolCards,
  },
  {
    title: tr(
      "docs.home.roadmap.kicker",
      "Roadmap detail",
      "Section kicker for the roadmap section.",
    ),
    cards: roadmapCards,
  },
  {
    title: tr(
      "docs.home.apps.kicker",
      "Apps",
      "Section kicker for the apps section on the docs home page.",
    ),
    cards: appCards,
  },
  {
    title: tr(
      "docs.home.devtools.kicker",
      "Developer tools",
      "Section kicker for the developer tools section on the docs home page.",
    ),
    cards: developerToolCards,
  },
  {
    title: tr(
      "docs.home.antispam.kicker",
      "Anti-spam challenges",
      "Section kicker for the anti-spam challenges section on the docs home page.",
    ),
    cards: antiSpamCards,
  },
  {
    title: tr(
      "docs.home.infrastructure.kicker",
      "Infrastructure",
      "Section kicker for the infrastructure section on the docs home page.",
    ),
    cards: infrastructureCards,
  },
  {
    title: tr(
      "docs.home.contributor.kicker",
      "Contributor reference",
      "Section kicker for the contributor reference section on the docs home page.",
    ),
    cards: contributorCards,
  },
] as const;

export default function DocsHome() {
  return (
    <div className="docs-home">
      <section className="docs-home__hero">
        <h1>Bitsocial Docs</h1>
        <p className="docs-home__lede">
          {tr(
            "docs.home.hero.heading",
            "Protocol notes, roadmap detail, and contributor playbooks.",
            "Main heading on the docs home hero section.",
          )}
        </p>
        <div className="docs-home__actions" data-pagefind-ignore>
          <Link className="docs-button docs-button--solid" to="/local-moderation/">
            {tr(
              "docs.home.hero.action.localModeration",
              "Local moderation",
              "Primary docs home CTA linking to the local moderation doc.",
            )}
          </Link>
          <Link className="docs-button docs-button--glass" to="/search/">
            {tr(
              "docs.home.hero.action.searchDocs",
              "Search docs",
              "Primary docs home CTA linking to the docs search page.",
            )}
          </Link>
        </div>
      </section>

      {sections.map(({ title, cards }) => (
        <section key={cards[0].to} className="docs-home__section">
          <h2>{title}</h2>
          <div
            className={clsx("docs-home__grid", cards.length === 3 && "docs-home__grid--trio")}
            data-pagefind-ignore
          >
            {cards.map((card) => (
              <Link key={card.to} className="docs-card" to={card.to}>
                <span className="docs-card__eyebrow">{card.eyebrow}</span>
                <strong>{card.title}</strong>
                <span>{card.body}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
