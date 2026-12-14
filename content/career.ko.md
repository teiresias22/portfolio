---
title: 전준환 | 경력기술서
description: 전준환의 프로젝트별 경력기술서 — 문제, 기술적 과제, 설계 결정, 근거.
notion: 363a3015-22b8-81df-acde-dadc28a0814d
---

> 📌 실무 경험을 프로젝트 단위로 기술합니다. 회사 경력 → 팀/사이드 프로젝트 → 개인 프로젝트 순으로 구성됩니다.

---

# 🏢 아이씨유컴퍼니 (ICU Company)

**Flutter · React · Laravel · AWS · Firebase** | 2024.08 ~ 현재 (재직 중)

> 무슬림 여행자 서비스 **KoreHalal**의 **앱 · 관리자/파트너 콘솔 · 사용자 웹 · 백엔드 API를 한 사람이 담당**합니다. 개발팀은 프론트엔드 1 · 백엔드 1 · 디자이너 1로 시작해 **개발자 1 · 디자이너 1** 체제로 재편됐고, 이때 백엔드까지 인수해 **제품 전 스택을 단독으로** 맡고 있습니다. 기능 하나를 넣을 때 서버 스키마 · API부터 세 클라이언트 UI까지 한 주기에 맞추며, 한쪽에만 반영돼 기기마다 동작이 갈리는 사고를 겪은 뒤 **「클라이언트 동등성」을 리포 컨벤션으로 명문화**했습니다. 2026년 하반기부터는 **사내 영업 · 운영 도구**(해외 여행사 발굴 · 견적 · 통합 문의함 · 사내 데스크톱/모바일 앱)와 **검색 유입용 여행 콘텐츠**(3D Village · 주말 피드 · 촬영지 · 계절 예보)까지 맡고 있고, 서비스에서 다룬 할랄 판정 · 문화권 맞춤 검색으로 **특허 2건을 공동 발명자로 출원**했습니다.

---

## KoreHalal Trip — 앱 · 관리자/파트너 콘솔 · 사용자 웹 · 백엔드

