---
title: Custom Anti-Spam Challenges
description: How Bitsocial communities can keep improving their spam checks while asking less of the people who post.
---

# Custom Anti-Spam Challenges

You tap **Post** and your reply goes through. You may have just passed a spam check without
seeing a CAPTCHA.

A **challenge** is the check a community runs before it accepts a post, reply or vote.
**Each community can run any check it can express in code.** Its node can check account
age, reputation, IP address or an allowlist. It can ask for an invite code, SMS verification,
a small payment or proof of token ownership. It can also combine checks.

## How SpamBlocker can save you a step

Suppose you sign in to post your first reply in a community that uses
[SpamBlocker](./anti-spam/spamblocker.md). A few minutes later, you reply again.
SpamBlocker checks the new reply and can reuse your earlier sign-in. If that's enough to
pass, you can keep talking without another prompt.

![SpamBlocker checks both replies. You sign in for the first and the next one passes without a prompt.](/img/diagrams/spamblocker-replies.svg)

The community chooses when to ask for verification. A low-risk post can pass automatically.
Someone posting the same link in rapid succession might have to solve a CAPTCHA or sign in.
The community can reject likely spam outright. Its connection rules can also require a sign-in
even when the risk score is low.

## Who can reply to your posts?

Under draft [BSIP-14](https://bsips.bitsocial.net/bsip-14/), your profile is a community
where only you can start a thread. By default, others can't reply there. If you enable
replies, **you choose how your profile checks them**.

Seedit currently creates owner-only profiles. Imagine two people using an app that
supports replies on profiles. Maya uses SpamBlocker to let regulars reply
without another sign-in. Leo only accepts replies from people on his allowlist. Either
can change the rules without affecting the other.

These rules apply to the discussion on your profile. If you share a copy of a forum post
there, the original thread still follows the forum's rules.

## Why the community node needs to be online

Peers can share copies of accepted posts. Only the community's node can accept a new one.
If it goes offline, **posting pauses**. A peer with a copy of the discussion has no authority
to skip the check or substitute its own.

That choice lets the operator use private information, such as a history of recent attempts,
without sharing it with every peer. Each community decides which services to trust and
what to ask of its authors.

![The same author can face a captcha in one community and an invite code in another.](/img/diagrams/custom-challenges.svg)

## Keeping up with Web2

When spammers change tactics, a Web2 site can change how it spots them.
A Bitsocial community has the same freedom. It could start checking for repeated links and
ask only the authors of suspicious posts to solve a CAPTCHA. Regulars could go straight
back to the conversation.

The [protocol](./layman-protocol-explanation.md) defines how the app and the community
exchange a challenge and its answer. The app decides how to present it. The operator can
keep improving the code that decides **when to ask**, without waiting for a protocol upgrade
or asking other communities to adopt the same rules.
