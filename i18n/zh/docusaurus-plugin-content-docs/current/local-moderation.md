---
title: 本地审核，而非全局封禁
description: Bitsocial 说审核保持在本地时，指的是什么。
---

# 本地审核，而非全局封禁

Bitsocial 并非没有审核。它是没有协议级超级管理员的审核。

社区业主仍然为自己的空间制定规则。应用程序仍然决定它们索引、排名或突出显示的内容。 Bitsocial 不包括一个可以没收社区或从网络本身删除身份的全球权威机构。

有关社区所有权、发布、挑战和版主签名的更广泛的简单英语演练，请阅读 [Bitsocial 协议的完整外行解释](./layman-protocol-explanation.md).

## 审核如何运作

- 社区所有者可以管理该社区
- 应用程序可以选择索引或显示的内容
- 用户可以移动到另一个社区或另一个应用程序

如果一个应用程序过滤了您，另一应用程序仍然可以选择向您显示。如果一个社区拒绝你，另一个社区可以接受你，或者你可以创建自己的社区。

![同一篇已发帖 — 应用 A → 帖子被过滤, 应用 B → 帖子可见](/img/diagrams/local-moderation.svg)

## 社区角色与权限

`community.roles` 中的 `owner`、`admin` 和 `moderator` 在单个社区内授予实际权限。pkc-js 0.0.101 的社区节点会对通过 pubsub 收到的签名发布内容执行以下检查。

| 操作                                        | 版主 | 管理员 | 所有者 |
| ------------------------------------------- | ---- | ------ | ------ |
| 管理内容，如删帖、锁定主题、批准待审帖子    | 是   | 是     | 是     |
| 修改标题、描述、规则、功能等公开属性        | 否   | 是     | 是     |
| 更改 `community.roles`                      | 否   | 否     | 是     |
| 编辑旧版 `address` 字段                     | 否   | 否     | 是     |
| 编辑私有 `community.settings`，包括挑战配置 | 否   | 否     | 否     |

内容管理使用 `createCommentModeration()`，社区公开属性的修改使用 `createCommunityEdit()`。两者都是签名发布，仍需完成社区的挑战握手。角色不会自动豁免挑战，节点运营者可为特定角色配置例外。

角色检查会验证签名者的身份。角色条目可使用由密钥派生的作者地址或域名。域名必须与作者声称的名称一致，并解析到签名密钥。仅声称某个地址无法获得其权限。

### 公开角色与托管控制权

私有 `community.settings` 通过托管节点上的 `community.edit()` 修改，可在本地操作，也可通过具有特权的 RPC 访问该节点。其中包含实际的挑战配置，公开的 `community.challenges` 记录只描述已配置的挑战。即使拥有 `owner` 角色，也无法通过 pubsub 发布私有设置变更。

`owner` 角色本身不会赋予社区私钥或托管节点访问权。启动、停止或删除所托管的社区也属于节点管理。节点运营者的本地编辑权限与所选账户在 `community.roles` 中的条目相互独立。密钥控制模型见[身份与社区所有权](./identity-and-ownership.md)。

仅限所有者的规则针对特定字段，并不涵盖所有可能造成破坏的编辑。0.0.101 的明确检查涵盖 `roles` 和旧版 `address`，但不包括较新的公开字段 `name`。不能据此认为所有身份相关属性都只有所有者能改。

### 实现与历史

[pkc-js 权限检查](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/src/runtime/node/community/local-community/publication-validation.ts#L490-L542)和[社区编辑测试](https://github.com/pkcprotocol/pkc-js/blob/d7bf2e0a8fd5f26e1d4ead27bbccea0085ea5873/test/node-and-browser/publications/community-edit/community.edit.publication.test.ts#L105-L265)界定了权限范围。Rinse12 在 [2024 年 12 月的测试](https://github.com/pkcprotocol/pkc-js/commit/4cb3008ee8215e37bafec9717bf616b08d085d8f)中已区分这三种角色，并在[议题 #39](https://github.com/pkcprotocol/pkc-js/issues/39#issuecomment-2681874445) 中确认已实现远程社区编辑。

## Bitsocial 避免什么

Bitsocial 避免了常见的由一家公司控制的平台瓶颈：

- 社交图谱
- 审核数据库
- 发现面
- 帐户命名空间

这个中心点是将产品政策决策转变为全网络禁令的原因。

## 实际的权衡

本地审核并不意味着每个应用程序看起来都一样。这意味着审核的后果始终限定在各自范围内：

- 社区规则适用于该社区内部
- 应用程序规则适用于该应用程序内部
- 两者都不会自动成为协议法

这就是“无全球禁令”试图维护的目标。