| 표면 | 기간 | 역할 | 주요 기술 |
| --- | --- | --- | --- |
| 앱 (iOS · Android) · [App Store](https://apps.apple.com/app/id6736513932) · [Google Play](https://play.google.com/store/apps/details?id=com.korehalal.app) | 2024.08 ~ 현재 | 프론트 단독 (2025.01 재구축) | Flutter · Dart · Riverpod · Freezed · Firebase · PayPal · PostHog · Microsoft Clarity |
| 관리자/파트너 콘솔 (Flutter Web) | 2025.11 ~ 현재 | 프론트 단독 | Flutter Web · Dart · GoRouter · Table Calendar · fl_chart |
| 사내 운영 앱 (macOS · Windows · iOS · Android) | 2026.11 ~ 현재 | 단독 | Flutter · Firebase App Distribution · FCM · MSIX |
| 사용자 웹 (React) | 2026.02 ~ 현재 | 프론트 단독 | React 19 · TypeScript · Zustand · PayPal SDK · i18next · Tailwind CSS 4 · Node.js 22 (Cloud Functions) |
| 3D 웹 공간 Village · [웹사이트](https://village.korehalal.com) | 2026.11 ~ 현재 | 단독 | Vite · three.js · Blender (Python) · Firebase RTDB (REST) · App Check · Cloudflare Pages · PostHog · GA4 |
| 백엔드 (AWS 서버리스) | 2026.05 ~ 현재 | 인수 후 단독 운영 | PHP 8.3 · Laravel 12 · Laravel Vapor · AWS Lambda · API Gateway · Aurora/RDS (MySQL) · DynamoDB · SQS · S3 · CloudFront · Firebase RTDB · FCM |

> **싱가포르 · 말레이시아 · 인도네시아 · 한국** 중심으로 앱 **약 3,500명 설치 유지**(누적 최대 약 8,000명, Google Play 기준) — 아랍어 RTL · 5개 언어 대응은 이 시장 분포에서 나온 요구사항입니다.

> 여러 표면에 걸친 작업은 **기능 단위로 한 번만** 적었습니다. 제목 옆 표시가 그 기능이 걸친 표면입니다 — `앱` Flutter(iOS · Android) · `콘솔` 관리자/파트너 웹 · 사내 데스크톱/모바일 앱(같은 Flutter 코드) · `웹` 사용자 웹(React) · `서버` Laravel 백엔드

### 레거시 앱 인수 → 전면 재구축 `앱`

- **Problem** — 인수한 앱이 **상용 템플릿 · MobX · 평면 구조**라 기능을 더할수록 **상태관리가 뒤섞임**
- **Engineering Challenge** — 구조를 바꾸기 전에 **PayPal 결제 오류** · **소셜 로그인 심사 요건** 같은 운영 이슈부터\
  처리해야 했음(인수 구조로 v1.0.0 ~ v1.0.6 배포)
- **Design Decision** — 폴더 정리로는 한계를 못 넘는다고 보고 **2025.01 전면 재구축**을 주도\
  — **13개 도메인 레이어드 아키텍처**(Data Source → Repository → UseCase → ViewModel → View) + Riverpod · Freezed
- **Evidence** — 재구축한 구조 위에 배달 · 1:1 채팅 · 바코드 스캐너 · 공항 보드 등 새 도메인을 같은 방식으로 추가,\
  **5개 언어 + 아랍어 RTL**로 **약 3,500명 설치 유지**

### 백엔드 인수 · 보안 결함 개선 `서버`

- **Problem** — 메인 API 서버(Laravel Vapor · AWS Lambda)를 인수해 **혼자 운영**하게 됐는데,\
  **권한 · 결제 · 동시성 결함**이 쌓여 있었음
- **Engineering Challenge** — 교차계정 예약 조회(**IDOR 6곳**), 프로필 수정을 통한 **자가 권한상승**,\
  실제 PayPal 청구액 미저장 · 0원 결제 생성, 더블 서브밋,\
  남의 댓글을 작성자까지 바꿔 덮어쓸 수 있던 커뮤니티 API
- **Design Decision** — 소유권 가드를 **역할이 아닌 스코프 기준**으로 교체하고 「대상은 경로가 정한다」로 고정,\
  더블 서브밋은 재사용 가능한 **idempotency 미들웨어**로.\
  refresh 토큰은 **회전 + 재사용 감지**(10분 유예 안은 같은 응답, 밖은 탈취로 보고 전부 폐기),\
  비밀번호는 argon2id로 전환하되 레거시 bcrypt는 검증 후 승격
- **Evidence** — 커뮤니티 보안 감사 9건 · **IDOR 6곳 수정**,\
  PHPUnit 681개 파일 병렬 실행 + **pre-push 게이트 복구**,\
  아무것도 검증하지 않던 단언 14곳을 고치자 가려져 있던 **실제 결함이 드러남**.\
  2026.11 메인 · 이미지 서버를 **Laravel 10 → 12** · PHP 8.3 런타임으로 올리고,\
  대표 · PM 계정 **2단계 인증**(TOTP · 복구 코드) · 비활성화 즉시 차단 · 원격 「접속 끊기」 · 데스크톱 refresh 토큰 IP 고정,\
  공개 리뷰의 예약 UUID 노출 · 프로필 PATCH 대량 할당을 막음

### 금액 · 주문 · 결제 판정의 서버 권위화 (배달 · 예약) `서버` `앱` `콘솔` `웹`

- **Problem** — 수수료는 품목 단위, 통화 환산은 표시 단위로 반올림돼\
  클라이언트가 규칙을 흉내 내면 **최소주문 · 무료배달 경계**에서\
  「**화면은 주문 가능 · 실제로는 거부**」가 됨
- **Engineering Challenge** — 앱 · 웹 두 클라이언트, 표시는 사용자 통화 · **결제는 USD**,\
  입력 중 **순서가 뒤바뀌어 도착하는 견적 응답**
- **Design Decision** — 결제 전 견적 API(`POST /delivery/quote`)가 **금액과 게이트 판정**을 모두 반환하고 클라이언트는 그리기만.\
  좌표는 선택으로 둬 주소 입력 전에도 금액을 보여주고, 늦게 도착한 옛 견적이 새 금액을 덮지 않는 **순서 가드**.\
  배달에 먼저 적용한 뒤 예약으로 확장.\
  결제 완료도 클라이언트가 보낸 값을 믿지 않고 **서버가 PayPal 거래를 직접 조회**해 완료 · USD · 금액을 확인하는 prepare/confirm 흐름으로 전환(2026.10)
- **Evidence** — 가격 구간 경계의 통화 반올림 오차 · 할인 배지 통화 혼재 · 화면 내 통화 전환 시 금액 불일치를 정리하고 **예약 · 배달이 같은 구조**를 사용.\
  결제 전환으로 **앱 · 웹에서 PayPal 시크릿을 걷어내고**,\
  같은 거래 ID 재사용 · 금액 있는 예약의 0원 처리 · 앱 승인 return URL이 제3자 도메인으로 나가던 문제를 함께 막음.\
  이어서 게스트 예약 폼용 `web/*` 응답이 **라이브 PayPal client_secret을 내려주던 것**을 찾아 응답에서 제거.\
  2026.12 금액 객체마다 통화를 함께 내려주는 **가격 · 통화 동봉 계약**으로 바꿔 클라이언트는 응답 통화로만 기호를 붙이게 하고(사용자 통화 · KRW 추측 폴백 제거 — 환산 전 원화 금액에 «US$»가 붙던 문제),\
  할인가는 서버 `discounted_price` 하나로 모으고, 예약 목록 금액도 상세처럼 **예약 당시 통화 · 환율 스냅샷**으로 맞춤(오늘 환율로 다시 환산해 목록과 상세 금액이 갈리던 문제)

### AWS 인프라 비용 정리 (2026.11) `서버`

- **Problem** — 넘겨받기 전(2025.11 ~ 2026.04) AWS 비용이 **월 평균 약 $417**(Cost Explorer 기준 · 부가세 포함)\
  — 레거시 서버(EC2 · ALB)와 옛 Aurora DB가 새 RDS와 **병행**으로 돌고 있었음
- **Engineering Challenge** — 코드가 쓰는 서버리스 부분은 비용이 거의 없고 남은 건 **고정 인프라**라 코드 최적화로는 줄일 수 없었고,\
  MySQL 8.0 표준 지원 종료로 **연장 지원 요금**이 붙었으며, 운영 DB 작업은 서비스 중단 · 앱 설정 변경 없이 해야 함
- **Design Decision** — 2026.05 데이터 이전 · 2026.06 도메인 이전 뒤 레거시를 **전면 철거**.\
  연장 지원 요금은 운영 DB를 **MySQL 8.4로 업그레이드**해 끊음.\
  RDS 저장 공간은 「수정」으로 줄일 수 없어 **RDS Blue/Green**으로 줄인 새 DB를 복제로 따라오게 한 뒤 맞바꿈\
  — 엔드포인트가 그대로라 **앱 설정 변경 없음**, staging에서 먼저 돌린 뒤 운영에 적용
- **Evidence** — 레거시 철거로 2026.07 **월 $131**(약 1/3).\
  2026.08 ~ 10 연장 지원 요금 월 약 $178(3개월 약 $583)을 2026.11 업그레이드로 종료하고,\
  미사용 Elastic IP 4개 해제 · 연결 0개인 WAF Web ACL 삭제 · 운영 DB 저장 공간 **100GB → 20GB**(전환 34초 · 점검 화면 약 3분) ·\
  staging DB t3.micro 50GB → t4g.micro 20GB · 오래된 수동 스냅샷 6개 삭제.\
  12월부터 **월 약 $81 예상**(실측 전) — 넘겨받기 전 대비 **약 81% 감소 예상**

### 목록 응답의 실시간 연산 제거 `서버`

- **Problem** — 대시보드 · 검색 목록이 **응답마다** 상품별 금액 · 쿠폰 적용 여부를 **PHP에서 다시 계산**
- **Engineering Challenge** — 비용이 **상품 수 × 쿠폰 수 × 적용대상 수**로 불어나 쿠폰이 늘수록 목록이 무거워지고,\
  **Lambda 실행시간이 곧 과금**
- **Design Decision** — 할인 기간 · 요일 판정을 **SQL 조건**으로 내리고,\
  쿠폰은 **단일 인덱스 SQL**로 「사용 가능한 상품 UUID 집합」을 한 번에 구해 **O(1) 조회**.\
  좋아요 · 댓글 · 리뷰 통계는 야간 배치 + 이벤트 동기화로 비정규화
- **Evidence** — 응답마다 돌던 `withCount` 집계를 다른 호출부까지 제거,\
  **연산량 감소**가 곧 **Lambda 비용 절감**

### 이미지 업로드 — S3 직접 업로드 전환 `서버` `앱` `콘솔` `웹`

- **Problem** — 사진이 프록시 이미지 서버를 통과하는 **멀티파트 방식**이라\
  고화질 · 다중 업로드가 **자주 실패**
- **Engineering Challenge** — **ALB 10MB 페이로드 상한**,\
  앱 · 콘솔 · 웹 **3개 클라이언트**가 모두 옛 경로를 사용
- **Design Decision** — 서버는 **Presigned PUT URL**만 발급하고 바이트는 클라이언트에서 **S3로 직행**(상한 자체가 사라짐),\
  temp(24시간) → 영구 저장소는 **S3 서버사이드 이동**
- **Evidence** — 3개 클라이언트 전환 후 CloudWatch에서 **레거시 라우트 트래픽 0**을 확인하고 제거

### 고객↔업체 1:1 채팅 `서버` `앱` `콘솔` `웹`

- **Problem** — 예약 · 주문 고객과 업체가 **앱 · 웹 · 파트너 콘솔** 어디서든 대화해야 함
- **Engineering Challenge** — **실시간성과 도착 보장**을 동시에, 건마다 방이 갈라지지 않게,\
  **새 인증 인프라 없이** Firebase 보안 규칙 적용
- **Design Decision** — **대화 키 = (고객, 업체) 쌍**, 예약 · 주문은 허용 근거로만 사용.\
  **진실원장은 MySQL**, Firebase RTDB는 서버만 쓰는 실시간 사본(미러 실패가 전송을 깨지 않게),\
  도착 보장은 **증분 폴링**(`after_id`)이 담당.\
  Firebase 커스텀 토큰은 서버가 발급
- **Evidence** — 앱 · 콘솔 · 웹이 **같은 규격**으로 동작,\
  presence · typing · 첨부 · 사람별 읽음 · 신고/차단 · 전송 실패 재전송까지 지원

### 상담 도구 · 사내 채팅으로 확장 (2026.10) `서버` `콘솔` `앱` `웹`

- **Problem** — 고객 채팅을 상담 창구로 쓰려니 담당자 · 문의 종료 · 내부 메모가 없었고,\
  직원끼리의 대화와 행사 진행 소통은 **외부 메신저로 새어** 기록이 남지 않음
- **Engineering Challenge** — 같은 대화 테이블에 **고객이 보면 안 되는 메시지**(내부 메모)와 직원끼리의 방이 섞이고,\
  수정 · 삭제가 실시간 사본과 증분 조회 양쪽에 반영돼야 하며,\
  직원 자격을 잃은 사람이 **방에 남으면 안 됨**
- **Design Decision** — 메시지에 `type`(일반 · SYSTEM) · `visibility`(public · 내부)를 두고 **고객 뷰는 public만** 내려줌 — 메모는 RTDB 미러 · Slack · 미리보기에서도 빠짐.\
  사내 DM은 멤버십으로만 인가(ADMIN 우회 없음)하고 RTDB에는 멤버만 미러,\
  견적이 확정되면 **행사 운영방을 자동 생성**(취소 시 보관 · 종료 7일 뒤 자동 보관).\
  수정 · 삭제는 본인 5분 이내, 고객에게는 「삭제됨」 문장만 보이고 변경분은 `changed_since`로 전달.\
  예약 상태가 바뀔 때마다 업체 명의 SYSTEM 안내를 자동 발송
- **Evidence** — 5개 단계(7a ~ 7e)로 나눠 서버 · 콘솔 · 앱 · 웹에 배포:\
  담당자 자동 배정 · 미답변 정렬, 그룹 방 · 멘션 · 핀 · 템플릿, 보내기 전 번역(하루 200회), 내가 볼 수 있는 대화만 찾는 ngram 메시지 검색, 그룹 방 Slack 브리지.\
  사내 알림은 앱 푸시 없이 콘솔 서랍으로만, 고객은 대화별 음소거(1시간 · 하루)

### 통합 문의함 (2026.10) `서버` `콘솔` `웹`

- **Problem** — 맞춤여행 · 파트너 문의 폼(Firebase Functions)과 **메일 문의가 따로 흩어져**\
  견적까지 이어지는 **흐름을 추적할 수 없음**
- **Engineering Challenge** — 메일함에는 문의보다 서비스 알림 · 박람회 명단 스팸 · 우리가 보낸 접수 메일이 **더 많고**,\
  답장이 **새 문의로 갈라지면 안 됨**
- **Design Decision** — 폼은 백엔드로 직결하고 메일은 **POP3로 매분 수집**(UIDL 커서 · Message-ID 중복 방지, 메일은 지우지 않음),\
  답장은 In-Reply-To/References로 **같은 문의 스레드**에 붙임.\
  AI는 유형 · 인원 · 회사 · 국가 · 요약을 structured output으로 자문만 하고 사람이 정한 유형은 덮지 않음.\
  스팸 규칙은 감이 아니라 **드라이런**(`--sample=N`)으로 실데이터 사유별 수를 보고 결정
- **Evidence** — **최근 300통 드라이런**으로 통과 127통 중 서비스 알림 약 55 · 명단 스팸 약 40 · 자사 접수 메일 5를 찾아 거르기 규칙에 반영,\
  콘솔에서 유형 필터 · AI 요약 · 발신자 차단 · **견적 전환까지 연결**.\
  **WhatsApp Cloud API 웹훅**(서명 검증 · 번호별 스레드 · 24시간 창 안 답장)과 ICU 웹사이트 폼까지 모아 Firebase Functions 문의 경로를 삭제하고,\
  서버 5xx · 잡 실패 · 배포 기록도 **«서버 로그» 출처**로 받음(2026.11).\
  상태 이력으로 단계 퍼널 · 오래 기다린 문의 · 담당자 표를 보여 주는 **문의 현황**, 받은 메일함 SMTP로 **같은 스레드에 회신**(비프로덕션은 테스트 주소로만), 문의 «한국어로 번역»을 더함.\
  2026.12 **메일 프로그램 모양**(메일 줄 · 접힌 스레드 · 새 메일 · 전체 회신 · 전달)으로 바꾸고, 응답 없이 끊긴 발송은 **같은 멱등 키로 재전송**해 이중 발송을 막음.\
  메일 원문은 웹뷰 없이 그리도록 서버가 HTML을 **허용 목록으로 정화**하고, 외부 이미지는 미리 받아 서명 링크로 바꿈\
  (해석한 공인 IP 고정 · 리다이렉트 미추종 · 추적 픽셀 제거 — **SSRF 차단**).\
  열람은 **출처별 팀 배정**으로 거르고, AI 분류 · 요약은 Claude가 실패하면 Gemini로 이어 감

### 해외 여행사 발굴 파이프라인 (2026.09) `서버` `콘솔`

- **Problem** — KoreHalal 상품을 팔 해외 여행사를 찾는 **B2B 영업**을 **수작업 없이** 돌리기
- **Engineering Challenge** — **20개국 22개 소스**의 제각각인 형식, 사이트마다 「한국 상품을 파는가」 판정,\
  프로덕션 Lambda 제약(SQS 가시성 타임아웃 · 월 예산)
- **Design Decision** — 공식 명단이 있는 나라는 등록부 · 협회 · 박람회 명단을 출처별로 읽어 오고,\
  없는 나라는 검색과 Google Places로 찾음(웹페이지 긁어 오기는 약관 위반 · 서버 IP 차단 위험 때문에 배제).\
  **AI는 의견만 내고 최종 판정은 규칙이 함**\
  — 답이 뻔한 곳은 규칙으로 먼저 걸러 AI 호출을 줄이고, AI가 댄 근거 문장이 실제 사이트 본문에 없으면 **지어낸 것으로 보고 판정을 낮춤**.\
  서버 시간 제한 안에서 돌도록 작업을 **45초씩 잘라** 스스로 이어 가게 하고, 업체 번호로 나눠 여러 줄을 동시에 처리
- **Evidence** — 프로덕션 적재 병목(로컬 대비 1/10)을 **청크 조회**로 해소하고,\
  대기 2,740건 중 **72%가 모델에 물을 필요 없는 페이지**임을 찾아 프리필터 한 곳으로 통합 — 수집 → 판정 → 연락처 → 접촉 칸반까지 프로덕션 운영 중.\
  담당자(LinkedIn) 후보 찾기는 Message Batches로 서버에 올려 기존 Mac 루틴 결과 **8명 중 6명 재현 · 업체당 약 $0.08**,\
  「최소 2회 검색」 지시를 빼면 3명으로 떨어져 성능 대부분이 **프롬프트의 검색 지시**에서 나옴을 확인.\
  2026.10 한국 상품을 아직 팔지 않는 무슬림권 여행사를 찾는 **개척 트랙**과 메일 추정 · 검증 → 외부 시퀀스 도구 내보내기(CSV 수식 주입 차단) → 답장 가져오기를 잇고,\
  다른 경로로 들어온 바이어를 파이프라인이 어디서 놓쳤는지 7칸으로 나누는 **재현율 진단**을 먼저 만든 뒤 그 결과로 웹사이트 없는 여행사용 LinkedIn 트랙을 추가.\
  2026.12 발굴 시장에 무슬림권(이라크 · 레바논 · 키르기스스탄 · 타지키스탄 · 몰디브)과 유럽(독일 · 오스트리아 · 스위스 · 네덜란드 · 벨기에) **10개국**을 더함(중앙아시아는 러시아어 문구)

### 직원 권한 재구성 (2026.10) `서버` `콘솔` `앱`

- **Problem** — 권한이 `roles[]`의 ADMIN 여부와 「대표 · 팀장」 2단계뿐이라\
  재무 · 영업 · 지원 같은 **부서별로 메뉴를 나눌 수 없음**
- **Engineering Challenge** — 운영 중인 계정과 **구버전 앱이 그대로 동작**해야 하고,\
  새 표로 옮기는 중 조직 매핑이 없는 관리자 · email이 NULL인 계정 같은 **예외 데이터**가 권한을 잘못 얻거나 잃기 쉬움
- **Design Decision** — 부서(`StaffRole`) → ability 표를 한 곳에 두고, 라우트 그룹마다 `can:<ability>`로 **서버가 강제**.\
  팀 소속은 `team_members` 표로 옮기되 백필 + 구 매핑 **이중 기록**으로 4단계(M1 ~ M4) 이전,\
  `/profile`은 새 `abilities` · `teams`와 함께 구 `roles[]`도 계속 내려줌.\
  팀 라우트는 **403 → 404 순서**로 검사해 남의 팀 존재 여부가 새지 않게 하고, 인원 · 역할 변경은 감사 로그(before/after)로 남김
- **Evidence** — 권한 매트릭스 테스트로 고정하고, `NOT IN`의 NULL 평가 때문에 강등 질의에서 빠지던 계정 · 시드 밖 ADMIN 보유자를 찾아 정리.\
  콘솔 · 앱 메뉴는 ability로만 게이팅(dev 빌드의 우회도 제거), 팀 전환 · 대표 전용 팀 삭제 제공.\
  2026.11 콘솔에 대표 → PM → 팀 **조직도**와 부서(재무 · 개발 · 세일즈 · 마케팅 · CS)별 메뉴 접근표를 두고, 서버는 팀별 ability 대신 부서별 `department_abilities`를 내려줌

### 여행 상품 원가 시트 · 가격 전파 (2026.10) `서버` `콘솔` `앱`

- **Problem** — 숙박 · 식사 · 차량 단가가 바뀌어도 그 단가로 만든 **상품 가격은 손으로 고쳐야** 했고,\
  견적으로 짠 일정을 상품으로 올리려면 다시 입력해야 함
- **Engineering Challenge** — 단가 행 이름(차종 · 옵션)을 고쳐도 **같은 행으로 남아야** 연결이 안 끊기고,\
  단가에는 적용 기간이 있으며, 마진을 사람이 정한 상품까지 **자동으로 덮으면 안 됨**
- **Design Decision** — 단가 행에 uuid를 주고 자연키 upsert · 빠진 행 soft delete · 변경 이력으로 관리, 6개 단가표에 **유효기간**(오늘 · 견적 시작일 기준 선택).\
  상품은 **원가 시트**로 단가에 연결하고, 연결된 요금은 잠금(`PRICE_LINKED`).\
  단가가 바뀌면 상품별 정책대로 전파 — AUTO는 바로 적용, REVIEW는 반영 대기, MANUAL은 **마진 침식만 알림**.\
  견적은 원가 시트 · 요금 · 프리필을 채운 사내 비공개 상품으로 바로 등록하고, 디자이너용 상품 브리프를 Markdown · PDF · Notion으로 내보냄
- **Evidence** — 공급사 명단(분류 · 요금표 파일 · 만료)과 수배 행 업체 지정까지 서버 PR 7개로 나눠 배포,\
  저장 전 **영향 확인** · 반영 대기 탭 · 가격 이력 되돌리기, CSV 가져오기/내보내기 제공.\
  「n명 그룹 가격 = 1인가 × n」 · 인원 구간이 빠짐없이 이어져야 함 같은 규칙을 적용 단계에서 검증

### 견적서 · 인보이스 발행과 투어 운영 표 (2026.11) `서버` `콘솔`

- **Problem** — 확정 견적의 견적서 · 인보이스 · 입금이 따로 놀고,\
  진행 중인 단체의 가이드 · 차량 · 호텔 · 식당 배정은 **스프레드시트**로 챙겨야 했음
- **Engineering Challenge** — 같은 견적서를 다시 받을 때마다 번호가 바뀌면 거래처가 **어느 차수가 최신인지** 알 수 없고,\
  첫 발행이 동시에 들어오면 번호가 겹치며, 견적서는 외화로 나가는데 입금은 인보이스 단위로 맞춰야 함
- **Design Decision** — 문서 번호는 월별 기본번호(`YYMM-NNNN`)를 잠금으로 발번하고, **보이는 내용 · 통화 · 환율이 같으면 같은 번호**, 다르면 새 차수로.\
  첫 발행은 견적 행 잠금으로 직렬화하고, PDF 환율은 처음 추출할 때 고정(갱신 가능).\
  인보이스는 확정 견적의 단계별로 견적서 통화 · 환율로 발행하되 고치지 않고 **무효 + 재발행**만 허용,\
  입금은 인보이스에 연결해(외화 금액) **인보이스별 미수 · 청구 상태**를 계산
- **Evidence** — 콘솔 수배 화면에 견적서 · 인보이스 발행 · 무효 · 다시 받기를 묶고,\
  시트를 대신하는 **투어 운영 표**(기간이 겹치는 단체별 가이드 · 차량 · 호텔 · 식당 · 기한 경고 · 입금 상태)를 붙임.\
  견적 빌더는 항목별 마진 · PDF 통화 선택(KRW · USD · EUR · SGD) · 저장마다 남는 **견적 히스토리**(옛 버전 복원 · 그 버전으로 새 견적) ·\
  줄별 부가세 별도와 **스태프 숙소 마진 분리**로 확장하고(2026.11),\
  견적서는 숙박 · 식사 · 운송 · 투어 · 옵션 중 고른 묶음만 **나눠 발행**(묶음 번호 꼬리 · 차수)할 수 있게 함

### 사내 운영 앱 — 콘솔 코드 하나로 데스크톱 · 모바일까지 (2026.11 ~ 12) `콘솔` `서버`

- **Problem** — 문의함 · 견적 · 수배 · 할랄맵 검토 같은 운영 도구가 브라우저 탭에 있어 **새 문의 · 예약을 놓치기 쉽고**,\
  현장에 나간 직원은 폰으로 볼 수 없었음
- **Engineering Challenge** — 스토어 없이 **직원에게만 배포 · 업데이트**해야 하고(macOS 서명 · 공증, Windows 설치 정책),\
  넓은 표 중심 화면을 **폰 폭**에서도 써야 하는데 화면을 두 벌 만들 여유가 없음
- **Design Decision** — 파트너 콘솔(Flutter Web)과 **같은 코드베이스**에서 macOS · Windows 데스크톱과 직원용 iOS · Android 앱을 빌드하고,\
  운영(admin) 화면은 앱 전용 · 웹은 파트너 콘솔만으로 나눔.\
  배포는 다운로드 전용 사이트의 `version.json`을 앱 안 «버전 관리» 화면이 읽어 업데이트를 안내\
  — macOS는 Developer ID 서명 · 공증 DMG, Windows는 자체 서명 MSIX(Hosting의 brotli 압축이 App Installer를 멈춰 Cloud Storage로), 모바일은 **Firebase App Distribution** 직원 그룹.\
  폰에서는 표를 카드 목록 · 하단 탭 · 필터 시트로 바꿔 그림
- **Evidence** — 2026.11부터 데스크톱 앱을 사내 운영 도구로 사용(30초 pulse 트레이 배지 · OS 알림 · 로그인 시 자동 실행),\
  2026.12 직원용 모바일 앱(`com.korehalal.erp`) **첫 운영 배포** — 서버가 **매분 FCM**으로 예약 · 문의 · 대화 · 일정 · 할랄맵 알림을 보내고 18시에 내일 일정을 요약, 알림을 누르면 해당 화면으로 이동.\
  Dart에서 Firebase를 초기화하면 iOS **APNs 등록이 빠지던 문제**를 찾아 고침

### Korehalal Village — 한국 명소 3D 웹 공간 (2026.11) `서버` `콘솔` `앱` `웹`

- **Problem** — 한국에 오기 전의 무슬림 여행자가 **링크 하나로** 한국 명소를 미리 걸어 보고,\
  거기서 **투어 상품으로** 이어지게 하기
- **Engineering Challenge** — 설치 없이 **중저가 안드로이드 브라우저**에서도 돌아야 하고(초당 30프레임 · 한 화면 삼각형 15만 개 · 그리기 호출 100회 이하 목표),\
  다른 방문자와 함께 걷는 실시간 공간을 **별도 게임 서버 없이** 운영해야 함
- **Design Decision** — 프레임워크 없이 Vite + three.js 정적 사이트로 만들고, 상징물(반포대교 · 근정전 · N서울타워)만 **Blender 파이썬 스크립트**로 생성한 모델을 불러옴(실패하면 코드로 그린 모형).\
  한국 시간 · 일출 · 일몰 · 계절, 봇 여행자 배치, 장소별 투어 링크는 three.js에 의존하지 않는 **순수 함수**로 분리해 테스트.\
  스탬프 · 자물쇠 · 벚나무와 실시간 위치는 Firebase RTDB를 SDK 없이 REST로 쓰고(익명 로그인 · App Check, 보안 규칙이 필드 · 값을 검증),\
  위치는 **초당 한 번 바뀐 필드만** 보내고 그 사이에는 다른 방문자가 이어 걷도록 그림.\
  방 하나에 **최대 20명**, 넘치면 같은 장소의 두 번째 방으로 보내고 가까운 12명만 그림
- **Evidence** — 한강공원 · 경복궁 · 서울중앙성원 · 남산 · 남이섬 · 해운대 블루라인파크 · 제주 올레길 **7곳을 [village.korehalal.com](https://village.korehalal.com)에 공개**(Cloudflare Pages, 장소별 페이지 · sitemap).\
  한국 시간에 맞춘 낮밤 · 계절, 히잡 · 한복을 입는 캐릭터, 여권 스탬프 · 남산 자물쇠 · 한강 벚나무를 다른 방문자와 공유.\
  장소마다 그 장소의 **투어 버튼(UTM)**으로 상품에 잇고, 앱 · 웹에서 들어오면 회원 이름 · 국가를 넘겨 그대로 이어 들어감

### 여행 콘텐츠 페이지 — 주말 피드 · K-콘텐츠 촬영지 · 계절 예보 (2026.11 ~ 12) `서버` `콘솔` `웹` `앱`

- **Problem** — 상품 페이지만으로는 검색 유입이 거의 없음 — 여행자가 실제로 찾는 것(이번 주말 행사, 드라마 · K-pop 촬영지, 눈 · 벚꽃 · 단풍 시기)을\
  **매주 · 매일 갱신되는 페이지**로 만들고 근처 할랄 식당 · 지역 상품으로 잇기
- **Engineering Challenge** — 공공데이터에는 상시 행사가 섞이고 팝업 · 최신작은 없으며, AI로 메우면 **없는 행사 · 장소를 지어낼 위험**이 있음.\
  계절 예보는 기상청 관측이 지점마다 비어 있어, ASOS 적설 칸은 9곳 중 7곳이 늘 비어 **거짓 0%**를 냄
- **Design Decision** — **AI는 고르고 다듬기만, 사실은 근거가 확인된 것만** 싣는다는 원칙.\
  주말 피드는 TourAPI · 한눈에보는문화정보 · 서울시 문화행사를 모아 같은 행사를 합치고(제목 · 기간 · 300m) 180일 넘는 상시 행사는 뺌.\
  팝업 · 전시는 웹 검색 결과에 **실제로 있는 출처만** 받고 서로 다른 사이트 2곳 이상이나 공식 공지로 **교차 확인**, 선정 · 번역은 Claude Code 루틴이 하고 운영자가 데스크톱에서 승인.\
  촬영지는 KCISA 데이터를 멱등 적재(새 행만 넣어 운영자 편집 보존)하고, 최신작 AI 초안은 **근거 URL**과 Google 장소 이름 대조를 통과한 장면만 **검수 대기**로 올림\
  — 초안은 Mac 워커(launchd · `claude -p`)가 먼저, 꺼져 있으면 API, 크레딧도 없으면 취소. 스틸컷 · 커버는 **출처 필수**.\
  계절은 적설을 API허브 적설관측으로 바꾸고, 벚꽃은 **적산온도**, 단풍은 냉각 적산이 지점별 임계에 닿는 날로 예상한 뒤 **관측이 나오면 관측으로 덮음**
- **Evidence** — **주말 피드**는 서울 · 부산 · 제주 · 인천 · 대구 · 대전 · 광주 **7개 도시**에 도시별 행사 5개를 고르고, 행사마다 근처 할랄 식당(1.5km) · 기도실(3km) · 도보 시간과 그 도시 투어를 붙임.\
  기상청 단기예보로 비 · 폭염 · 한파면 실내 행사를 먼저 보여 주고, **매주 목요일 발행 · 앱 푸시**, 주차별 페이지 · OG 이미지 · sitemap(2026.12 공개).\
  **[촬영지 페이지](https://www.korehalal.com/filming-locations)**는 작품 12개(드라마 10 · 아티스트 2)의 장소 · 코스 · 근처 할랄 식당을 JSON-LD와 함께 공개했고,\
  **겨울 적설 예보**(명소 12곳 · 겨울 축제)를 공개, 벚꽃 · 단풍 2027 페이지는 공개일에 열리도록 준비.\
  모두 5개 언어(아랍어 RTL) · 크롤러용 본문 · OG를 갖추고, 콘솔에서 행사 · 작품 추가와 AI 초안 검수를 처리.\
  2026.12 사용자 웹은 언어별 URL(`?lang`) · self canonical · hreflang으로 **5개 언어를 따로 색인**하게 하고,\
  데스크톱 0.1.0에서 운영자가 행사 내용 · 지도 위치를 고치고 발행 전 미리보기 — **고친 칸은 잠가** 재수집 · 번역이 덮지 않게 함

### 할랄맵 · 장소 디렉토리 파이프라인 `서버` `웹` `앱` `콘솔`

- **Problem** — Google My Maps 임베드로 운영하던 할랄 장소 지도를 **자체 데이터**로 운영하고\
  **신규 · 폐업을 자동 반영**해야 함
- **Engineering Challenge** — Naver · Kakao · Google Place · TourAPI · LOCALDATA 등 여러 외부 소스의 매칭과 한도\
  — 외부 API 한도로 마지막 키워드 예외 하나에 모은 **후보가 전부 사라지고**,\
  상한 120이 자격 브랜드 **178개 중 58개**를 매번 같은 자리에서 버리던 문제
- **Design Decision** — KML 임포트 → Naver 매칭 → Kakao 자동 발굴(격주) → Google · TourAPI 보강 → LOCALDATA 폐업 감지(유예 → 비공개 → 재확인) **라이프사이클 설계**.\
  실패는 **키워드 단위로 격리**하고 잘린 런은 Slack에 「중단됨」으로 표기\
  — 「다 훑었다」로 읽히는 게 상한보다 위험하기 때문
- **Evidence** — 앱 · 웹 지도를 **자체 Place DB 공개 API**로 대체(KML 폴백)하고, 지점 상세 «근처 상품» 클릭으로 **지도 → 예약 전환**을 계측.\
  Notion에서 하던 발굴 · 폐업의심 · 매칭실패 검토를 콘솔 «할랄맵 검토» 큐로 옮기고(2026.11),\
  2026.12 발굴 · 검수를 **Google 기준으로 전환** — 자동 연결은 이름이 맞을 때만(주소만 맞으면 같은 건물의 다른 가게일 수 있어 사람이 확인),\
  검색 · 제외 키워드는 검토 화면에서 관리하고 삭제한 지점은 사유 · 이력과 함께 복구.\
  지도 공개도 **Google에 연결된 지점만**(기도실 예외)으로 좁히고, 폐점 재확인은 이름 검색 대신 연결된 Google ID로 해 임시휴업 지점을 «정상»으로 되살리던 문제를 막음.\
  비회원 장소 상세에는 IP별 분당 20 · 하루 300 한도와 반복 429 IP **하루 자동 차단**을 둬 장소 데이터 크롤링을 막음

### 위치정보법 제16조 대응 `서버` `콘솔`

- **Problem** — 개인위치정보 취급대장 · 관리자 접근기록을 **법정 기간(6개월) 이상 보존**해야 함
- **Engineering Challenge** — 좌표를 받는 경로 4곳의 **early-return 갈래**에서 기록이 빠지기 쉽고,\
  기록이 실수로 짧게 지워져서도 안 됨
- **Design Decision** — **append-only**로 설계해 수정 · 삭제 경로와 자동 파기 잡을 두지 않음.\
  기록은 **라우트 미들웨어**에 두어 좌표가 실제로 있을 때만 남기고,\
  식별정보는 회원 uuid · 비회원 **IP+UA 해시**만 저장
- **Evidence** — **심사 증빙용 조회 커맨드**(`evidence:password-hashing`)와\
  콘솔 위치정보 **접근기록 조회 화면** 제공

### 특허 출원 (2026.10)

- 서비스에서 다룬 문제 두 가지를 회사(아이씨유컴퍼니) 명의로 출원하고 **공동 발명자**로 참여(2026.10.08 출원 · 심사청구)
  - **사용자의 할랄 허용치 정보에 따른 제품의 할랄 판정 방법** (10-2026-0193309)\
    — 바코드로 찾은 제품의 성분을 성분 DB의 위험도와 대조하고, **사용자마다 다른 허용 기준**에 따라 판정 결과를 정함
  - **문화권 필터를 이용한 사용자 맞춤형 자연어 검색 방법** (10-2026-0193310)\
    — 사용자의 문화권을 정해 그 문화권 필터와 보강 검색어로 후보를 찾고, 문화권에 맞춰 **노출 순서**를 정함

### 그 밖의 작업

- `콘솔` Provider · Place Provider · Admin 3-Role 권한 구조(`roles[]` 집합 판정, 2026.10 부서 → ability 표로 재구성), `웹` MVVM 단방향 레이어링(pages → viewmodels → repositories → api → stores)
- 쿠폰 · 그룹 출발 예약 · 기간 예외(연휴 마감 · 특별가 · 임시 영업) · 반복 휴무(격주 · 매월 N번째 주 · 매월 날짜, 예약 생성에서 서버가 강제) · 선택 옵션, 공항 실시간 보드 · 기도시간 · Qibla 보정, 온디맨드 번역 · 기여 뱃지 · 추천 엔진(Final Score)
- **할랄 바코드 스캐너** — 온디바이스 OCR(Vision / ML Kit) + HACCP 로컬 미러 · 3단계 판정 엔진(관련 판정 방법 특허 출원), 성분 검토를 Notion 큐에서 콘솔 «할랄 스캐너 검토»로 이관(2026.11),\
  앱 2.2.17(2026.12)에서 운영 공개 — 잘린 성분표는 «적합»을 주지 않고 사진을 돌려 다시 읽으며, KMF 인증 목록을 제품 4,530 → **5,705개**로 갱신
- 5개 언어 + 아랍어 RTL, 하드코딩 문구 **293곳 다국어화**, 아이콘 전용 컨트롤 **100곳 접근성 보강**, SEO · GEO(JSON-LD · `llms.txt`)
- 사용자 웹 이미지 성능(2026.12) — CloudFront 두 번째 오리진으로 **온디맨드 WebP 리사이저**(Lambda, 원본 URL 그대로)를 붙여 srcset을 적용하고 접힌 설명 이미지는 3장만 그려,\
  상품 상세 이미지 전송량 **14.6MB → 593KB**(prod Lighthouse 모바일 3회 중앙값)
- 분석 대시보드(8개 호출 → 1개 집계 엔드포인트, iOS · Android · 웹 3개 · Village를 대상별로 비교), PostHog · Clarity · GA4 결제 퍼널 계측(예약 · 배달 주문 uuid는 URL 속성에서 마스킹)
- 여행 견적 빌더(단가 스냅샷 · PDF · 수배 체크와 착수금 · 중도금 · 잔금 입금 기록), 세그먼트 푸시 캠페인(900초 CLI 발송), 블로그 초안 파이프라인(발행은 사람만)
- 앱 안정성(한글 IME 중복 버그 → `reactive_forms` 교체, Crashlytics 비치명적 강등, 로그인 토큰을 기기 전용 보안 저장소로 이관, PayPal 결제창 이중 닫기 fatal 수정), Flutter 3.47 · Kotlin 2.3 · R8, 배포 가드 · Slack 다채널 알림,\
  TestFlight(App Store Connect API 키) · Google Play(fastlane supply) **업로드 스크립트**
- 과설계 정리(2026.10 ~ 11) — 앱 · 콘솔 · 웹 중복 56건을 공용 헬퍼로 묶고, 서버 레거시 경로 60개 · 라우트 없는 컨트롤러 12개 철거, 죽은 코드 · 미사용 의존성 **8,028줄 삭제**, 중복 테스트 35쌍 통합.\
  2026.12 앱 · 콘솔이 따로 두던 통화 · 예약/결제 상태 · 네트워크 에러 처리 · 토큰 갱신 · 공용 모델을 Dart 패키지 `korehalal_core`로 묶음

---

## ICU Company 웹사이트 — 마케팅 · 리드젠 사이트

| 항목 | 내용 |
| --- | --- |
| 기간 | 2025.09 ~ 현재 |
| 역할 | 프론트 단독 개발자 |
| 플랫폼 | Web · [웹사이트](https://icucompany.com) |
| 주요 기술 | React 19 · TypeScript · Vite · Firebase Hosting · Node.js 20 (Cloud Functions) · Vitest |

> 할랄 특화 인바운드 여행사(ICU Company)의 마케팅/리드젠 웹사이트 — 문의 폼, SEO 랜딩 4종, 다국어 hreflang 대응

- **Problem** — 할랄 특화 인바운드 여행사의 문의(리드)를 받고, **검색 · AI 답변에 노출**돼야 함
- **Engineering Challenge** — React SPA는 JS를 실행하지 않는 크롤러(GPTBot · PerplexityBot 등)에게 **빈 페이지**로 보이고,\
  같은 계정에 KoreHalal 사이트가 여럿이라 **오배포 위험**이 있음
- **Design Decision** — 런타임(react-helmet-async) + **빌드타임 프리렌더링 이중 레이어**로 라우트별 HTML · 메타 · JSON-LD · sitemap을 생성.\
  문의 폼 → Firestore → Cloud Function → **Slack 실시간 알림**,\
  predeploy 훅으로 배포 대상 프로젝트를 **화이트리스트 검증**
- **Evidence** — **Lighthouse SEO 100점 · CLS 0.001**, Vitest + GitHub Actions CI.\
  2026.10 단일 `@graph` 구조화 데이터 · 서비스별 Service/ContactPage, 크롤 가능한 내부 링크로 정리하고 「한국 전문 여행사 · 투어 오퍼레이터」로 포지셔닝 변경,\
  문의 폼은 메일 · WhatsApp으로 넘기기 전에 **KoreHalal 통합 문의함**에 먼저 남김

---

# 🏢 마크클라우드 (MarkCloud)

**Swift · Flutter · Firebase** | 2022.11 ~ 2024.01

> 상표 · 특허 등 지식재산(IP)에 AI를 접목하는 스타트업 — **AI 상표 검색(MarkView)과** **변리사 매칭 플랫폼(MarkTong)의** 모바일 앱을 담당했고, MarkView는 **Flutter 전환까지 주도**했습니다.

---

## MarkView — AI 기반 이미지 & 텍스트 상표 검색

| 항목 | 내용 |
| --- | --- |
| 기간 | 2023.03 ~ 2024.01 |
| 역할 | 프론트 단독 개발자 |
| 플랫폼 | iOS → iOS + Android (Flutter 전환 후) |
| 주요 기술 | Swift · SwiftUI (1차) → Flutter · Dart · Provider · go_router (2차) · Firebase |

> AI 기반 이미지 · 텍스트 상표 검색 앱 — Swift로 시작해 Flutter 전환까지 주도

- **Problem** — iOS에만 있던 **AI 상표 검색 앱**을 **Android까지** 넓혀야 함
- **Engineering Challenge** — Swift · SwiftUI로 만든 앱의 **UI 규격을 유지**한 채 크로스플랫폼으로 옮기기,\
  대용량 이미지 검색 · 로딩 성능
- **Design Decision** — **Flutter 전환**을 주도해 MVVM + Provider · go_router로 재설계,\
  **디자인 토큰 · 공통 컴포넌트**를 먼저 정의해 Swift 버전 UI 규격을 그대로 이관
- **Evidence** — **이미지 검색 성능 50% 개선**, **CES 2023** 전시 제품에 포함

---

## MarkTong (마크통) — 변리사 매칭 플랫폼 iOS 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2022.11 ~ 2023.03 |
| 역할 | iOS 메인 개발자 |
| 플랫폼 | iOS (Swift · UIKit, App Store v2.0.1 배포) |
| 주요 기술 | Swift · UIKit · Firebase(Auth · Realtime Database · Storage · FCM · Analytics · Dynamic Links) · Alamofire · MessageKit · 아임포트(Iamport) · Kakao Local API · MapKit |

> 특허 · 상표 · 디자인 출원 의뢰인과 변리사를 연결하는 매칭 플랫폼 — Swift 파일 211개 · **약 2.7만 LOC** UIKit 코드베이스를 단독으로 설계 · 유지보수

- **Problem** — 특허 · 상표 · 디자인 출원 의뢰인과 변리사를 연결하는 **매칭 플랫폼 iOS 앱**
- **Engineering Challenge** — 의뢰인 / 변리사 **이중 역할**(가입 · 프로필 · 화면이 다름),\
  실시간 1:1 채팅과 **방별 안 읽음 뱃지**
- **Design Decision** — 역할별 가입 플로우 · 마이페이지 분리, MessageKit 채팅 UI + **Firebase RTDB 동기화**,\
  `last_read_index` 비교로 방별 안 읽음 수를 집계해 **FCM 뱃지 산출**.\
  아임포트 본인인증, Kakao Local + MapKit 주변 변리사 탐색, 추천 서버 연동 **AI 변리사 추천**
- **Evidence** — Swift 파일 211개 · **약 2.7만 LOC**를 **단독 설계 · 유지보수**, App Store v2.0.1 배포,\
  Firebase Analytics로 가입 → 관심등록 → 상담개시 **퍼널 계측**

---

# 🤝 팀 / 사이드 프로젝트

> 〈하우스테이너(인터스타일) · 2024.01 ~ 2024.05〉 사이드 프로젝트에서 만난 멤버들과 팀을 유지해 **Travel Buddy**(해커톤)를 만들고 이어서 **모잇**을 개발하고 있습니다. 같은 사람들과 이어가는 팀이라 역할 분담을 매번 새로 세우지 않고 바로 개발에 들어갑니다. 회사는 프론트엔드 1인 체제, 개인 프로젝트는 1인 개발이라 **모잇은 다른 프론트엔드 개발자와 한 코드베이스를 함께 쓴 유일한 프로젝트**입니다.

---

## Travel Buddy — 해커톤 AI 여행 동행 · 일정 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2024.08 (약 10일) |
| 역할 | 프론트 단독 개발자 |
| 플랫폼 | iOS · Android (Flutter) |
| 주요 기술 | Flutter · Riverpod codegen · Freezed · Supabase(Edge Functions · 벡터 임베딩) · Google Maps |

> 여행 동행을 구하고 AI가 일정을 함께 짜주는 앱 — 해커톤 기간 **10일 안에** 소셜 로그인부터 AI 플래너 · 지도 루트까지 구현

### 주요 구현

- Supabase **Edge Function**(`get-embedding` · `summarize`)으로 일정을 요약해 **벡터 임베딩**으로 저장 — 사용자 · 모집글 양쪽 임베딩으로 취향 매칭 기반을 만들고 대화형 AI 플래너(Buddie) 구현
- 동행 모집 · 프로필, Google · Apple 로그인, **Google Maps** 루트 저장/불러오기
- 단기 프로젝트에도 **Riverpod codegen + Freezed** 구조를 적용해 화면 · 모델 추가 속도 확보

---

## 모잇 (moit) — 동네 클래스 · 반모임 커뮤니티 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2024.10 ~ 현재 (초기 3개월 MVP 이후 베타로 지속 개발 중) |
| 역할 | 앱 2인 공동 개발 · 웹 단독 개발 |
| 플랫폼 | iOS · Android · Web (Next.js · Flutter Web) · [App Store](https://apps.apple.com/app/id6754381639) · [Google Play](https://play.google.com/store/apps/details?id=com.crackers.moit) |
| 주요 기술 | Flutter 3.44 · Riverpod codegen · go_router · Freezed · Supabase · Flutter Web · Next.js 16 · React 19 |

> 동네 클래스와 반모임을 찾고 참여하는 커뮤니티 앱 — 2026년 클래스/반모임 마켓플레이스로 피봇했습니다.

- **Problem** — 동네 클래스 · 소모임을 찾고 참여하는 마켓플레이스.\
  앱은 다른 프론트엔드 개발자와 한 코드베이스를 함께 쓰고, **웹(Next.js)은 혼자 만듦**
- **Engineering Challenge** — 앱이 계속 바뀌는 동안 웹과 앱의 **화면 · 동작을 같게 유지**하기.\
  디자인 토큰을 맞춰도 화면 단위 차이는 계속 벌어졌고,\
  Flutter 웹을 프레임에 올리면 Safari의 **교차 오리진 스토리지 분리**로 세션이 고립되고 iframe 안에서는 OAuth가 성립하지 않음
- **Design Decision** — 앱을 디자인의 기준으로 두고 `sync-design`이 Dart 테마 · 아이콘에서 웹 CSS 토큰을 재생성, **어긋나면 CI 실패**.\
  같은 화면을 두 번 만들지 않도록 Flutter 웹 빌드를 Next.js 페이지 안 프레임에 올리되 **동일 오리진으로 서빙**하고 OAuth는 부모 페이지 팝업으로 위임.\
  전환은 환경변수 하나(`NEXT_PUBLIC_APP_FRAME`)로 해 되돌리기가 **코드 배포 없이** 끝나게 함.\
  2인 협업은 feature 내부 `data / domain / presentation` 구조를 문서로 고정
- **Evidence** — `dart:io` 제거 · 미사용 폰트 정리로 웹 첫 로딩 **28.9MB → 15.7MB** · 앱 용량 **13MB 감소**,\
  같은 계정에 A/B variant가 번갈아 노출되던 버그를 **고정 배정**으로 수정해 실험 데이터 오염 차단

---

# 🌟 개인 프로젝트 (1인 개발)

> 기획 · 설계 · 디자인 · 개발 · 배포를 1인으로 진행했습니다. 현재 **7개 앱이 App Store · Play Store에서 실서비스 중**입니다. 앱 수보다 **여러 앱을 혼자서도 유지 가능한 상태로 묶는 것**에 무게를 둡니다 — 랜딩 · 약관은 `joon-dev` 모노레포에서 자동 생성 · 배포, 배포는 태그 푸시 한 번으로 iOS · Android 동시 출시, 스토어 스크린샷 · App Store 헤더 · Play 그래픽 · 미리보기 영상은 언어별 데모 데이터로 4개 언어(ko · en · es · ja)를 스크립트로 생성. 2026.12 앱마다 복사해 두던 「다른 앱」 화면 · PostHog · 엣지 함수 공용 모듈 · CI를 공용 패키지 `joon_app_kit`과 재사용 워크플로로 합쳤고, Google Play 요구사항(2027.04)에 맞춰 **Android 새 기기 제로탭 로그인 복원**(Credential Manager Restore Credentials + WebAuthn 서버 함수)을 Color of Days · Time with Me · 여운 · 길목에 출시. 앱 홍보용 마케팅 자동화는 마지막 항목에 별도로 정리했습니다.

---

## Color of Days — 하루를 색으로 남기는 감정 기록 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2024.03 ~ 현재 |
| 플랫폼 | iOS · Android (실서비스 중) · [App Store](https://apps.apple.com/app/id6443436725) · [Google Play](https://play.google.com/store/apps/details?id=com.colorofdays.color_of_days) · [소개 페이지](https://apps.joon.is-a.dev/colorofdays/) |
| 주요 기술 | Flutter · Riverpod · Freezed · Supabase (Edge Functions · pg_cron) · Firebase · Claude API · home_widget · fl_chart · local_auth · HealthKit · Health Connect · watchOS · Wear OS · App Intents |

> 하루의 기분을 7가지 색 중 하나로 남기는 감정 기록 앱 — 연간 달력 · 통계 · 회고 · 홈/잠금화면 위젯 · 건강 데이터 연결 · 워치 기록, 가장 오래 운영한 개인 앱

- **Problem** — 글 쓰기 부담스러운 날에도 **색 하나만 고르면** 남는 감정 기록\
  — 쌓인 기록은 **1년치 흐름과 패턴**으로 돌아와야 함
- **Engineering Challenge** — 색 하나와 짧은 코멘트뿐인 기록에서 **의미 있는 인사이트** 만들기(태그에만 기대던 시절엔 800일 기록에도 「기록이 더 필요」만 떴음),\
  클라이언트 · 서버 두 곳에서 따로 계산돼 **어긋나던 연속 기록**(스트릭),\
  일기 원문을 지키면서 넣는 AI 회고,\
  수면 · 걸음 · 심박 같은 건강 데이터를 기분 옆에 보여 주되 **기기 밖으로는 내보내지 않기**
- **Design Decision** — 인사이트 · 주간/월간 회고 · 태그 추천을 **온디바이스 순수 함수**로 분리해 단위 테스트로 고정,\
  색 · 요일 · 태그에서 관찰 문장을 뽑아 태그 없이도 동작.\
  스트릭 기준은 함수 하나로 통일하고, 끊길 스트릭을 저녁에 알리는 서버 알림(Edge Function + pg_cron)도 같은 규칙임을 테스트로 보장.\
  AI 회고는 색 순위(0~6) · 기본 태그 빈도만 보내고 **일기 원문 · 직접 만든 태그는 보내지 않으며**, 실패하면 정적 문구로 대체 · Remote Config 킬스위치.\
  건강 데이터는 자체 MethodChannel로 HealthKit · Health Connect의 플랫폼 집계 API에서 일별 값만 읽어(iPhone + Watch 같은 소스 중복은 플랫폼이 제거) 원시 값은 서버 · 분석 SDK · 로그로 보내지 않고,\
  기분과의 관계는 Spearman 상관이 기준(짝 14일 이상, |ρ| ≥ max(0.3, 2/√n))을 넘을 때만 「패턴 발견」에 한 줄로 표시\
  — 색은 늘 사용자가 고름(자동 판정 · 의료 표현 배제).\
  워치는 Supabase 세션을 공유할 수 없어 폰이 발급한 **기기 토큰**(해시만 저장)으로 기록 RPC를 직접 호출해, 폰 앱이 꺼져 있어도 저장
- **Evidence** — **가입자의 59%가 실제 기록 작성**(작성자 1인당 평균 31건, 최다 855건),\
  앱을 열지 않고도 색을 고를 수 있는 인터랙티브 홈 위젯 · iOS 잠금화면 위젯,\
  2.3.0(2026.10)에서 건강 데이터 연결(Android는 Health Connect 권한을 걸음 · 수면으로 최소화)과 Apple Watch · Galaxy Watch 기록,\
  2.4.0에서 위젯 · Siri로 앱을 열지 않고 바로 기록(워치와 같은 기기 토큰 RPC 재사용) · 연간 레이어 뷰 개편 · 연말 「Year in Color」 공유 카드 출시,\
  같은 날 동시 저장 경합은 **upsert로 해소**.\
  Play 건강 데이터 심사 2차 반려는 Health Connect history 권한을 빼 최소 범위로 맞춰 대응하고, AI 회고는 Gemini 무료 티어에서 **Claude API**로 전환(2026.10).\
  2.4.1에서 첫 기록 뒤 매일 리마인더 권유, 탈퇴를 Edge Function으로 옮겨 **Apple 토큰 해지 · 사진 · 계정까지 한 번에 삭제**.\
  2.4.2에서 「패턴 발견」에 공휴일 · 계절(낮 길이) · 날씨(NASA POWER)를 더함 — 날씨는 켠 사용자만 대략 위치를 **0.5° 격자로 반올림**해 보내고 기기에는 격자만 저장(원 좌표는 버림, 끄면 캐시 삭제).\
  2.4.3(2026.11)에서 알림 Edge Function을 **내부 호출만** 받게 막고 쓰지 않는 SDK · ATS 예외를 걷어냄

---

## Time with Me — 함께 쓰는 공유 캘린더 · 추억 기록 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2024.06 ~ 현재 |
| 플랫폼 | iOS · Android (Flutter, 실서비스 중) · [App Store](https://apps.apple.com/app/id6705135769) · [Google Play](https://play.google.com/store/apps/details?id=com.joonhwan.timewithme.time_with_me) · [소개 페이지](https://apps.joon.is-a.dev/time-with-me/) |
| 주요 기술 | Flutter · Riverpod · go_router · Supabase (Realtime · Edge Functions) · Gemini · Google Maps · home_widget · Firebase |

> 친구 · 가족 · 커플이 캘린더 하나를 공유하며 추억을 기록하는 앱

- **Problem** — 함께 쓰는 캘린더가 필요하지만, 예약 내용을 **손으로 옮겨 적는 게 번거로움**
- **Engineering Challenge** — **형식 없는 예약 문자**를 믿을 만한 일정으로 바꾸기,\
  그리고 반복 · 다중일 · 연말연시에 걸친 기념일이 **화면마다 다른 날짜**에 뜨던 문제
- **Design Decision** — 문자를 공유 시트로 넘기면 Edge Function이 **Gemini 구조화 출력**으로 파싱하고,\
  예약 여부 · **신뢰도 0.5 이상** · 시각 파싱이 모두 통과할 때만 프리필.\
  백그라운드 문자 감지는 플랫폼 정책 · 프라이버시 때문에 배제.\
  반복 일정은 **한 행만 저장**하고 표시 시점에 계산하며, 4곳에 중복된 판정을 `occursOn` 하나로 통합
- **Evidence** — **App Store · Play Store 실서비스**, 도메인 이전 전에 보낸 초대 링크도 계속 열림.\
  일정 검색 · 공간 전체 사진 앨범 · 일정 사진 공유 · 날짜 투표 · 댓글 @멘션 푸시를 **Remote Config로 단계 공개**,\
  초대 미리보기와 Android 설치 리퍼러로 설치 후에도 초대를 이어받음.\
  1.3.0(2026.10)에서 기존 계정에 Google · Apple 계정 연결 · 해제, 탈퇴 시 Apple 토큰 해지(Edge Function),\
  기념일 카운터 · 태그 등 작은 글자 **대비 4.5:1** 보강, 1.3.2에서 일정 상세에 그날 날씨 한 줄(NASA POWER).\
  1.3.3(2026.11)에서 공지 웹훅에 비밀값 검사 · 트리거 함수 `search_path` 고정 · iOS ATS 예외 제거

---

## 여운 (Yeowun) — 장소에 남기는 위치 기반 기록 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.01 ~ 현재 |
| 플랫폼 | iOS · Android (실서비스 중) · [App Store](https://apps.apple.com/app/id6759911276) · [Google Play](https://play.google.com/store/apps/details?id=com.traceline.joon.trace_line) · [소개 페이지](https://apps.joon.is-a.dev/yeowun/) |
| 주요 기술 | Flutter · Supabase · PostGIS · native_geofence · Google Gemini AI · Firebase · PostHog |

> 장소에 남긴 사진 · 글을 다른 사용자가 근처에 갔을 때 열어보는 위치 기반 기록 앱

- **Problem** — 여행지의 실제 장소에 기록을 남기고, 그 **근처에 온 사람만** 열어볼 수 있게 하기
- **Engineering Challenge** — iOS가 백그라운드에서 감시할 수 있는 영역은 **20개가 한도**인데,\
  주변 기록은 얼마든지 있을 수 있음
- **Design Decision** — **가장 가까운 18개** + 반경 3km 「재중심」 **지오펜스 1개**만 감시하고, 그 경계를 벗어나면 목록을 갱신.\
  배터리를 쓰고 심사에서 설명하기 어려운 상시 백그라운드 GPS 대신 선택.\
  여정은 수동 입력 대신 **사진 EXIF 좌표** + 근접 군집화 · PostGIS로 복원
- **Evidence** — **App Store · Play Store 실서비스**, 회고 하이라이트는 Gemini로 생성하고\
  도시 배지 이미지는 Gemini 이미지 모델이 안 되면 FLUX.1(Cloudflare 제공자 추가)로 대체 생성하고 이미지 없는 배지는 자동으로 채움.\
  한국어 · 영어 · 스페인어 · 일본어 **4개 언어**(푸시 · AI 하이라이트 포함), 지도 목록 모드 · 장소 검색 · 마커 군집화, 회고 공유 카드 3종.\
  1.0.10(2026.11)에서 커뮤니티 · 댓글 · 프로필 · 스페이스에 올리는 사진의 **EXIF(GPS) 위치 정보를 지우고** 올리고, 저장소의 익명 업로드 · 덮어쓰기 정책을 제거

---

## 길목 (Gilmok) — 오프라인 우선 지도 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.03 ~ 현재 |
| 플랫폼 | iOS · Android · Web (Flutter, 실서비스 중) · [App Store](https://apps.apple.com/app/id6761645899) · [Google Play](https://play.google.com/store/apps/details?id=com.wayArchive.joonhwan.way_archive) · [웹](https://apps.joon.is-a.dev/gilmok/) |
| 주요 기술 | Flutter · Dart · Riverpod · go_router · Drift (SQLite) · Supabase · flutter_map · vector_map_tiles (OpenFreeMap) · Firebase |

> Google My Maps · 네이버 지도에 모아둔 장소를 가져와 네트워크 없이 쓰는 오프라인 우선 지도 앱

- **Problem** — My Maps에 모아둔 장소가 정작 **데이터가 안 터지는 해외**에서 쓸모가 없음
- **Engineering Challenge** — **URL 하나로** 지도를 통째로 가져와 재동기화하고,\
  오프라인 타일 위에 **수천 개 마커**를 폰에서 끊김 없이 그리기
- **Design Decision** — **Drift(SQLite)를 원본**, Supabase는 선택적 동기화로 두어 **네트워크 없이** 모든 기능이 동작(클라우드 우선이면 가장 필요한 곳에서 실패).\
  마커를 전부 그리는 대신 **supercluster 군집화**,\
  타일 캐시를 제어하려고 flutter_map을 래퍼 없이 직접 사용
- **Evidence** — **App Store · Play Store 실서비스**,\
  사용자 지도 한 장에 **최대 2,798개(누적 8,002개) 마커를** 성능 저하 없이 렌더링.\
  4개 언어, 전체 지도 검색, KML · GeoJSON · CSV 내보내기와 백업 · 병합 복원, GPX · KML · KMZ 가져오기,\
  마커 사진 · 스마트 컬렉션 · 여행 모드, iOS · Android 홈 위젯, 읽기 전용 지도 공유 링크(테스트 348개).\
  1.0.7 · 1.0.8(2026.10)에서 오프라인 폰트 다운로드 · 스플래시 크래시를 고치고, AGP 9 전환으로 생긴 Android 시작 크래시(R8 엄격 모드 × WorkManager)를 당일 긴급 수정

---

## Pick and Go — 갈 수 있는 랜덤 여행 코스 뽑기 앱

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.06 ~ 현재 |
| 플랫폼 | iOS · Android (Flutter, 실서비스 중) · [App Store](https://apps.apple.com/app/id6770894684) · [Google Play](https://play.google.com/store/apps/details?id=com.pickngo.joondev.pick_and_go) · [소개 페이지](https://apps.joon.is-a.dev/pick-and-go/) |
| 주요 기술 | Flutter · Dart · Riverpod · go_router · Neon (Data API · RLS · Functions) · Firebase (Auth · Remote Config · Crashlytics) · AdMob |

> 위치 · 이동수단 · 시간으로 실제 갈 수 있는 랜덤 여행 코스를 게임처럼 뽑아주는 앱

- **Problem** — 랜덤 여행 추천은 재밌지만,\
  가진 시간과 이동수단으로 **못 가는 곳**이 나오면 쓸모가 없음
- **Engineering Challenge** — 같은 환승역이 **노선마다 다른 이름**이라 지하철 직통 · 1회 환승 경로 계산이 깨짐
- **Design Decision** — **먼저 거르고 뽑기**:\
  이동수단별 거리 범위로 후보를 제한한 뒤 추첨해 **모든 결과가 도달 가능**(뽑고 나서 다시 뽑는 방식은 추첨을 낭비하고 반복에 빠질 수 있음).\
  역 이름은 경로 계산 전에 **정규화**
- **Evidence** — **App Store · Play Store 실서비스**, 룰렛 · 사다리 · 카드 뽑기 UI와 번갈아 뽑는 커플 모드.\
  1.1.0(2026.10)에서 돌아오는 길 · 영업시간 · 막차 안전장치를 넣고, 앱의 DB 직접 연결을 Firebase 익명 토큰 + Neon Data API · RLS로 교체.\
  이어서 **시간표 기반 제약 코스 엔진**(Top 3 · 트레이드오프 비교, 실시간 · 시간표 · 추정 정보 표시)과 코스 진행 Android 알림 · iOS Live Activity 추가(테스트 309개).\
  막차는 공공 API 키를 앱에 두지 않으려 Neon Function 교통 중계(Firebase 토큰 검증 · 캐시 · 재시도 · 쿼터 보호)를 거쳐 귀가 열차를 두 역 시간표로 이어 검증될 때만 표시하고,\
  **검증 못 하면 안전하다고 표시하지 않음**(대구부터, Remote Config로 단계 공개).\
  1.2.1(2026.10)에서 체크인 시점 코스 시간표 스냅샷 · 장소 미정 칸 지도 앱 검색,\
  로그에서 좌표 · 검색어 · 응답 원문을 걷어내고 탈퇴 시 Apple 토큰 해지.\
  1.2.4에서 조건 설정의 비 예보 힌트(기상청 단기예보, Remote Config 스위치)와 공휴일 전날 리마인더 추가

---

## Discard — 내가 버린 것들의 박물관

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.10 ~ 현재 |
| 플랫폼 | iOS · Android (Flutter, 실서비스 중) · [App Store](https://apps.apple.com/app/id6819698341) · [Google Play](https://play.google.com/store/apps/details?id=com.joondev.discard) · [소개 페이지](https://apps.joon.is-a.dev/discard/) |
| 주요 기술 | Flutter · Riverpod · go_router · Drift (SQLite) · Neon (Data API · Storage · Functions) · Firebase (Auth · App Check · Analytics · Crashlytics · Remote Config) · Apple Vision / ML Kit · home_widget |

> 버린 물건을 번호 붙은 전시품처럼 기록해 나의 소비 · 소유 패턴을 보여주는 앱

- **Problem** — **무엇을 버리는지**도 무엇을 사는지만큼 습관을 말해 주지만,\
  그 패턴을 볼 방법이 없음
- **Engineering Challenge** — 여러 기기 간 **로컬 우선 동기화**:\
  기기 시각은 초 단위라 같은 초의 수정을 못 가리고,\
  두 기기가 같은 전시 번호를 만들 수 있으며,\
  동기화가 쓴 내용이 다음 동기화를 부르는 **무한 반복**
- **Design Decision** — Drift를 원본으로 두고 Neon Data API(Firebase JWT + RLS)로 기기 시각이 아닌 **서버 시계 커서 기준 증분 동기화**,\
  겹친 번호는 모든 기기가 같은 답을 내는 규칙으로 재번호.\
  사진은 저장소에 직접 접근시키지 않고 Neon Function이 용량 · 개수 한도와 App Check를 거쳐 **서명 URL 발급**.\
  누끼는 기기 안에서(Vision / ML Kit) 처리해 **사진을 외부로 보내지 않음**
- **Evidence** — 동기화 · 도메인 규칙 · 스키마 업그레이드를 검증하는 **단위 · 마이그레이션 테스트 132개**.\
  1.1.0에서 아직 가진 물건을 두는 「수장고」, 사용 기록 · 하루당 비용 · 재구매 감지, 선물 · 수리 이벤트, 4개 언어와 기기 지역 기준 통화 추가.\
  1.2.0(2026.11)에서 홈은 지난 달로 · 박물관은 연도별 전시실로 넘겨 보게 하고, 전시 번호를 버린 날짜 순으로 매김

---

## Almost — 하려다 만 것들의 묘지

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.10 ~ 현재 |
| 플랫폼 | iOS · Android (Flutter, 실서비스 중) · [App Store](https://apps.apple.com/app/id6820918569) · [Google Play](https://play.google.com/store/apps/details?id=com.joondev.almost) · [소개 페이지](https://apps.joon.is-a.dev/almost/) |
| 주요 기술 | Flutter · Riverpod · go_router · CustomPainter · Neon (Postgres · Data API) · Firebase (Auth · Analytics · Crashlytics · Remote Config) · flutter_local_notifications |

> 하고 싶은 일을 적어 두면 때가 되어 물어보고, 해낸 일은 꽃밭에 · 그만둔 일은 묘지에 남기는 앱

- **Problem** — 하려던 일은 조용히 잊혀 감.\
  때가 되면 물어보고, 해낸 일은 **꽃으로** · 그만둔 일은 **묘비로** 남겨 돌아보게 하기
- **Engineering Challenge** — **앱 서버가 없음**:\
  클라이언트가 Neon Data API로 Postgres와 바로 통신하므로 소유권 · 한도 · 유료 아이템을 **DB가 지켜야 함**.\
  콜드 스타트 직후 갓 발급된 토큰에선 사용자 id가 비어 RLS가 **조용히 빈 결과**를 돌려줌
- **Design Decision** — 직접 운영해야 하는 백엔드 대신 **규칙을 Postgres에 둠**(RLS · 트리거 · CHECK, 공개 묘지는 SECURITY DEFINER RPC).\
  RLS는 **빈 결과 대신 오류**를 내고 클라이언트가 재시도.\
  확인 알림은 iOS 대기 한도(64) 안에서 **가까운 50개만 재예약**
- **Evidence** — 익명 사용자 여럿으로 RLS · 트리거 · RPC를 검증하는 **16단계 서버 E2E**,\
  앱 카탈로그와 서버 시드를 대조하는 테스트를 포함한 **Flutter 테스트 111개**.\
  목표 이벤트 기록과 「포기의 패턴」 화면, 동기 × 결과 분석, 시작까지 걸린 기간의 중앙값(Kaplan–Meier), 연간 회고 카드 공유.\
  1.0.2에서 첫 할일을 바로 적는 예시 칩과 놓친 확인을 다음 날 한 번 더 묻는 알림 추가.\
  1.0.4(2026.11)에서 펼친 폴더블 · 태블릿의 목록 화면을 640dp 폭으로 가운데 고정하고, 상점이 닫혀 있는 동안 테스트 구매 RPC의 실행 권한을 DB에서 회수

---

## 누렁소검은소 — 선출직 공약 · 의정활동 공개 기록

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.09 ~ 현재 |
| 플랫폼 | Web (운영 중) · [웹사이트](https://nureongso.joon.is-a.dev) · [GitHub](https://github.com/teiresias22/nureongso) |
| 주요 기술 | Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Supabase (PostgreSQL) · Python (httpx · psycopg · pdfplumber) · Gemini · Claude · Codex · GitHub Actions · Vercel |

> 선출직이 무슨 공약을 했고 얼마나 지켰는지, 임기 동안 무엇을 했는지 공개 기록으로 나란히 보여주는 서비스 — 기관이 공개한 기록만 옮기고 의견은 싣지 않습니다

- **Problem** — 선거 공보물만으로는 재선 의원이 지난 임기에 무엇을 했는지 알 수 없고,\
  공약 · 기록은 **6개 기관**의 API · 엑셀 · PDF에 흩어져 있음
- **Engineering Challenge** — **빠짐없고 정확한 데이터 확보**.\
  인증키 없이 호출하면 페이지 인자를 무시하고 **같은 5행**을 총건수만 정상으로 돌려주는 API,\
  의원 코드 없이 이름(한자 · 띄어쓰기 · 괄호 표기 혼재)만 주는 출결 · 겸직 데이터
- **Design Decision** — LLM은 「이 공약과 이 기록이 같은 일인가」만 판단하고, 이행 여부는 **공개된 SQL 규칙표**가 결정\
  — 다시 돌려도 같은 답이 나오고 **누구나 검증 가능**.\
  측정할 근거가 없는 공약은 억지로 판정하지 않고 **판단불가**로 남김(국회의원 공약 중 입법형은 약 10%)
- **Evidence** — 선거공보 1,683건에서 **공약 21,336건 추출**,\
  국회의원 3,239명 · 단체장 · 교육감 259명 기록을 **GitHub Actions로 정기 갱신**, 소스와 판정 규칙 공개.\
  공동발의 네트워크 그래프, 출결 · 재산 · 겸직 · 해외출장 · 연구단체 기록, 같은 선거구 후보 간 공약 비교 제공.\
  2026.10 판정 개선은 **재는 장치부터**(R0 — 판정 변화 0건): 정답 표본(gold v1)과 사실 라벨로 정밀도를 재고, 판정 분기마다 기대 판정을 고정하는 계약 시험을 둔 뒤\
  규칙 판(R1 ~ R3)을 올리며 바뀐 기준을 적용일과 함께 공개 기록 — 지금 임기 공약만 대조 · 철회 법안 제외 · 재보궐은 그 선거일부터 임기 계산 등.\
  LLM 검수는 Claude · Codex가 따로 보고 **합의한 것만 반영**, 갈린 것만 사람 확인 목록으로, Gemini 일일 한도가 차면 Claude로 이어 감.\
  사람이 단 검수 표시는 재대조 · 재파싱이 덮지 않게 하고, 크롤러 prefetch가 함수 CPU를 다 쓰던 문제는 CDN 캐시 · 학습용 크롤러 차단으로 해소.\
  임기 첫해 발주 근거에는 취임 전에 같은 사업 공고가 있었는지 함께 적어 **전임 때 준비된 사업**을 구분

---

## joon-dev 웹 — 개인 프로젝트 허브

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.07 ~ 현재 |
| 플랫폼 | Web · [웹사이트](https://apps.joon.is-a.dev/) |
| 주요 기술 | pnpm 모노레포 · Vite + React · Next.js 16 · TypeScript · Firebase Hosting · GitHub Actions |

> 앱마다 따로 있던 랜딩 · 약관 사이트를 Firebase Hosting 하나로 합친 pnpm 모노레포 — 앱 7개 · 웹 프로젝트 2개, 한국어 · 영어 페이지와 앱별 쇼릴 영상

- **Problem** — 앱마다 호스팅 사이트 · 랜딩 · 약관이 따로였고,\
  앱 하나를 추가하려면 **설정 파일 여러 개**를 손으로 고쳐야 했음
- **Engineering Challenge** — Vite · Next.js 앱을 한 Firebase Hosting 사이트의 **서브패스로 서빙**\
  — rewrites · 캐시 헤더, 끝 슬래시 없이 들어오면 **빈 화면**이 뜨는 문제
- **Design Decision** — `apps.config.json` 하나에서 sitemap · Remote Config · Hosting rewrites/headers/redirects를 생성해 **손으로 고치는 파일을 없앰**.\
  끝 슬래시 리다이렉트는 glob이 슬래시를 무시해 무한 리다이렉트가 되므로 **regex 사용**
- **Evidence** — master 푸시마다 빌드 · 배포 후 smoke-check가 **모든 서브패스의 HTTP 200 + title을** 확인,\
  PR마다 **Firebase 미리보기 채널**.\
  앱 페이지의 스토어 버전 · 릴리스 노트는 App Store 조회로 채우고, 길목의 읽기 전용 지도 공유 뷰어(/s/:token)도 여기서 서빙.\
  2026.10 운영자 전용 앱 지표 대시보드(`/admin/` — 7일 설치 · 삭제 · 평점 · 새 리뷰, 웹 서비스 GA4 방문)와\
  스토어 최신 버전 · 노트를 앱 페이지에 반영하는 `sync:release` 스크립트(순수 함수 + 테스트) 추가, SEO 감사 High ~ Low 항목(하위 경로 정적 HTML · soft 404 · hreflang · LCP) 정리.\
  Pulse(웹)를 목록에 더해 앱 → 웹 순 · 종류 배지로 정리하고, 길목의 구글 마이맵 오프라인 가이드 페이지(/guide) 추가.\
  앱 안 「개발자의 다른 앱」 화면이 읽는 `developer-apps.json`(5개 언어 설명)을 여기서 생성하고 아이콘 · 쇼릴은 Cloudflare R2에서 서빙\
  — 7개 앱이 정적 JSON 하나로 열기 · 설치 · 웹 링크를 보여 주게 해 앱마다 두던 보조 Firebase 프로젝트를 없앰

---

## Pulse — 지구에서 일어난 일을 3D 지구본으로 되감아 보기

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.10 ~ 현재 |
| 플랫폼 | Web (운영 중) · [웹사이트](https://pulse.joon.is-a.dev) · [GitHub](https://github.com/teiresias22/pulse) |
| 주요 기술 | React 19 · TypeScript · Vite · globe.gl (WebGL) · satellite.js · USGS · Launch Library 2 · NASA EONET · NOAA (NWS · SWPC) · CelesTrak · iNaturalist · GitHub Actions · GitHub Pages |

> 지난 7일간의 지진 · 태풍 · 토네이도 경보 · 산불 · 오로라 · 로켓 발사 · 위성 궤도와 최근 야생동물 관찰을 3D 지구본 위에서 시간 스크러버로 되감아 보는 웹 페이지

- **Problem** — 지진 · 기상 재해 · 발사 · 위성 위치는 출처마다 따로 있어 **같은 시간축**에서 볼 수 없음
- **Engineering Challenge** — 형식이 다른 **7개 출처**를 한 이벤트 모델로 묶고,\
  재생 중 스크럽 · 배속 변경이 **되돌려지지 않게** 시간 상태를 다루기,\
  재생 중 계속 바뀌는 밤낮 경계 · 궤도선 · 경보 구역이 **셰이더 재컴파일**로 끊기지 않게 하기
- **Design Decision** — 출처마다 어댑터가 공통 `PulseEvent`로 바꾸고, 위성은 서버 없이 하루 한 번 받은 **궤도 요소(TLE)로 브라우저에서 위치를 계산**해 아무 시각으로나 되감을 수 있게 함.\
  「시각 t에 보일 이벤트」 · 태양 직하점 · URL 해시는 **순수 함수**로 두어 공유 링크가 같은 장면을 염.\
  밤 덮개 · 궤도선 객체는 재사용하고 토네이도 경보 구역은 7일치를 한 번에 두고 색만 바꿔 재컴파일을 없앰.\
  동물 관찰은 GitHub Actions 수집기가 하루 한 번 모아 정적 파일로 사이트와 같이 배포(서버 없음)
- **Evidence** — 시간 스크러버 · 재생 · 키보드 조작 · 레이어 토글 · 상세 카드, 겹친 발사 병합,\
  WebGL이 없으면 최근 기록을 목록으로 대체, 출처 링크는 http(s)만 허용, master 푸시마다 GitHub Pages 배포.\
  2026.10 태풍 경로(관측점 보간) · 산불, 갱신 · 취소까지 반영한 미국 토네이도 경보 구역, Kp 지수로 계산한 오로라 띠,\
  저궤도 위성 약 56개(정거장 도킹 판정 · 아무 위성 따라가기), iNaturalist 동물 관찰(칸별 묶음), 시각별 밤낮 경계 · 확대 위성 타일을 더하고,\
  스페인어 · 일본어 지원 · 주소를 pulse.joon.is-a.dev로 이전

---

## 멀티앱 마케팅 자동화 — 자체 앱 홍보용 별도 시스템

| 항목 | 내용 |
| --- | --- |
| 기간 | 2026.04 ~ 현재 (자동 발행 기준) |
| 플랫폼 | Threads · Instagram (자체 프로젝트 8개 — 앱 7 · 웹 서비스 1 — 를 한 계정에서 운영) |
| 주요 기술 | Claude Agent SDK · Supabase (pg_cron · pg_net) · Threads / Instagram Graph API · UTM 리다이렉터 · GitHub Actions + ffmpeg (숏폼 · Reels) · Gemini (백업 작성) |

> 마케팅 인력 없이 혼자 만든 앱들을 알리기 위한 멀티에이전트 게시 · 계측 시스템

- **Problem** — 혼자 만든 **앱 · 서비스 8개**를 꾸준히 알려야 하고,\
  어떤 게시물이 **실제 설치로 이어지는지** 알아야 함
- **Engineering Challenge** — 어트리뷰션.\
  게시 → 클릭 → 설치 퍼널이 좋아 보였지만 **클릭 대부분이 크롤러**였고,\
  UA 규칙은 크롤러가 버전을 바꿀 때마다 뚫렸으며\
  범위를 넓히면 축약 UA를 쓰는 **실제 안드로이드 사용자**가 빠짐
- **Design Decision** — CMO · ContentWriter · PerformanceAnalyst · SocialMediaManager **4개 에이전트**가 기획 · 작성 · 분석을 나누고,\
  발행은 GitHub Actions 대신 **Supabase pg_cron + pg_net**으로 서버에서 처리(앱별 슬롯 라우팅 — Threads 하루 4회 + Instagram 지역별 카드 · 캐러셀 · Reels, 국내 전용 프로젝트 3개는 한국어 슬롯을 번갈아 사용).\
  봇 판정은 타이밍 · IP 평판(게시 60초 내 도착 · 같은 UA 120초 내 재등장 · 이미 봇으로 찍힌 IP)으로 바꾸고,\
  집계는 블랙리스트 → **실제 플랫폼 화이트리스트**로 전환(크롤러는 UA를 계속 바꾸므로 블랙리스트는 항상 뒤처짐), 과거 데이터는 소급 정정
- **Evidence** — 2026.04부터 자동 발행 운영 중이며, 2026.10 **8개 프로젝트로 확장**하고 앱마다 **9:16 숏폼 영상을 매일 자동 렌더링**.\
  자기 클릭 · 테스트 설치는 따로 분류하고(디버그 빌드 · 30분 내 3건 이상 연속 설치 자동 표시) 봇 클릭에 부풀려진 가중치를 소급 정정.\
  봇 수치는 숨기지 않고 따로 표기해, 0이 되면 계측이 멈췄다는 신호로 사용.\
  2026.10 앱 지표 수집기(`app_metrics_daily` — GA4 · PostHog · 앱 DB · App Store · Google Play)를 붙여\
  주간 Slack 다이제스트에 앱별 7일 평균 DAU · WAU · 설치 · 가입 · 핵심 행동과 지난주 대비, **수집 실패 경고**까지 싣도록 함.\
  Instagram 프로필 링크는 앱 허브로 보내는 리다이렉터로 클릭을 기록하고, Instagram 앱 밖 모바일 UA로 오는 링크 미리보기 요청은 봇으로 거름.\
  이어서 앱 · 웹 서비스를 **PostHog 한 프로젝트**에 `app` 속성으로 모으고 7개 앱에 공통 이벤트(로그인 · 온보딩 · 핵심 행동)와 활성화 퍼널을 둠.\
  웹의 Google Play 버튼이 웹 방문자 id를 **Install Referrer**로 넘겨 설치 뒤 웹 · 앱 기록을 한 사람으로 잇고(alias),\
  그 과정에서 Time with Me · 길목의 설치 귀인이 함수가 없는 다른 프로젝트를 불러 **한 건도 쌓이지 않던 것**을 찾아 고침.\
  2026.11 7개 앱의 스토어 이름 · 부제 · 키워드를 실제 리스팅을 읽어 다시 쓰고(이름 · 부제와 겹치는 키워드 제거, 외국어 페이지에 남아 있던 한국어 이름 교체) App Store Connect · Play API로 반영.\
  2026.12 GitHub 예약 실행이 밀려 Reels · 숏폼 영상이 유실된 것을 찾아 발행 트리거를 pg_cron → `workflow_dispatch`로 옮기고(지연 약 1초 실측), 숏폼 미첨부 · dispatch 경로를 보는 **감시기**를 새로 둠
