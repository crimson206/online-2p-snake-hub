---
id: repo-map
title: 저장소 지도 (14 repos + GitLab URL)
sidebar_label: 저장소 지도 (14 repos)
sidebar_position: 3
description: Online 2P Snake를 구성하는 14개 독립 GitLab 저장소 전체 목록 — 패키지·버전·역할·상태·GitLab URL.
---

# 전체 저장소 목록 (14개) + GitLab URL

> 상태 표기: 🟢 라이브(2P prod 반영) · 🧩 온라인 인프라 · 🆕 4P 확장(신규, **아직 prod 미적용** — 개발 확장 상태 공유용) · ⚫ 레거시(대체됨) · 📄 문서

| 저장소 | 패키지 / 버전 | 역할 | 상태 | GitLab |
|--------|---------------|------|:----:|--------|
| core | `@mwd-tutorials/snake-core` 0.3.0 | 순수 도메인(Snake·Food·GameState·Collision·FoodSpawner) | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.core |
| engine | `@mwd-tutorials/snake-engine` 0.2.1 | 로컬 게임 루프/입력(1P·2P-로컬) | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.engine |
| web | `@mwd-tutorials/snake-web` 1.2.1 | UI·Canvas 렌더·PWA·모바일·통합 | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.web |
| signaling | `@mwd-tutorials/snake-signaling` 0.1.0 | Cloudflare Worker+DO — 권위 GameDO·매치메이킹·로비 | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.signaling |
| leaderboard | `@mwd-tutorials/snake-leaderboard` 0.2.0 | Cloudflare Worker+D1 — 점수·유저네임 | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.leaderboard |
| auth | `@mwd-tutorials/snake-auth` 0.1.0 | Firebase Google 로그인·안정 uid | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.auth |
| online-core | `@mwd-tutorials/snake-online-core` 0.2.0 | 로비 도메인(LobbyRegistry DO)·온라인 계약 | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.online-core |
| quickmatch | `@mwd-tutorials/snake-quickmatch` 0.1.0 | 랜덤 매치메이킹 클라이언트 | 🟢 | https://gitlab.com/mwd-tutorials/snake-game-2p.quickmatch |
| netcode-core | `@mwd-tutorials/snake-netcode-core` 0.1.0 | 플러그블 네트코드 계약(NetcodeClient) | 🧩 | https://gitlab.com/mwd-tutorials/snake-game-2p.netcode-core |
| netcode-raw | `@mwd-tutorials/snake-netcode-raw` 0.1.1 | 베이스라인 네트코드(스냅샷) | 🧩 | https://gitlab.com/mwd-tutorials/snake-game-2p.netcode-raw |
| netcode-interpolated | `@mwd-tutorials/snake-netcode-interpolated` 0.1.1 | 보간 네트코드(60fps + 서버 리컨실리에이션) | 🧩 | https://gitlab.com/mwd-tutorials/snake-game-2p.netcode-interpolated |
| protocol | `@mwd-tutorials/snake-protocol` 0.1.0 | wire 프로토콜 타입 SSOT | 🆕 | https://gitlab.com/mwd-tutorials/snake-game-2p.protocol |
| network | `@mwd-tutorials/snake-network` 0.2.7 | 구 P2P WebRTC 클라이언트 | ⚫ | https://gitlab.com/mwd-tutorials/snake-game-2p.network |
| architecture | — | 설계 문서 SSOT(PROJECT_STATUS·DOMAIN·프로토콜) | 📄 | https://gitlab.com/mwd-tutorials/snake-game-2p.architecture |

> **참고:** 라이브 prod는 **2P**로 서비스 중. `netcode-*`·`protocol` 및 각 저장소의 2~4P 리비전은 **개발 확장(4P) 상태**로, 아직 prod에 배포하지 않았다. "확장 시점의 시스템 상태"까지 그대로 공유하기 위해 전부 포함했다.
