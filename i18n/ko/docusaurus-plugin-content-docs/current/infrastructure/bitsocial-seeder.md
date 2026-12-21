---
title: Bitsocial Seeder
description: "온라인 상태인 데스크톱 독자가 적어도 커뮤니티 페이지에 접근할 수 있도록 합니다."
sidebar_position: 5
---

# Bitsocial Seeder

데스크톱 앱은 불러온 커뮤니티를 공유합니다. 공개 서버의 전용 시더는 사본을 24시간 제공할 수 있습니다.

## 가정용 공유기 뒤에서

브라우저가 소유자 노드에 직접 연결하지 못할 수 있습니다. 양쪽 모두 공개 시더에 연결하면 시더가 페이지를 제공하고 게시 인증 요청을 전달합니다.

![커뮤니티 노드와 브라우저가 공개 시더에 연결됩니다.](/img/diagrams/bitsocial-seeder.svg)

게시물 승인 여부는 여전히 소유자 노드가 결정합니다. 노드가 오프라인이어도 독자는 시더의 사본을 받을 수 있지만 새 게시물은 기다려야 합니다.

## 시더 실행

시더는 로컬 Bitsocial 데몬을 재사용하거나 내장 데몬을 시작합니다. 전용 서버에는 Docker Compose를 권장합니다.

[설정 안내](https://github.com/bitsocialnet/bitsocial-seeder#setup) · [소스 코드](https://github.com/bitsocialnet/bitsocial-seeder)
