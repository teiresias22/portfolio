---
title: 전준환 | 이력서
description: 모바일 · 웹 · 백엔드를 넘나드는 크로스플랫폼 개발자 — Flutter, Swift, React, Laravel.
notion: 363a3015-22b8-8145-9b66-c083ecf7b661
---

> 💡 **Flutter · Swift · React · Laravel** — 모바일 · 웹 · 백엔드를 넘나드는 크로스플랫폼 개발자. 혼자서 기획부터 배포까지, 사용자 경험을 중심에 두고 제품을 만듭니다.

---

<!-- notion-only -->
## 👤 인적사항

| 항목 | 내용 |
| --- | --- |
| 이름 | 전준환 |
| 생년월일 | {{BIRTHDATE}} |
| 이메일 | [teiresias1987@gmail.com](mailto:teiresias1987@gmail.com) |
| 연락처 | {{PHONE}} |
| GitHub | [github.com/teiresias22](https://github.com/teiresias22) |

<!-- /notion-only -->
---

## 🌱 개발자가 되기까지

> 여행에서 시작해 개발로 — 멈추지 않고 새로운 길을 찾아온 여정

- **PECO 구매부**로 사회생활을 시작, **캐나다 워킹홀리데이**를 계기로 2015년 퇴사했습니다. 워홀 전후로 **2015~2017년, 31개월간 36개국**을 여행했고, 이후 여행까지 더하면 지금까지 40여 개국을 다녔습니다.
- 귀국 후 **여행업**에 종사했으나, **코로나19**로 여행업계가 멈추면서 새로운 진로를 모색하게 되었습니다.
- 평소 관심을 두던 **개발**에 본격적으로 입문하기로 결심, **청년취업사관학교(SeSAC) iOS 개발자 과정**을 이수하고 개발자 커리어를 시작했습니다.
- 40여 개국 배낭여행에서 쌓은 다문화 감각을 다국어 · 글로벌 서비스 개발에 그대로 녹여내고 있습니다.

---

## 🏢 경력 사항

### 아이씨유컴퍼니 (ICU Company)

**Flutter · React · Laravel · AWS · Firebase** | 2024.08 ~ 재직 중

> 무슬림 여행자를 위한 **KoreHalal** 서비스의 앱 · 관리자/파트너 콘솔 · 사용자 웹 · 백엔드를 단독 담당(프론트 1 · 백엔드 1 · 디자이너 1 → 개발자 1 · 디자이너 1로 재편되며 백엔드까지 인수) — 싱가포르 · 말레이시아 · 인도네시아 · 한국 중심으로 **약 3,500명 설치 유지**(누적 최대 약 8,000명, Google Play 기준)

- **Problem** — 개발팀이 개발자 1 · 디자이너 1로 줄면서 앱 · 관리자/파트너 콘솔 · 사용자 웹 · 백엔드를 혼자 맡게 됨 — 인수한 앱은 템플릿 기반 평면 구조, 백엔드에는 권한 · 결제 · 동시성 결함이 쌓여 있었음
- **Engineering Challenge** — 네 표면(앱 · 콘솔 · 웹 · 서버)을 같은 동작으로 유지하면서 교차계정 조회(IDOR 6곳) · 0원 결제 · 더블 서브밋 같은 결함을 운영 중에 고치기, 5개 언어 + 아랍어 RTL 대응
- **Design Decision** — 앱을 13개 도메인 레이어드 아키텍처(Riverpod · Freezed)로 전면 재구축(2025.01). 금액 · 주문 판정은 견적 API로, 결제 완료는 서버의 PayPal 거래 직접 검증으로 서버가 결정하고, 스코프 기준 소유권 가드 · idempotency 미들웨어 · refresh 토큰 회전(재사용 감지)을 도입, 사진은 Presigned URL로 S3 직행. 관리자 권한은 부서 → ability 표와 팀 소속으로 재구성해 라우트 그룹마다 서버가 강제. 사내 영업 · 운영 도구(해외 여행사 발굴 · 견적 빌더 · 단가표에 묶인 원가 시트와 가격 전파 · 메일과 WhatsApp까지 모으는 통합 문의함 · 사내 DM과 행사 운영방 · 같은 Flutter 코드로 만든 **사내 데스크톱 · 직원용 모바일 앱**, 2026.08 ~), **검색 유입용 여행 콘텐츠**(3D 웹 공간 Village · 주말 피드 · K-콘텐츠 촬영지 · 계절 예보, 2026.11 ~)와 ICU Company 웹사이트([웹사이트](https://icucompany.com))도 구축
- **Evidence** — 약 3,500명 설치 유지(누적 최대 약 8,000명), 레거시 업로드 경로는 CloudWatch 트래픽 0 확인 후 제거, AWS 비용 월 평균 약 $417 → $131(레거시 철거, 2026.07) → 12월부터 월 약 $81 예상(MySQL 8.4 업그레이드로 연장 지원 요금 종료 · 미사용 리소스 정리 · RDS Blue/Green으로 DB 저장 공간 축소, 2026.11), PHPUnit 681개 파일 병렬 pre-push 게이트 복구, 하드코딩 문구 293곳 다국어화 · 아이콘 컨트롤 100곳 접근성 보강, ICU 웹사이트 Lighthouse SEO 100점, 할랄 판정 · 문화권 맞춤 검색 **특허 2건 출원**(공동 발명자, 2026.10)

---

### 마크클라우드 (MarkCloud)

**Swift · Flutter · Firebase** | 2022.11 ~ 2024.01

> 상표 · 특허 등 지식재산(IP)에 AI를 접목하는 스타트업 — AI 상표 검색(MarkView)과 변리사 매칭 플랫폼(MarkTong)의 모바일 앱을 담당

- **Problem** — iOS에만 있던 AI 상표 검색 앱(MarkView)을 Android로 넓히고, 변리사 매칭 앱(MarkTong)을 iOS로 출시해야 함
- **Engineering Challenge** — Swift 앱의 UI 규격을 유지한 채 Flutter로 옮기면서 대용량 이미지 검색 성능 확보, MarkTong의 의뢰인/변리사 이중 역할과 실시간 채팅 · 안 읽음 뱃지
- **Design Decision** — MVVM + Provider · go_router로 Flutter 전환을 주도(디자인 토큰 · 공통 컴포넌트를 먼저 정의), MarkTong은 역할별 가입 · 프로필 분리와 Firebase RTDB `last_read_index` 비교로 뱃지 산출
- **Evidence** — 이미지 검색 성능 50% 개선 · CES 2023 전시, MarkTong(Swift 약 2.7만 LOC) App Store v2.0.1 배포

---

### PECO

**구매 · 생산관리** | 2015 ~ 2019

- 제품 생산 관리 및 해외 제품 출하 관리

---

## 📜 특허 출원

| 발명의 명칭 | 출원번호 | 출원일 | 비고 |
| --- | --- | --- | --- |
| 사용자의 할랄 허용치 정보에 따른 제품의 할랄 판정 방법 | 10-2026-0193309 | 2026.10.08 | 출원인 아이씨유컴퍼니 · 공동 발명자 · 심사청구 |
| 문화권 필터를 이용한 사용자 맞춤형 자연어 검색 방법 | 10-2026-0193310 | 2026.10.08 | 출원인 아이씨유컴퍼니 · 공동 발명자 · 심사청구 |

---

## 🚀 주요 프로젝트

### 회사 프로젝트

| 프로젝트 | 기간 | 주요 기술 |
| --- | --- | --- |
| KoreHalal App — 무슬림 여행자 서비스 앱 | 2024.08 ~ (2025.01 재구축) | Flutter · PayPal · PostHog |
| ICU Company 웹사이트 — 마케팅 · 리드젠 사이트 | 2025.09 ~ | React 19 · Vite · Firebase Hosting |
| KoreHalal 관리자/파트너 콘솔 — 운영 · 입점 업체용 웹 콘솔 | 2025.11 ~ | Flutter Web · GoRouter |
| KoreHalal 사내 운영 앱 — 데스크톱 · 직원용 모바일 | 2026.11 ~ | Flutter (macOS · Windows · iOS · Android) · FCM · App Distribution |
| KoreHalal 사용자 웹 — 앱과 짝을 이루는 사용자용 웹 | 2026.02 ~ | React 19 · Zustand · PayPal SDK |
| [Korehalal Village](https://village.korehalal.com) — 한국 명소 3D 웹 공간 | 2026.11 ~ | three.js · Firebase RTDB · Cloudflare Pages |
| KoreHalal 백엔드 — 서버리스 API 서버 | 2026.05 ~ | Laravel 12 · AWS Lambda · Vapor · MySQL |
| MarkView — AI 기반 이미지 & 텍스트 상표 검색 | 2023.03 ~ 2024.01 | Swift → Flutter · Provider · Firebase |
| MarkTong (마크통) — 변리사 매칭 플랫폼 iOS 앱 | 2022.11 ~ 2023.03 | Swift · UIKit · Firebase · MessageKit · 아임포트 |

### 팀 / 사이드 프로젝트

| 프로젝트 | 기간 | 주요 기술 |
| --- | --- | --- |
| 모잇 (moit) — 동네 클래스 · 반모임 커뮤니티 앱 | 2024.10 ~ | Flutter · Riverpod · go_router · Supabase · Flutter Web · Next.js 16 (앱 2인 공동 · 웹 단독) |
| Travel Buddy — 해커톤 AI 여행 동행 · 일정 앱 | 2024.08 | Flutter · Riverpod · Supabase Edge Functions · 벡터 임베딩 |

### 개인 프로젝트 (1인 개발)

| 프로젝트 | 기간 | 상태 | 주요 기술 |
| --- | --- | --- | --- |
| [Color of Days](https://apps.joon.is-a.dev/colorofdays/) — 하루를 색으로 남기는 감정 기록 앱 | 2024.03 ~ | 실서비스 | Flutter · Riverpod · Supabase (Edge Functions · pg_cron) · home_widget · 온디바이스 인사이트 · HealthKit/Health Connect · 워치 |
| [Time with Me](https://apps.joon.is-a.dev/time-with-me/) — 함께 쓰는 공유 캘린더 · 추억 기록 앱 | 2024.06 ~ | 실서비스 | Flutter · Supabase · Google Maps · home_widget |
| [여운 (Yeowun)](https://apps.joon.is-a.dev/yeowun/) — 장소에 남기는 위치 기반 기록 앱 | 2026.01 ~ | 실서비스 | Flutter · Gemini AI · PostGIS · 백그라운드 지오펜싱 |
| [길목 (Gilmok)](https://apps.joon.is-a.dev/gilmok/) — 오프라인 우선 지도 앱 | 2026.03 ~ | 실서비스 | Flutter · Drift · Supabase · flutter_map · 오프라인 우선 |
| [Pick and Go](https://apps.joon.is-a.dev/pick-and-go/) — 갈 수 있는 랜덤 여행 코스 뽑기 앱 | 2026.06 ~ | 실서비스 | Flutter · Riverpod · Neon · Gamification |
| [Discard](https://apps.joon.is-a.dev/discard/) — 내가 버린 것들의 박물관 | 2026.10 ~ | 실서비스 | Flutter · Drift · Neon (Data API · Storage · Functions) · Firebase Auth/App Check · Vision/ML Kit 누끼 · home_widget |
| [Almost](https://apps.joon.is-a.dev/almost/) — 하려다 만 것들의 묘지 | 2026.10 ~ | 실서비스 | Flutter · CustomPainter 장면 렌더링 · Neon (Postgres RLS · 트리거 · RPC) · Firebase Auth · 4개 언어 |
| [문장곁 (Munjang)](https://apps.joon.is-a.dev/munjang-gyeot/) — 밑줄 긋고 나누는 문장 수집 · 독서 소셜 앱 | 2026.11 ~ | 실서비스 | Flutter · Drift · Supabase (RLS · Edge Functions) · Firebase RTDB 채팅 · Apple Vision/ML Kit 온디바이스 OCR |
| [joon-dev 웹](https://apps.joon.is-a.dev/) — 개인 프로젝트 허브 | 2026.07 ~ | 운영 중 | pnpm 모노레포 · Vite/Next.js · Firebase Hosting · GitHub Actions |
| [Pulse](https://pulse.joon.is-a.dev) — 지진 · 기상 재해 · 로켓 발사 · 위성 궤도를 3D 지구본에서 되감아 보는 웹 ([GitHub](https://github.com/teiresias22/pulse)) | 2026.10 ~ | 운영 중 (웹) | React 19 · TypeScript · globe.gl(WebGL) · satellite.js(TLE 궤도 계산) · USGS · NASA EONET · NOAA · CelesTrak · iNaturalist · GitHub Pages |
| 멀티앱 마케팅 자동화 — 자체 앱 홍보용 별도 시스템 | 2026.04 ~ | 운영 중 | Claude Agent SDK · Supabase pg_cron · Threads/Instagram Graph API · 어트리뷰션 계측 · 앱 지표 수집 |

---

## 🛠 기술 스택

### 주력

- **Flutter / Dart** — 8개 앱 실서비스 운영, iOS · Android · Web 동시 대응 (home_widget · WidgetKit 홈/잠금화면 위젯, local_auth 생체인증, app_links 딥링크, Tooltip · Semantics 기반 스크린리더 접근성)
- **Riverpod · Freezed** (hooks_riverpod · riverpod_generator) — 상태관리 · 불변 모델 코드 제너레이션
- **React 19 · TypeScript** — MVVM 레이어링 SPA (Zustand · Tailwind CSS 4 · Zod · Next.js 16), **Flutter Web** 관리자 플랫폼 — ARIA 기반 접근성 · 아랍어 RTL · **Jest · Vitest** 유닛 테스트 포함
- **Supabase** — PostgreSQL · Auth · RLS · Storage · Edge Functions · PostGIS
- **Firebase** — FCM · Analytics · Crashlytics · Remote Config · Hosting · Cloud Functions · Realtime Database

### 아키텍처

- Clean Architecture · Feature-based · MVVM + Repository Pattern · 레이어드 13개 도메인 분리

### 백엔드 · 인프라

- **Laravel 12 · PHP 8.3** — AWS Lambda 서버리스 API (Laravel Vapor)
- **AWS** — Lambda · API Gateway · Aurora/RDS(MySQL) · DynamoDB · SQS · S3 · CloudFront
- **Node.js 20/22** — Firebase Cloud Functions 서버 코드 (PayPal 주문 생성 · 결제 승인, KML · 이미지 프록시, Firestore 트리거 → Slack 알림)
- **Neon** · **Drift(SQLite)** — 서버리스 PostgreSQL · 오프라인 우선 로컬 DB (길목 · Discard)
- **Python** — 공공 API · PDF 수집 파이프라인(httpx · psycopg · pdfplumber)과 GitHub Actions 정기 수집

### DevOps / CI·CD

- **GitHub Actions + Fastlane** (Match · App Store Connect API) — 태그 푸시 시 **TestFlight · Play Store 동시 자동 배포**, 스토어 스크린샷 · 그래픽 · 미리보기 영상 4개 언어 스크립트 생성
- **Firebase Hosting** · **Laravel Vapor** — 웹 · 서버리스 배포 파이프라인 (concurrency 중복 방지)
- **테스트 · 품질 게이트** — 백엔드 PHPUnit **681개 파일 병렬 실행 + pre-push 게이트**, 클라이언트는 Flutter 위젯 · 단위 테스트와 Jest · Vitest로 회귀 고정
- **릴리스 안정화** — AGP 9 · Gradle 9 전환 때 R8 엄격 모드가 WorkManager 시작 크래시를 내는 것을 잡아 여러 앱에 같은 규칙으로 긴급 수정 배포, 릴리스 AAB에 네이티브 디버그 기호 포함

### iOS 네이티브

- **Swift / UIKit · SwiftUI** — MarkTong 상용 앱(Swift 약 2.7만 LOC), Alamofire · MessageKit · Kingfisher

### AI · 분석

- **LLM 판정 루틴 설계** — 모델에게 물을 것만 골라 넘기는 프리필터 + **모델이 낸 근거를 서버가 재검증**하는 구조(인용문이 실제 수집 본문에 있는지 대조 — 환각 검출), Google Cloud Translation 온디맨드 번역
- **LLM 교차 검수** — 두 모델(Claude · Codex)이 같은 판정을 따로 보고 **합의한 것만 반영**, 갈린 것만 사람이 확인 · 정답 표본으로 정밀도 측정
- **Claude API · Google Gemini AI**(배지 · 회고 생성, 한도 소진 시 모델 폴백) · **PostHog · GA4 · Microsoft Clarity**
- **MCP 커넥터 · OAuth** — 개인 앱 4개를 Claude · ChatGPT · Gemini에서 쓰도록 상태 없는 게이트웨이(Cloudflare Pages)와 앱별 인가 서버 구축, 연결은 폰 앱에서 코드로 승인, 회사 사내 콘솔에는 직원 권한만큼만 보이고 연락처를 가리는 **읽기 전용 조회 도구 12개** 배포(2026.12)

### 마케팅 자동화 (자체 앱 홍보용 별도 시스템)

- **Claude Code Agent SDK** — 자체 프로젝트 8개(앱 7 · 웹 1) 마케팅 자동화, 멀티에이전트 오케스트레이션 + Supabase pg_cron 게시 파이프라인, **Threads · Instagram Graph API**
- **어트리뷰션 계측 설계** — UTM 리다이렉터 기반 게시 → 클릭 → 설치 퍼널을 구축한 뒤, 봇 판정을 UA 문자열에서 **타이밍 · IP 평판 기반으로 재설계**해, 크롤러가 진성 클릭으로 새던 **자사 지표를 직접 부정하고 과거 데이터까지 소급 정정**(집계도 블랙리스트 → 화이트리스트로 전환)

### 지도 · 인증 · 결제

- **Google Maps · flutter_map · Leaflet · PostGIS** — 지도 렌더링 · 오프라인 타일 캐싱 · 공간 쿼리 (supercluster 마커 군집화)
- Google · Kakao · Apple 소셜 로그인 · **PayPal SDK** · JWT + HttpOnly Cookie 이중 인증
- **GoRouter**(Flutter) · **react-router-dom v7**(React)

---

## 🎓 학력

| 학교 | 전공 | 졸업 |
| --- | --- | --- |
| 청년취업사관학교 (SeSAC) | iOS 개발자 과정 | 수료 |

---

## 🌍 기타

- 40여 개국 배낭여행 경험 — 다양한 문화권 사용자에 대한 이해 보유
- **8개 언어** 다국어 앱 개발 경험 — KoreHalal(한국어 · 영어 · 아랍어 · 말레이어 · 인도네시아어, **아랍어 RTL 레이아웃 포함**) · 개인 앱(스페인어 · 일본어 · 중국어)
- App Store · Play Store 실서비스 배포 경험 다수
