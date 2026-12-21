---
title: "Bitsocial과 ZeroNet"
description: "ZeroNet과 그 위에서 돌아가는 포럼 ZeroTalk를 Bitsocial과 비교합니다. 피어의 호스팅 방식, 게시 권한, 스팸 차단과 소유자가 오프라인일 때의 차이를 살펴봅니다."
---

# Bitsocial과 ZeroNet

[ZeroNet](https://github.com/HelloZeroNet/ZeroNet)에서는 사이트 방문자가 서로에게서 파일을 내려받아 다음 방문자에게 제공합니다. 이 위에 만든 포럼 [ZeroTalk](https://github.com/HelloZeroNet/ZeroTalk)에는 [Seedit](/apps/seedit/)처럼 스레드, 답글, 추천 기능이 있습니다.

두 시스템 모두 독자가 토론을 계속 읽을 수 있도록 도울 수 있습니다. 소유자의 노드가 꺼지면 어떻게 될까요? ZeroTalk에서는 이미 권한이 있는 작성자가 다른 피어를 통해 계속 글을 올릴 수 있습니다. Bitsocial에서는 독자가 사본을 제공할 수 있지만 새 답글은 커뮤니티 노드가 돌아올 때까지 기다려야 합니다.

## ZeroNet의 작동 방식

- **사이트.** 사이트 주소는 공개 키에서 파생됩니다. 소유자는 파일 목록과 각 파일의 해시가 담긴 `content.json` 파일에 서명합니다. 피어는 서명과 해시를 확인한 뒤 업데이트를 받아들입니다. ZeroNet은 비트코인의 주소와 서명 형식을 쓰지만 사이트나 변경 사항을 비트코인 블록체인에 기록하지 않습니다. [ZeroNet 자주 묻는 질문](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/faq.md#does-zeronet-use-bitcoins-blockchain)을 참고하세요.
- **피어 찾기.** 로컬 ZeroNet 클라이언트는 비트토렌트 트래커에 사이트를 제공하는 피어를 문의합니다. 해당 피어에서 파일을 받아 다른 방문자에게 제공하고 사이트가 바뀌면 변경분을 가져옵니다. 브라우저는 로컬 클라이언트의 웹 화면을 엽니다.
- **여러 작성자.** 소유자는 다른 키에 특정 디렉터리의 파일에 서명할 권한을 줄 수 있습니다. 사이트의 [사용자 콘텐츠 규칙](https://github.com/HelloZeroNet/Documentation/blob/1cfdea9ecb2d20c1114ca54d7e5eddab79178606/docs/en/site_development/content_json.md#user_contents)으로 파일 이름과 크기를 제한하고 인정할 인증서 발급 기관을 지정하며 특정 작성자를 차단할 수 있습니다.
- **포럼 게시물.** [ZeroTalk](https://github.com/HelloZeroNet/Documentation/blob/master/docs/en/using_zeronet/sample_sites.md#zerotalk)에서는 작성자마다 `data.json` 파일이 있는 디렉터리가 있습니다. 답글을 쓰면 클라이언트가 [변경 사항을 저장하고 게시합니다](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/js/ZeroTalk.coffee#L153-L165). 피어는 포럼 규칙에 따라 작성자의 서명과 인증서를 직접 검증할 수 있습니다.

## 두 시스템의 차이

### 누가 답글을 받아들이는가

![ZeroTalk — 작성자 → 서명된 파일 → 피어가 검증. Bitsocial — 작성자 → 서명된 답글 → 노드가 검증.](/img/diagrams/zeronet.svg)

ZeroTalk 소유자는 규칙을 미리 정합니다. 작성자가 인정된 기관에서 인증서를 받으면 발급 기관이나 사이트 소유자가 답글마다 서명할 필요가 없습니다. 사이트 규칙을 가진 피어는 작성자의 새 파일을 바로 받을 수 있습니다. 어떤 기관을 신뢰할지 등 사이트 자체의 변경은 여전히 소유자가 관리합니다.

Bitsocial에서는 작성자가 답글에 서명해 커뮤니티 노드에 보냅니다. 이 노드는 게시물을 확인하고 커뮤니티의 인증 절차를 실행한 뒤 답글을 포함할지 결정합니다. 다른 피어는 결과를 전파할 수 있지만 커뮤니티 콘텐츠를 배포한다고 해서 게시물을 대신 승인할 권한을 얻지는 않습니다. [P2P 프로토콜](/peer-to-peer-protocol/)을 참고하세요.

### 스팸 차단

[ZeroTalk 설정 예시](https://github.com/HelloZeroNet/ZeroTalk/blob/b18ac333ac5dbce6dacd551bda1a50530481b060/data/users/content.json#L8-L24)는 `zeroid.bit`와 `kxoid.bit`의 인증서를 인정하고 작성자마다 기본 20,000바이트를 할당합니다. 규칙에 따라 특정 작성자에게 공간을 더 주거나 아예 차단할 수 있습니다. 포럼을 제공하는 피어가 많아도 새 사용자는 사이트가 신뢰하는 발급 기관을 거쳐야 합니다. 다른 ZeroNet 사이트는 규칙을 다르게 정할 수 있습니다.

Bitsocial 사용자는 기기에서 키 쌍을 만들 수 있습니다. 커뮤니티 운영자는 글을 승인하기 전에 자체 코드를 실행할 수 있습니다. 예를 들어 처음 글을 쓰는 사람에게만 CAPTCHA를 요구하고 기존 작성자는 면제할 수 있습니다. [맞춤형 스팸 방지 인증](/custom-challenges/)을 참고하세요.

### 계속 이용할 수 있는 콘텐츠

ZeroNet 피어는 사이트 표시 코드까지 포함한 사본을 로컬에 보관합니다. 방문자는 오프라인에서도 내려받은 페이지를 다시 열 수 있습니다. 새 방문자는 파일을 가진 피어에 접속할 수 있어야 합니다.

Bitsocial에서 커뮤니티와 앱은 서로 독립적입니다. [5chan](/apps/5chan/)과 Seedit은 같은 커뮤니티를 다른 레이아웃으로 보여 줄 수 있습니다. 커뮤니티 노드가 멈춰도 서명된 레코드가 유효한 동안 피어가 마지막으로 공개된 버전을 제공할 수 있습니다. 레코드 만료 후에도 게시물의 콘텐츠 식별자를 알면 사본을 보관한 피어에서 게시물을 가져올 수 있습니다. [게시물 저장 위치와 보관 기간](/content-persistence/)을 참고하세요.

### 브라우저

ZeroNet은 보통 방문자의 기기에서 별도 클라이언트를 실행합니다. Bitsocial 앱은 브라우저 탭에서 P2P 노드를 실행할 수 있습니다. 데스크톱 사용자는 자신이 읽는 커뮤니티의 콘텐츠 배포에도 참여할 수 있습니다. [브라우저의 P2P 통신](/browser-p2p/)을 참고하세요.

## 프로젝트 현황

원본 ZeroNet 저장소 기본 브랜치의 [마지막 커밋](https://github.com/HelloZeroNet/ZeroNet/commit/454c0b2e7e000fda7000cba49027541fbf327b96)은 2021년 1월 25일입니다. 여기서는 이 클라이언트와 원래의 ZeroTalk 예시를 다룹니다. [ZeroNetX](https://github.com/ZeroNetX/ZeroNet) 같은 포크는 별도의 개발 이력이 있습니다.

## 비교

| 항목                | ZeroNet과 ZeroTalk                                               | Bitsocial                                                            |
| ------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| 분류                | 포럼을 포함한 P2P 사이트                                         | P2P 커뮤니티 네트워크                                                |
| 식별 방식           | 사이트 키와 ZeroTalk의 인증된 작성자 키                          | 사용자와 커뮤니티의 Ed25519 키 쌍                                    |
| 게시물 저장 위치    | 사이트 제공 피어가 복제한 작성자 파일                            | 커뮤니티 노드와 콘텐츠를 배포하는 피어                               |
| 게시물 승인         | 각 피어가 사이트의 서명된 규칙을 확인                            | 커뮤니티 노드                                                        |
| 스팸 차단           | ZeroTalk의 인증서 발급 기관 지정, 파일 제한, 차단                | 커뮤니티별 인증 절차                                                 |
| 소유자 노드 중단 시 | 인증서를 가진 작성자는 피어를 통해 게시 가능                     | 사본은 제공할 수 있지만 새 글은 대기                                 |
| 브라우저            | 로컬 클라이언트가 제공하는 웹 화면                               | 브라우저 탭 내 P2P 노드                                              |
| 주요 장단점         | 소유자 없이 게시할 수 있지만 새 사용자는 인정된 발급 기관에 의존 | 게시물별로 유연하게 검사할 수 있지만 커뮤니티 노드가 온라인이어야 함 |
