---
title: Bitsocial Indexer
description: "为你选择的社区建立可搜索的存档。"
sidebar_position: 6
---

# Bitsocial Indexer

为你选择的社区建立可搜索的存档。 索引器的初始列表为空。选择要关注的社区，并将索引器连接到 [Bitsocial CLI](/developer-tools/cli/) 守护进程。

## 搜索如何运作

爬虫将帖子和回复存入 SQLite。搜索通过 API 查询这份本地副本，所以结果取决于运营者索引了哪些内容。

![爬虫将数据写入 SQLite 数据库，由 API 提供搜索结果。](/img/diagrams/bitsocial-indexer.svg)

可选的网页界面用于显示结果。两个公开部署的实例使用不同的列表和界面。

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[运行自己的索引器](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [设置指南](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [源代码](https://github.com/bitsocialnet/bitsocial-indexer)
