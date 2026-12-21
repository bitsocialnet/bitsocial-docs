---
title: Bitsocial Seeder
description: "デスクトップで閲覧中の人が少なくてもコミュニティページを利用可能にします。"
sidebar_position: 5
---

# Bitsocial Seeder

デスクトップアプリは読み込んだコミュニティを共有します。公開サーバーに専用シーダーを置けば、コピーを 24 時間配信できます。

## 家庭用ルーターの内側

ブラウザから所有者のノードに直接接続できない場合があります。両者が公開シーダーに接続すると、シーダーがページの配信と投稿時のチャレンジの中継を行います。

![コミュニティノードとブラウザが公開シーダーに接続します。](/img/diagrams/bitsocial-seeder.svg)

投稿を受け入れるかどうかは引き続き所有者のノードが決めます。オフラインでも読者はコピーを取得できますが、新規投稿は復旧まで待つ必要があります。

## シーダーを実行する

シーダーは手元の Bitsocial デーモンを再利用するか、同梱のものを起動します。専用サーバーには Docker Compose を推奨します。

[設定ガイド](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [ソースコード](https://github.com/bitsocialnet/bitsocial-seeder)
