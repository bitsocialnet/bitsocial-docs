---
title: "Bitsocial 与 ZeroNet"
description: "对比 ZeroNet 及其论坛 ZeroTalk 与 Bitsocial 的节点托管、发帖权限、垃圾信息防范，以及站长离线后的情况。"
---

# Bitsocial 与 ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet) 让网站访客能互相下载网站文件，再将文件提供给后来的访客。在它上面搭建的论坛 [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk) 和 [Seedit](/apps/seedit/) 一样，支持发主题帖、回复和投赞成票。

在 ZeroTalk 和 Bitsocial 中，读者都能帮助其他人继续访问讨论。如果所有者的节点离线了呢？在 ZeroTalk 中，已获授权的作者仍能通过其他节点发帖。在 Bitsocial 中，读者仍可提供已有的副本，但新回复要等社区节点恢复后才能发布。

## ZeroNet 的工作原理

- **网站。** 网站地址由公钥生成。站长为 `content.json` 文件签名，其中列出了网站文件及其哈希值。节点接收更新前会检查签名和哈希值。ZeroNet 采用比特币的地址和签名格式，网站及其更新都无须写入比特币区块链。详见 [ZeroNet 常见问题](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain)。
- **寻找节点。** 本地 ZeroNet 客户端通过 BitTorrent 跟踪服务器查找提供该网站的节点。它从这些节点下载文件，供其他访客获取，并在网站更新时下载变动的内容。浏览器打开的是本地客户端的网页界面。
- **多位作者。** 站长可以授权其他密钥为特定目录中的文件签名。网站的[用户内容规则](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents)可限制文件名和大小、指定认可的证书签发机构，以及封禁个别作者。
- **论坛帖子。** 在 [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk) 中，每位作者都有一个目录，内含 `data.json` 文件。有人回复时，其客户端会[写入并发布更新](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165)。其他节点可自行根据论坛规则核验作者的签名和证书。

## 两者的区别

### 谁决定是否接受回复

![ZeroTalk — 作者 → 签名文件 → 节点验证. Bitsocial — 作者 → 签名回复 → 节点验证.](/img/diagrams/zeronet.svg)

ZeroTalk 的站长事先制定规则。作者取得论坛认可的机构签发的证书后，签发机构和站长都无须逐条为回复签名。持有网站规则的节点可直接接受作者的新文件。站长仍掌控网站本身的变更，包括信任哪些签发机构。

Bitsocial 作者为回复签名后将其发送给社区节点。该节点检查发布内容，执行社区的验证流程，决定是否收录回复。其他节点可以传播结果，但为社区做种并不赋予它们代为接受帖子的权限。详见[点对点协议](/peer-to-peer-protocol/)。

### 防范垃圾信息

[ZeroTalk 示例配置](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24)接受 `zeroid.bit` 和 `kxoid.bit` 签发的证书，默认给每位作者 20,000 字节的配额。规则可以给特定作者更多空间，也可以将其封禁。即使有大量节点在提供论坛内容，新用户仍需找到站点信任的签发机构。其他 ZeroNet 网站可以采用不同的规则。

Bitsocial 用户可在本地生成密钥对。每个社区的运营者都能在接受帖子前运行自己的代码。例如，社区可以要求首次发帖的人完成验证码验证，让曾经发过帖的人跳过这一步。详见[自定义反垃圾验证](/custom-challenges/)。

### 哪些内容仍可访问

ZeroNet 节点在本地保存网站副本，包括显示网页的代码。访客离线后可重新打开下载过的页面。新访客仍需连接到持有文件的节点。

在 Bitsocial 中，社区和应用彼此独立。[5chan](/apps/5chan/) 和 Seedit 可以用不同的布局展示同一社区。社区节点停止运行后，只要签名记录仍有效，其他节点就能继续提供最后发布的版本。记录过期后，只要仍有节点保留了某个帖子，知道其内容标识符的读者就能获取它。详见[帖子存在哪里，能保留多久](/content-persistence/)。

### 浏览器

使用 ZeroNet 时，访客通常要在自己的设备上单独运行客户端。Bitsocial 应用可直接在浏览器标签页中运行点对点节点。桌面端用户还可以为自己浏览的社区做种。详见[浏览器中的点对点网络](/browser-p2p/)。

## 项目现状

ZeroNet 原始代码库默认分支的[最后一次提交](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96)日期为 2021 年 1 月 25 日。本文比较的是该客户端和原版 ZeroTalk 示例。[ZeroNetX](https://github.com/ZeroNetX/ZeroNet) 等分支项目各有自己的开发历程。

## 对比

| 问题               | ZeroNet 与 ZeroTalk                           | Bitsocial                              |
| ------------------ | --------------------------------------------- | -------------------------------------- |
| 类别               | 点对点网站，包括论坛                          | 点对点社区网络                         |
| 身份               | 网站密钥，ZeroTalk 还使用经认证的作者密钥     | 用户和社区的 Ed25519 密钥对            |
| 帖子存储位置       | 提供网站的节点复制作者文件                    | 社区节点及为内容做种的节点             |
| 谁接受帖子         | 每个节点检查网站签名的规则                    | 社区节点                               |
| 防范垃圾信息       | ZeroTalk 规定证书签发机构、文件限制和封禁规则 | 各社区自行选择验证方式                 |
| 所有者的节点离线时 | 已有证书的作者仍可向节点发布内容              | 其他节点可以提供副本，新帖需等待       |
| 浏览器             | 本地客户端提供网页界面                        | 点对点节点在浏览器标签页内运行         |
| 主要取舍           | 站长离线不影响发帖，但新人依赖认可的签发机构  | 可灵活检查每个帖子，但社区节点必须在线 |
