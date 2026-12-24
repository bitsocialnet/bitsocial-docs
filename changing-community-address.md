---
title: Changing a Community's Address
description: What happens to existing posts and readers when a community gets a name, changes it or drops it.
---

# Changing a Community's Address

Changing a community's address does not delete its posts. Replacing one name with a different name
does hide the posts made under the old one, so the community can look empty even though every post is
still in its database.

A community's address is its name, such as `cooking.bso`, or its public key if it has no name. The
public key stays the same whatever the name is. Changing the name and changing the address are the
same action.

## What happens to existing posts

| Change                                                  | Posts made before the change                                       |
| ------------------------------------------------------- | ------------------------------------------------------------------ |
| Add a first name: public key to `cooking.bso`           | Stay visible                                                       |
| Replace the name: `cooking.bso` to `recipes.bso`        | Posts for `cooking.bso` are hidden                                 |
| Go back to the old name: `recipes.bso` to `cooking.bso` | Posts for `cooking.bso` return, posts for `recipes.bso` are hidden |
| Drop the name: `cooking.bso` to the public key          | Stay visible                                                       |

Hidden posts also leave the community's reply counts and statistics. Posts made before the community
had any name stay visible in every case.

## Why a new name hides old posts

Every post is signed by its author, and the signature covers the name of the community it was written
for. Apps reject a post signed for one name when it appears in a community with another name, so the
community's node leaves those posts out.

The owner cannot update the old posts, because only their authors can sign them. A community with no
name has no name to compare, so apps check its public key instead.

## What happens to readers

- **People who open the community by its old name** do not follow the change. Their app refuses
  updates that carry the new name, and they cannot post to the old name. They need to open the
  community by its new name or its public key.
- **People who open it by its public key** follow the change automatically.

## Before you change it

1. **Choose the name early.** Adding a first name is safe at any time. Replacing it hides every post
   made under it.
2. **Point the new name at your community first.** Set the name's `bitsocial` record to the
   community's public key. Until the record is right, nobody can open the community by the new name.
3. **Announce the new address** while people can still read the community under the old one.
4. **Keep the old name.** You need it if you want to change back, and it stops someone else from
   using it for a different community.

The change can be made on the node that hosts the community, or by an account with the `owner` role.
See
[Community roles and permissions](https://github.com/pkcprotocol/pkc-js#community-roles-and-permissions).

## If your posts disappeared

If the community looks empty after a new name, there are two ways to bring the posts back:

- **Return to the old name.** Posts made under it reappear, and posts made under the newer name are
  hidden.
- **Drop the name and use the public key.** Posts made under all of the community's names are shown
  together. People then have to open the community by its public key.

## Moving from `.eth` to `.bso`

This is the only address change that can lead to posts being deleted. `cooking.eth` and
`cooking.bso` were once treated as the same name, but they are now separate names that can have
different owners.

The first time a community starts on pkc-js 0.0.169 or later, a one-time database upgrade permanently
removes posts made for any `.eth` name that is not the community's current name, along with every
reply under them.

The node deletes its own backup as soon as the upgrade succeeds. To keep a copy of those posts,
stop the node and copy the community database yourself before upgrading.

The upgrade also removes edits and moderation actions made under those names, including author bans.
Check your bans afterwards and issue them again if needed.

Later name changes do not run this removal again.

## Technical reference

The exact rules, including error codes and how records are checked, are in the pkc-js documentation
on [names and addresses](https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/names-and-addresses.md#a-communitys-identity-in-its-comments).
