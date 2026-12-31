---
title: Communities Across Clients
description: Why Bitsocial communities aren't tied to one client, what cross-client contamination means, and how clients can limit it without walls.
---

# Communities Across Clients

Bitsocial apps are front ends for one shared network. A client connects to a community peer-to-peer
by its address, whichever app the community was created in. You can open a Seedit community in 5chan,
or a 5chan board in Seedit.

This freedom has a side effect that we call **cross-client contamination**: users of one client
arrive in communities made for another, with expectations that don't hold there. It cannot be
removed without removing the freedom that causes it. Clients should keep it low through good
defaults and clear warnings, never by opening only the communities on a list.

[BSIP-23](https://bsips.bitsocial.net/bsip-23) and [BSIP-19](https://bsips.bitsocial.net/bsip-19) are
the draft specifications for clients and directories. This page explains the thinking behind keeping
clients open but distinct, and adds recommendations of its own.

## What the freedom gives you

- **No global admins.** A client chooses what it promotes, and it can hide a community from its own
  users. It cannot remove that community from other clients or from the network.
- **Communities outlive apps.** A community belongs to whoever holds its key. If a client shuts down
  or changes direction, people can reach the community from another one.
- **New clients don't start from zero.** They can open communities that already exist instead of
  building a separate network first.

In a federated network, anyone can run a server, but an account or community usually lives on one
server, and that server's admins have power over it. A Bitsocial client has no such role. See
[Identity and Community Ownership](/identity-and-ownership/) and
[Bitsocial vs ActivityPub](/comparisons/activitypub/).

## What can go wrong

- **Wrong assumptions about privacy.** 5chan boards normally replace each poster's key with an alias.
  A 5chan user may expect that everywhere, but a community made for another client may publish the
  user's own identifier with the post.
- **Activity linked across apps.** The same key is the same identity everywhere. Someone who uses one
  key in several apps, for example through an email account ([BSIP-26](https://bsips.bitsocial.net/bsip-26)),
  can be recognized in all of them, unless a community replaces the key with an alias.
- **Clashing cultures.** Something normal on an imageboard may break the rules of a discussion
  community, and the other way around.
- **Missing features.** A client may not show a rule, setting or type of post that the community
  relies on.
- **Outside votes.** If clients shared directories and voting rights, one app's users could choose
  the communities that another app promotes.

Community owners still set the rules, challenges and moderation of their own space, whichever
client a visitor uses. See [Local Moderation](/local-moderation/).

## Separate defaults, open addresses

The guiding rule is that **each client promotes the communities made for it, and never uses a list to
decide which others may open**.

![Each app has its own default list of communities. Its users can open communities made for the other app by address.](/img/diagrams/communities-across-clients.svg)

BSIP-23 sets the limits:

- A client may be built for one **kind** of community, such as imageboards or video channels. It must
  open every community of that kind by its address, whether or not anyone has listed it.
- The kind is judged only from the community's own records, by published criteria that any owner can
  meet without asking permission. Who runs the community doesn't count.
- For a community of another kind, the client may show a plainer view or decline to open it. If it
  declines, it must say why, and must not pretend that the community is offline or missing.
- A client may block specific communities, for example to comply with the law, but it must tell the
  user that it did.

| Part                          | Kept separate for each client             | Shared by all clients              |
| ----------------------------- | ----------------------------------------- | ---------------------------------- |
| Finding communities           | Default lists and [directories][dirs]     | Opening an address directly        |
| Choosing a directory's winner | Its own candidates and voting rules       | The community's own ownership      |
| Voting rights                 | Its own pass, if the client uses one      | The voting library                 |
| Expectations                  | Its own requirements, labels and warnings | The community's published settings |

[dirs]: /directories/

In BSIP-19, each family of clients has its own **namespace** of directories, so `/biz/` in one is
unrelated to `biz` in another. Each namespace also decides whether its winners are voted, and who may
vote. 5chan and Seedit already have separate namespaces. 5chan's vote contests require a 5chan Pass,
and Seedit's require Seedit Gold. A new client that wants voting should define its own pass instead
of accepting another client's, so that its directories are more likely to be decided by its own
users.

## Detect and warn

A community can open in a client and still not work the way its users expect. A client should detect
that and say so. It can sort communities into three groups:

![An app reads the community's settings. It gives no warning when they fit, and warns when they don't fit or are unknown.](/img/diagrams/community-fit.svg)

| Result          | Meaning                                              | What the client should do                       |
| --------------- | ---------------------------------------------------- | ----------------------------------------------- |
| **Fits**        | The published settings match what the client expects | Nothing extra                                   |
| **Doesn't fit** | At least one important setting differs               | Say what differs and what it means for the user |
| **Unknown**     | The settings haven't loaded, or don't say            | Say so, and never assume that it fits           |

To make this work:

- **Read the community's own record.** A directory entry can be out of date, and a missing entry
  doesn't mean that a community is unsuitable.
- **Warn when it matters.** Something that affects privacy needs a confirmation before posting. A
  missing cosmetic feature needs a small label at most.
- **Name the consequence.** "Your identifier will be published with this post" is more useful than
  "incompatible community".
- **Let the user continue** in any community the client can open. A warning informs a choice. It
  doesn't make it.

Settings show what a community declares, not how well it enforces its rules or what its culture is
like.

### What 5chan does today

5chan does this in two places:

- **Before posting.** If a board doesn't replace posters' keys with aliases, 5chan warns that the
  user's Bitsocial identifier will be published and asks whether to post anyway. If the board's
  settings haven't loaded, it says that it cannot tell, and asks too.
- **In directories.** 5chan compares a board's record with the directory's requirements, such as
  aliases, safe-for-work status and rules, and treats it as eligible, ineligible or unknown.

There is no shared standard for these checks yet. Each client decides what to check and how to
explain it. BSIP-23 leaves open whether communities should be able to declare their kind once, with
names that all clients share.

## Checklist for client developers

1. Publish your own default list and directories.
2. If you use a pass for voting, make it your client's own.
3. If your client is built for one kind of community, publish the criteria.
4. Open every community of that kind by its address, listed or not.
5. Write down what your users will assume, and check it against each community's record. Treat
   missing data as unknown.
6. Warn before the action that carries the risk.
7. When you decline or block a community, say so and say why.
8. Let users export their key and choose their own node, so that they can leave.

For more on designing a client, read [Build your own Bitsocial client](/build-your-own-client/).
