---
title: Bitsocial and ZeroNet
description: How ZeroNet and its ZeroTalk forum compare with Bitsocial on peer hosting, posting permissions, spam control and what happens when the owner goes offline.
---

# Bitsocial and ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) lets visitors to a website download its files
from one another and serve them to the next visitor. [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk)
is a forum built on it, with threads, replies and upvotes much like [Seedit](/apps/seedit/).

In both ZeroTalk and Bitsocial, readers can help keep a discussion online. What happens if the
owner's node goes offline? In ZeroTalk, authors who already have permission can keep posting
through other peers. In Bitsocial, readers can still serve copies, but new replies have to wait
for the community's node.

## How ZeroNet works

- **Sites.** A site's address comes from a public key. The owner signs a `content.json` file that
  lists the site's files and their hashes. Peers check the signature and hashes before accepting an
  update. ZeroNet uses Bitcoin's address and signature formats without putting sites or updates on
  the Bitcoin blockchain. See the [ZeroNet FAQ](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain).
- **Finding peers.** The local ZeroNet client asks BitTorrent trackers for peers serving the site.
  It downloads files from those peers, serves them to other visitors and fetches changes as the
  site is updated. The browser opens the local client's web interface.
- **Multiple authors.** The site owner can give other keys permission to sign files in specific
  directories. The site's [rules for user content](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents)
  can limit file names and sizes, specify which certificate issuers to accept and block individual
  authors.
- **Forum posts.** In [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk),
  each author has a directory with a `data.json` file. When someone replies, their client
  [writes and publishes the update](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165).
  Peers can verify the author's signature and certificate against the forum's rules themselves.

## Where they differ

### Who accepts a reply

![ZeroTalk peers can verify an authorized author’s file themselves. A Bitsocial reply needs the community node’s approval.](/img/diagrams/zeronet.svg)

A ZeroTalk owner sets the rules in advance. Once the author has a certificate from an accepted
issuer, neither the issuer nor the site owner has to sign each reply. Peers that have the site's
rules can accept the author's new file directly. The owner still controls changes to the site
itself, including which issuers it trusts.

A Bitsocial author signs the reply and sends it to the community's node. That node checks the
publication, runs the community's challenge and decides whether to include the reply. Other peers
can spread the result, but seeding a community gives them no authority to accept posts for it.
See [Peer-to-Peer Protocol](/peer-to-peer-protocol/).

### Spam control

The [ZeroTalk example configuration](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24)
accepts certificates from `zeroid.bit` and `kxoid.bit` and gives each author a default allowance
of 20,000 bytes. The rules can give one author more space or bar them entirely. A newcomer needs
an issuer the site trusts, even if plenty of peers are serving the forum. Other ZeroNet sites can
choose different rules.

Bitsocial users can generate a keypair locally. Each community operator can run its own code
before accepting a post. For example, a community can ask a first-time poster to solve a captcha
and let a returning contributor skip it. See [Custom Anti-Spam Challenges](/custom-challenges/).

### What stays online

A ZeroNet peer keeps a local copy of the site, including the code that displays it. A visitor can
reopen downloaded pages offline. A new visitor still needs a reachable peer with the files.

In Bitsocial the community and the app are separate. [5chan](/apps/5chan/) and Seedit can display
the same community with different layouts. If the community's node stops, peers can serve the last
published version while its signed record remains valid. After that record expires, a reader with
a post's content identifier can still fetch it if a peer has kept it. See
[Where Posts Live and How Long They Last](/content-persistence/).

### Browser

ZeroNet's usual setup runs a separate client on the visitor's machine. Bitsocial apps can run a
peer-to-peer node inside the browser tab. Desktop users can also help seed the communities they
read. See [Browser Peer-to-Peer](/browser-p2p/).

## Project status

The [last commit](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96)
on the original ZeroNet repository's default branch was on January 25, 2021. This comparison
covers that client and the original ZeroTalk example. Forks such as
[ZeroNetX](https://github.com/ZeroNetX/ZeroNet) have their own development histories.

## Comparison

| Question             | ZeroNet and ZeroTalk                                                               | Bitsocial                                                           |
| -------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Category             | Peer-to-peer websites, including forums                                            | Peer-to-peer community network                                      |
| Identity             | Site keys and, in ZeroTalk, certified author keys                                  | Ed25519 keypairs for users and communities                          |
| Where posts live     | Author files copied by peers serving the site                                      | The community's node and peers that seed its content                |
| Who accepts posts    | Each peer checks the site's signed rules                                           | The community's node                                                |
| Spam control         | Accepted issuers, file limits and bans in ZeroTalk                                 | Each community chooses its own challenges                           |
| Owner's node offline | Certified authors can still publish to peers                                       | Peers can serve copies, but new posts wait                          |
| Browser              | Web interface served by a local client                                             | Peer-to-peer node inside a browser tab                              |
| Main tradeoff        | Posting can continue without the owner, but newcomers depend on an accepted issuer | Flexible checks on each post, but the community node must be online |
