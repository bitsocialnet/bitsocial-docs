---
title: Bitsocial Indexer
description: "선택한 커뮤니티의 검색 가능한 아카이브를 만드세요."
sidebar_position: 6
---

# Bitsocial Indexer

선택한 커뮤니티의 검색 가능한 아카이브를 만드세요. 인덱서는 빈 목록으로 시작합니다. 추적할 커뮤니티를 선택하고 [Bitsocial CLI](/developer-tools/cli/) 데몬에 연결하세요.

## 검색 원리

크롤러는 게시물과 답글을 SQLite에 저장합니다. 검색은 API로 이 로컬 사본을 조회하므로 결과는 운영자가 색인한 내용에 따라 달라집니다.

![크롤러가 SQLite 데이터베이스에 데이터를 넣고 API를 통해 검색 결과를 제공합니다.](/img/diagrams/bitsocial-indexer.svg)

선택 사항인 웹 인터페이스에서 결과를 볼 수 있습니다. 공개된 두 배포본은 서로 다른 목록과 인터페이스를 사용합니다.

- [5archive](/infrastructure/5archive/)
- [Seedit Archive](/infrastructure/seedit-archive/)

[직접 인덱서 실행](https://github.com/bitsocialnet/bitsocial-indexer#running-your-own-instance) · [설정 안내](https://github.com/bitsocialnet/bitsocial-indexer#quickstart) · [소스 코드](https://github.com/bitsocialnet/bitsocial-indexer)
