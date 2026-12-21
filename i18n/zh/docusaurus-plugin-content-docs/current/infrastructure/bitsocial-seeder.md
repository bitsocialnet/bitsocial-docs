---
title: Bitsocial Seeder
description: "即使在线的桌面端读者很少，也能让社区页面保持可访问。"
sidebar_position: 5
---

# Bitsocial Seeder

桌面应用会分享已加载的社区。公共服务器上的专用做种节点可以全天候提供副本。

## 位于家用路由器之后

浏览器可能无法直接连接所有者的节点。双方都能连接公共做种节点，由它提供页面并转发发布验证请求。

![社区节点和浏览器连接公共做种节点。](/img/diagrams/bitsocial-seeder.svg)

仍由所有者的节点决定接受哪些帖子。如果它离线，读者可以获取做种副本，但新帖必须等待。

## 运行做种节点

做种节点会复用本地 Bitsocial 守护进程或启动内置进程。专用服务器建议用 Docker Compose 部署。

[设置指南](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [源代码](https://github.com/bitsocialnet/bitsocial-seeder)
