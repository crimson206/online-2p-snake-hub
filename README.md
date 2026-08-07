# Online 2P Snake — 개발 허브 (NHN NAN 2026 제출)

> **AI 에이전트(`snake-mgr`)가 설계–구현–테스트–배포까지 스스로 오케스트레이션**해 만든, 권위 서버 기반 실시간 온라인 2인 스네이크. 기능은 **14개 독립 GitLab 저장소(MWD, Microwise Development)**로 분리돼 있고, 이 허브는 전체를 한눈에 보기 위한 지도다.

- ▶ **플레이(안정/prod):** https://snake.microwiseai.com
- 📖 **케이스스터디 사이트(개발 과정 상세):** https://crimson206.github.io/online-2p-snake-hub/
- 🎥 **플레이 영상:** https://youtu.be/SYkz5gn9Ilo

3가지 모드 — **1P** / **2P 로컬**(키보드 1개) / **2P 온라인**(권위 서버). 스택: TypeScript + Vite(Canvas·PWA·모바일) / Cloudflare Workers·Durable Objects·D1 / Firebase Auth.

---

## 전체 저장소 지도 (14개) — 각 repo의 역할

> 상태: 🟢 라이브(2P prod 반영) · 🧩 온라인 인프라 · 🆕 4P 확장(신규, 아직 prod 미적용) · ⚫ 레거시(대체됨) · 📄 문서
> **모든 저장소 public** — 심사 계정 초대 없이 전체 소스 접근 가능.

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

> 라이브 prod는 **2P**로 서비스 중. `netcode-*`·`protocol` 및 각 저장소의 2~4P 리비전은 **개발 확장(4P) 상태**로 아직 prod 미배포이며, "확장 시점의 시스템 상태"까지 공유하기 위해 전부 포함했다.

### 왜 14개로 나눴나
모노레포가 아니라 **레이어 격리를 publish 경계로 강제**하기 위해서다. 도메인(core) → 로컬 엔진(engine) → 온라인 인프라(online-core·signaling·netcode-*) → 통합 UI(web)로 의존이 단방향으로만 흐르고, 각 경계가 별도 저장소·독립 버전으로 굳는다. 그 결과가 각 저장소의 커밋 히스토리에 **감사 가능한 증거**로 남는다.

---

## 어떻게 개발했나 — AI 오케스트레이션 × MWD

**핵심 차별점: AI가 코드 자동완성 보조가 아니라, 프로젝트 전체를 스스로 운영했다.**

- **TDA(Top-Down Agent) 오케스트레이션:** 매니저 세션 `snake-mgr`이 설계·태스크 분해·배포 판단을 맡고, 워커 세션들에 구현을 위임. 세션 간 메시징으로 태스크 전달·검증. **커밋 작성 주체도 AI 매니저** → 커밋 히스토리 자체가 AI 개발의 증거.
- **MWD(Microwise Development):** 각 패키지 = 독립 저장소(루트 `.git` 없음), gitdot 네이밍(`snake-game-2p.*`), glpkg 증분 배포(core 0.1.0→0.3.0 등), `git-nested`로 전체 감독. 설계-우선 — `architecture/`를 별도 저장소·SSOT로 두고 도메인/프로토콜을 먼저 확정 후 구현.
- **자체 도구 체계:** glpkg(패키지 배포/설치/저장소 생성) · git-nested(중첩 repo 스캔) · cscan(커밋 히스토리) · mwd-deps(의존/영향도) · pkgfind(패키지 검색) · TDA 세션 도구(isesh·imessenger·smon·ilogsession). "MWD로 해줘"라고 매번 지시하지 않아도, 세션 부팅 시 AI가 컨벤션·인프라 킷을 자동 로드해 규약대로 개발한다.

개발 과정·근거·프롬프트 킷 상세: **[케이스스터디 사이트](https://crimson206.github.io/online-2p-snake-hub/)** · [docs/](./docs)

---

<sub>이 저장소는 위 개발 과정을 소개하는 [Docusaurus](https://docusaurus.io/) 케이스스터디 사이트의 소스이기도 하다. 로컬 실행: `npm install && npm run start`.</sub>
