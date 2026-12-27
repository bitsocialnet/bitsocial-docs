---
title: Bitsocial and Freenet
description: How Freenet and its River chat app compare with Bitsocial on hosting, moderation, privacy and who can accept messages while a room's creator is offline.
---

# Bitsocial and Freenet

[Freenet](https://freenet.org/) is a peer-to-peer network for running applications. Its group
chat app, [River](https://github.com/freenet/river), gives each room an owner, members and rules.
Freenet peers store the room and check new messages, so members can keep talking while the
creator is offline. A Bitsocial community can also have many peers serving its posts, but only
the community's own node can accept a new one. **Bitsocial makes that choice so each community
can run any spam check it can express in code.**

![River peers check messages while the owner is offline. The Bitsocial community node runs custom checks. If it stops, posting pauses and peers can still serve copies.](/img/diagrams/freenet.svg)

Two projects have used the name Freenet. This page covers the network originally called Locutus,
which took the Freenet name in 2023. The older anonymous publishing network continues as
[Hyphanet](https://www.hyphanet.org/freenet-renamed-to-hyphanet.html).

## How Freenet works

- **Contracts.** An app defines its data and the rules for changing it in a small WebAssembly
  program called a contract. Peers that store copies run the same code to check and merge updates.
  Freenet has no blockchain, and a change to one room needs no agreement from the rest of the
  network. See [How River works](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#how-it-works).
- **Rooms.** Each River room has its own contract. It holds the owner's signed settings, the
  member list, bans and a limited number of recent messages. The
  [message checks](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/message.rs#L134-L166)
  verify each message against the author's key. A user has a separate identity in each room.
- **Joining.** Members can invite other people. Owners of public rooms can also enable
  [open admission](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/common/src/room_state/admission.rs#L57-L91).
  A newcomer can then submit a proof of work to join provisionally. The room limits how many
  provisional authors and messages it keeps.
- **Moderation.** Invitations form a tree with the owner at the top. If one member invites a
  friend who then invites two more people, the first member can ban any of those three. River
  calls this [invitation-tree moderation](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#access-control).

## Where they differ

### What happens when the host goes offline

Imagine a room whose creator shuts down their laptop for the weekend. An existing River member
can still send a message. As long as peers have the room, they can check the member's signature
and apply the room rules themselves. Changing a setting reserved for the owner still needs the
owner's signature.

In Bitsocial, the owner can leave their laptop off too if they run the community's node elsewhere.
If that node itself stops, the community becomes read-only. Peers can keep serving the last
published version while its signed record is valid. They cannot renew the record or accept
replies. See [Where Posts Live and How Long They Last](/content-persistence/).

### Who can change the posting rules

A River owner can change settings the contract provides, such as the number of recent messages to
retain. Adding a new way to admit members is a bigger change. Every peer validating the room
needs to be able to check the same evidence, so the contract must define how to verify it.

A Bitsocial operator can change the [challenge](/custom-challenges/) on the community node.
For example, [SpamBlocker](../anti-spam/spamblocker.md) can let a low-risk reply through
immediately and ask someone posting the same link repeatedly to solve a CAPTCHA. The service
can change how it scores posts without requiring every peer to run the new code.

**Why pause posting when the node goes offline?** A peer can verify the signature on yesterday's
post. It can't decide whether today's reply passes a private spam check. A Freenet app could
require a signed approval from a service, but that service would then need to be online for
each new approval too.

This is how Bitsocial communities can keep up with Web2 as spam tactics change. Each operator
can improve the checks and ask less of genuine authors without a protocol upgrade.

### Who decides which replies appear on your profile?

In River, peers can check a member's message against the room rules. On Bitsocial, even
one person's profile can be a community. Under draft [BSIP-14](https://bsips.bitsocial.net/bsip-14/),
if you enable replies on your profile, you choose the checks. Your phone can be off while
your profile node accepts replies. If that node goes offline, nobody can add a reply.

### Membership and privacy

Anyone with the address of a public River room can read it. Writing requires admission. In a
private room, River encrypts the messages, room name and member nicknames. Peers storing the room
can still see the number of members, who invited whom and roughly when messages were sent. See
[River's privacy model](https://github.com/freenet/river/blob/d3ff533e525062ba7477ec6983423eeb23cbe102/README.md#privacy-model).

Bitsocial communities are public. A reader can subscribe in an app without joining a member list,
and an author can try to post immediately. A community that restricts posting to an allowlist
still publishes its accepted posts for anyone to read. The owner assigns
[moderator roles](/local-moderation/) independently of who brought someone to the community.

### Browser

River's web interface can connect to a [local Freenet peer](https://freenet.org/quickstart/).
The [hosted demo](https://freenet.org/try/) skips the installation by using a peer that the
Freenet team runs. In that case the operator also hosts the user's session.

A Bitsocial app can run the peer inside a normal browser tab. It can fetch posts from other peers
and publish directly to the community over pubsub. See [Browser Peer-to-Peer](/browser-p2p/).

## Comparison

| Question            | Freenet and River                                                      | Bitsocial                                                            |
| ------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Category            | Peer-to-peer app platform with a group chat app                        | Peer-to-peer community network                                       |
| Identity            | A separate member key per River room                                   | User keypairs that can work across communities                       |
| Where posts live    | Recent messages in room data replicated by Freenet peers               | The community's node and peers that seed its content                 |
| Who accepts updates | Peers running the room contract                                        | The community's node                                                 |
| Creator offline     | Members can keep chatting while peers host the room                    | Posting continues if the community node stays online                 |
| Spam control        | Invitations or proof of work and limits on provisional members         | Each community chooses its own challenges                            |
| Moderation          | Members can ban anyone in their branch of the invitation tree          | Owners assign moderator roles                                        |
| Privacy             | Public rooms and encrypted private rooms                               | Public communities                                                   |
| Browser             | Web interface connected to a local or hosted peer                      | Peer-to-peer node inside a browser tab                               |
| Main tradeoff       | No dedicated room host, but peers must be able to check the same rules | Custom checks on each post, but the community needs a reachable node |
