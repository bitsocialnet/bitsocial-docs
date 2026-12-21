---
title: Bitsocial and Aether
description: How Aether's peer-to-peer discussion boards compare with Bitsocial on moderator elections, local filtering, proof of work and how long posts stay online.
---

# Bitsocial and Aether

[Aether](https://getaether.net/) is a peer-to-peer discussion app with topic boards, threaded
conversations and votes. Like [Seedit](/apps/seedit/), it lets people start a community without
asking a platform operator for a place to host it.

The two give a moderator's decision different meanings. In Aether, two people can have the same
copy of a thread and disagree about which replies to hide. In Bitsocial, the community's node
decides which replies become part of the thread in the first place.

## How Aether works

- **Replication.** Aether peers try to keep a copy of the network's recent text, including posts
  from boards the reader has never opened. They exchange changes when they connect. Each client
  builds its own view of the boards and threads from that shared data. See
  [Aether's technical overview](https://getaether.net/docs/tech/).
- **Identity and spam.** Users sign their contributions with a keypair. Each change, including a
  vote, also carries a proof of work based on Hashcash. The sender spends computing time to produce
  it and peers check it before accepting the change.
- **Retention.** The client [defaults to 180 days](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/services/configstore/defaults.go#L85-L88)
  for both network and local history. When a peer runs up against its time or space limit, it
  starts discarding content with the oldest activity.
- **Moderation.** The board creator can appoint moderators. Their actions appear in a public log,
  and a reader can disable a moderator locally. In Aether's
  [moderation model](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/frontend/festructs/festructs.go#L1326-L1337),
  the reader's own choices take priority over the board's defaults.

## Where they differ

### What happens when a moderator removes a reply

![After a removal, Aether readers may see different results. A removal accepted by the Bitsocial node changes the shared thread for both readers.](/img/diagrams/aether.svg)

Suppose a moderator removes a reply as off topic. Aether distributes the moderation action along
with the discussion. A reader who trusts that moderator sees the reply hidden. Someone who has
disabled the moderator can still see it in their copy. Both can stay on the same board.

In Bitsocial, the community node checks the moderator's signed request against the roles the owner
has assigned. If it accepts the removal, the community publishes that change to everyone. Someone
who saved the original reply may still have a copy. Each app can also filter what it displays.
See [Local Moderation](/local-moderation/).

### Who chooses the moderators

Aether's [election rules](https://getaether.net/docs/faq/voting_and_elections/) describe a
continuous ballot. Contributors can vote to add a moderator or remove one. Public votes last six
months, and the result sets the default for readers who have made no choice of their own. The
[Elections tab in the published client source](https://github.com/aethereans/aether-app/blob/d054809743b03e0167299abb680a622888763a71/aether-core/aether/client/src/app/components/locations/boardscope/elections.vue#L1-L10)
still shows a placeholder. The FAQ describes the intended voting process, and that version of
the tab offers no way to cast a ballot.

In Bitsocial, the owner chooses the moderators of a particular community. Two communities with
different moderation teams can compete for the same topic in an app's [directory](/directories/).
If a different community wins the `/s/funny` route in Seedit, new visitors land there. The old
community keeps its moderators, posts and address.

### Where spam is stopped

Aether makes mass posting expensive by requiring work for each change. Once a post passes the
network's checks, peers can copy it even if their readers hide it. In Bitsocial, each community
can run a different [challenge](/custom-challenges/) before a post enters its feed. One can ask
for a captcha while another checks an allowlist. Rejected posts stay out of that community's
published data.

### What each reader has to store

Aether's broad replication lets a reader open another board from data already on disk. It also
means a new installation has to catch up on activity well beyond the reader's subscriptions.

A Bitsocial client fetches the communities and threads the reader opens. The community's node and
peers that seed the content serve it. Communities choose their own retention policies, so a
short-lived imageboard and a forum with years of history can use the same protocol. New posts
depend on the community's node being reachable. See
[Where Posts Live and How Long They Last](/content-persistence/).

## Project status

The last entry in Aether's [desktop changelog](https://getaether.net/docs/changelog/) is
`2.0.0.dev.15` from November 2020. The original client's default branch had its
[last commit](https://github.com/aethereans/aether-app/commit/d054809743b03e0167299abb680a622888763a71)
in July 2021. How many peers still exchange posts is unknown.

## Comparison

| Question          | Aether                                                              | Bitsocial                                                             |
| ----------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Category          | Peer-to-peer discussion app                                         | Peer-to-peer community network                                        |
| Identity          | User keypairs                                                       | Ed25519 keypairs for users and communities                            |
| What a peer keeps | Recent text across boards                                           | Content from the communities it reads or seeds                        |
| Posting           | Peers exchange signed changes directly                              | The community node accepts or rejects each post                       |
| Spam control      | Proof of work on each change                                        | Challenges chosen by each community                                   |
| Moderation        | Public actions that readers can override locally                    | Owners assign roles and the community node applies decisions          |
| Retention         | 180 days by default, subject to local limits                        | Each community sets its own policy                                    |
| Browser           | Desktop client with a bundled peer                                  | Peer-to-peer node inside a browser tab                                |
| Main tradeoff     | Readers can choose moderators, but peers copy unrelated discussions | Readers fetch selectively, but new posts depend on the community node |
