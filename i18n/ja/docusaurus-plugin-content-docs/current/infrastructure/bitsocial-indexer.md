---
title: Bitsocial Indexer
description: "選んだコミュニティの検索可能なアーカイブを作成します。"
sidebar_position: 6
---

# Bitsocial Indexer

選んだコミュニティの検索可能なアーカイブを作成します。 インデクサーの初期リストは空です。追跡するコミュニティを選び、[Bitsocial CLI](/developer-tools/cli/) デーモンに接続してください。

## 検索の仕組み

クローラーが投稿と返信を SQLite に保存します。検索時には API 経由でこのローカルコピーを照会するため、結果は運営者が索引に登録した内容によって変わります。

![クローラーが SQLite にデータを格納し、API を通じて検索結果が提供されます。](/img/diagrams/bitsocial-indexer.svg)

任意でウェブ画面に結果を表示できます。公開中の 2 つの環境は異なるリストと画面を使っています。

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[自分のインデクサーを実行する](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [設定ガイド](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [ソースコード](https://github.com/bitsocialnet/bitsocial-indexer)
