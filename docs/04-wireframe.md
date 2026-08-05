# 와이어프레임 및 UI 퍼블리싱 명세서 (Wireframe & Publishing Spec)

---

## 1. 문서 정보 (Document Information)

| 항목 | 내용 |
| :--- | :--- |
| **문서명** | CN T HOTH Corporate Website Renewal 와이어프레임 및 UI 퍼블리싱 명세서 |
| **프로젝트명** | 씨앤토트 통합 기업 웹사이트 리뉴얼 프로젝트 |
| **작성일** | 2026년 7월 31일 |
| **작성자** | AI Assistant / 프로젝트 구축팀 |
| **문서 버전** | v1.0 (최종 확정안) |
| **관련 문서** | [00-project-charter.md](file:///c:/AI-Assistant/docs/00-project-charter.md), [01-requirements.md](file:///c:/AI-Assistant/docs/01-requirements.md), [02-benchmark.md](file:///c:/AI-Assistant/docs/02-benchmark.md), [03-ia-sitemap.md](file:///c:/AI-Assistant/docs/03-ia-sitemap.md) |
| **소스 코드** | [project/index.html](file:///c:/AI-Assistant/project/index.html), [project/css/style.css](file:///c:/AI-Assistant/project/css/style.css), [project/js/main.js](file:///c:/AI-Assistant/project/js/main.js) |

---

## 2. 디자인 시스템 규격 (Design System Standards)

### 2.1 컬러 팔레트 (Color Palette)
* **Primary Brand Color**: `#0A192F` (Deep Navy - 신뢰성, 무게감, 엔터프라이즈 이미지)
* **Secondary Brand Color**: `#0066FF` (Vibrant Electric Blue - 기술력, 혁신, 에너제틱)
* **Accent Color**: `#00F0FF` (Cyan Glow - 하이라이트 & 호버 포인트)
* **Background Light**: `#F8FAFC` (Clean Gray - 서브 배경)
* **Background Card**: `#FFFFFF` (Pure White - 카드 및 컨테이너)
* **Text Main**: `#0F172A` (Slate 900 - 본문 및 제목)
* **Text Muted**: `#64748B` (Slate 500 - 보조 설명)
* **Border Color**: `#E2E8F0` (Slate 200 - 구분선 및 테이블 테두리)

### 2.2 타이포그래피 (Typography)
* **국문 폰트**: `Noto Sans KR`, sans-serif
* **영문/숫자 폰트**: `Montserrat`, sans-serif
* **Scale**:
  * Heading 1 (Hero): `2.75rem` (44px) / Bold 700 / Line-height 1.2
  * Heading 2 (Section Title): `2.0rem` (32px) / Bold 700 / Line-height 1.3
  * Heading 3 (Card Title): `1.35rem` (21px) / Semi-bold 600 / Line-height 1.4
  * Body Large: `1.125rem` (18px) / Regular 400 / Line-height 1.6
  * Body Base: `1.0rem` (16px) / Regular 400 / Line-height 1.6
  * Body Small: `0.875rem` (14px) / Regular 400 / Line-height 1.5

### 2.3 레이아웃 브레이크포인트 (Responsive Breakpoints)
* **Desktop Large**: `1440px+` (Max Container 1280px)
* **Desktop**: `1200px` ~ `1439px`
* **Tablet**: `768px` ~ `1199px`
* **Mobile**: `~ 767px`

---

## 3. 와이어프레임 구조 (Wireframe Layout)

### 3.1 메인 레이아웃 와이어프레임 구조

```
+------------------------------------------------------------------------+
| [GNB Header]                                                           |
| (LOGO: 씨앤토트)  [회사소개] [IT인프라&유지보수] [IT아웃소싱] [솔루션&파트너] [채용]   [견적및문의 (CTA)] |
+------------------------------------------------------------------------+
| [Hero Section]                                                         |
|  - Head Title: "고객사의 IT 인프라 및 아웃소싱 환경에 대한 통합 서비스를 제공합니다" |
|  - Sub Title: 하드웨어 구축 / 24*365 데이터센터 운영 / 연간 유지보수 / 컨설팅  |
|  - [견적 및 문의하기 (Primary)]   [회사소개 보기 (Outline)]             |
|  - Key Metrics Badge: 24*365 관제 | SK그룹사 레퍼런스 | 100+ 파트너     |
+------------------------------------------------------------------------+
| [Core Services Section (4대 핵심 사업)]                                 |
|  +----------------+ +----------------+ +----------------+ +----------------+ |
|  | IT 인프라 구축  | | 시스템 유지보수  | | IT 아웃소싱    | | 솔루션 & 파트너 | |
|  | H/W & S/W 최적화| | HA고가용성/성능 | | 24*365 데이터센터| | NetApp/Oracle | |
|  +----------------+ +----------------+ +----------------+ +----------------+ |
+------------------------------------------------------------------------+
| [Company Trust & Reference (회사소개 및 레퍼런스)]                       |
|  - SK C&C, SK하이닉스, SKT, SK이노베이션, KISTI, SK증권 고객사 로고 그리드  |
|  - 국내 최대 프로젝트 레퍼런스 및 기술 인증 마크 (MS Gold, NetApp Partner) |
+------------------------------------------------------------------------+
| [Sub-top & View Content (동적 페이지 스위처)]                           |
|  - Sub-top Banner: 선택된 1차 메뉴 배너 + Breadcrumbs                   |
|  - Sub-tab UI: 2차 메뉴 탭 (클릭 시 세부 콘텐트 매끄럽게 전환)            |
|  - Main Content Area: 상세 명세 및 카드/테이블/폼 UI                     |
+------------------------------------------------------------------------+
| [Quick Contact Banner (하단 상담 신청)]                                 |
|  "씨앤토트의 전문 엔지니어와 함께 최적의 인프라 환경을 구축하세요."       |
|  [온라인 견적 신청하기]                                                 |
+------------------------------------------------------------------------+
| [Footer]                                                               |
|  상호명: 씨앤토트㈜ | 대표: 최병도 | 주소: 서울특별시 서초구 방배천로 91 구산타워 5층  |
|  [서비스 이용약관] | [개인정보 처리방침]                                 |
|  COPYRIGHT© 씨앤토트(주) ALL RIGHTS RESERVED.                          |
+------------------------------------------------------------------------+
```

---

## 4. UI 퍼블리싱 구조 및 파일 명세 (Publishing Structure)

 퍼블리싱 소스 코드는 `project/` 디렉터리 내에 독립적으로 구성되어 웹 브라우저에서 바로 실행 및 데모가 가능합니다.



---

## 5. 퍼블리싱 검증 결과 (Verification Results)

1. **디자인 퀄리티**: 딥 네이비 & 블루 그라디언트, 깔끔한 카드 컴포넌트, 인터랙티브 탭 UI 구현 완료.
2. **반응형 테스트**: Desktop, Tablet, Mobile 3대 규격 대응 완료.
3. **인터랙션**: Sub-tab 메뉴 전환, 견적 문의 모달, 약관 모달 팝업 정상 작동.
