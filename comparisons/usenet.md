---
title: Bitsocial and Usenet
description: How Usenet newsgroups compare with Bitsocial communities on starting a group, moderating replies and keeping discussions online when a server goes down.
---

# Bitsocial and Usenet

[Usenet](https://www.rfc-editor.org/rfc/rfc5537.html#section-1.1) is a public discussion network
organized into topic groups called newsgroups. Two people can read the same thread and reply to
each other through different news servers. In a Bitsocial app like [Seedit](/apps/seedit/),
readers can also get copies of a thread from different peers.

The difference shows up when someone replies. In an unmoderated newsgroup, several servers can
independently accept new posts. In Bitsocial, every reply goes to the community's own node for
approval.

## How Usenet works

- **Newsgroups.** A reader connects to a news server and sees the groups it carries. Newsreaders
  and servers use the [Network News Transfer Protocol](https://www.rfc-editor.org/rfc/rfc3977.html)
  (NNTP) to exchange posts, called articles.
- **Threads.** Each article has a unique `Message-ID`. A reply lists earlier article IDs in its
  [`References` header](https://www.rfc-editor.org/rfc/rfc5536.html#section-3.2.10), so newsreaders
  can reconstruct the conversation.
- **Distribution.** Servers [relay articles](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.6)
  to other servers interested in those groups. A server can receive the same article by several
  routes and use its ID to discard duplicates.
- **Moderation.** In a moderated group, submissions go to a
  [moderator](https://www.rfc-editor.org/rfc/rfc5537.html#section-3.9) for approval before
  distribution. Servers can also filter articles locally, even in unmoderated groups.

## Where they differ

### Starting a group

Suppose you want to start a group about repairing old radios. You can add it to your own news
server. A [`newgroup` control message](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.2.1)
asks other servers to create it too. Each operator [decides whether to honor the request](https://www.rfc-editor.org/rfc/rfc5537.html#section-5.1).
Readers whose server skips the group need another way to reach it.

In Bitsocial, you create a [community keypair](/identity-and-ownership/), run the community node
and share its address. Readers can open it directly, even if no app lists it in a
[directory](/directories/).

### Who can stop spam

![In an unmoderated group, one news server can show an ad while another hides it. If a Bitsocial community rejects the ad, it stays out of the thread.](/img/diagrams/usenet.svg)

If one Usenet server filters out an advertisement for a radio shop, readers on another server may
still see it. In a moderated group, the moderator can reject the ad before it circulates.

A Bitsocial community can run a [challenge](/custom-challenges/) on each reply, such as a captcha
for first-time posters. If the node rejects the reply, it never becomes part of the community's
thread. [Moderators](/local-moderation/) can also remove posts later.

### When a server goes offline

If your Usenet provider shuts down, you can keep posting through another server that carries the
group and allows posting. You might find gaps in old threads. Servers can set different
[retention periods](https://manpages.debian.org/bookworm/inn2/expire.ctl.5.en.html) for the same
group.

If the Bitsocial community node goes offline, the whole community becomes read-only. Peers can
[keep serving the latest version](/content-persistence/) while its signed record is valid. The
owner can bring the node back on another machine with the same key and data.

## Comparison

| Question            | Usenet                                                          | Bitsocial                                                |
| ------------------- | --------------------------------------------------------------- | -------------------------------------------------------- |
| Category            | Public newsgroups on interconnected news servers                | Peer-to-peer community network                           |
| Group identity      | A name shared across servers                                    | A community keypair                                      |
| Discovery           | Groups carried by the reader's server                           | Direct addresses and app directories                     |
| Where posts live    | Copies on participating servers                                 | The community's node and peers that seed its content     |
| Who accepts replies | Posting servers, with approval for moderated groups             | The community's node                                     |
| Spam control        | Server filters and optional group moderation                    | Each community chooses its own challenges                |
| Outages             | Readers can switch to another server carrying the group         | New posts wait for the community node                    |
| Main tradeoff       | Multiple ways to post, but servers can show different histories | One set of posting rules, but one node must be reachable |
