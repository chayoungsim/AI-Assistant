# 정보 아키텍처 및 상세 사이트맵 (Information Architecture & Sitemap)

---

## 1. 문서 정보 (Document Information)

| 항목 | 내용 |
| :--- | :--- |
| **문서명** | CN T HOTH Corporate Website Renewal 정보 아키텍처 및 상세 사이트맵 |
| **프로젝트명** | 씨앤토트 통합 기업 웹사이트 리뉴얼 프로젝트 |
| **작성일** | 2026년 7월 31일 |
| **작성자** | AI Assistant / 프로젝트 구축팀 |
| **문서 버전** | v1.2 (2-Depth 사이트맵 확정안) |
| **관련 문서** | [00-project-charter.md](file:///c:/AI-Assistant/docs/00-project-charter.md), [01-requirements.md](file:///c:/AI-Assistant/docs/01-requirements.md), [02-benchmark.md](file:///c:/AI-Assistant/docs/02-benchmark.md) |

---

## 2. IA 및 사이트맵 설계 원칙 (Design Principles)

1. **단일 브랜딩 & 통합성 (Single Unified Brand)**:
   * 분리되어 있던 '유지보수/HW 사이트'와 '아웃소싱 사이트'를 단일 도메인(`cnthoth.com`) 및 통합 체계로 단일화.
2. **B2B 신뢰도 극대화 (Trust-First Architecture)**:
   * 메인 1차 메뉴에 **'회사소개(About Us)'** 대메뉴를 신설하여 대기업 데이터센터 운영 실적, 글로벌 파트너십, 연혁을 전면에 배치.
3. **직관적인 2-Depth 구조 (Simple & Direct 2-Depth Structure)**:
   * 1 Depth(대메뉴) - 2 Depth(중메뉴)의 깔끔한 2단계 트리 구조로 단순화하여 탐색 피로도를 최소화하고 직관적인 정보 접근성 제공.
4. **전환 유도 중심의 Contact Points (Lead Generation)**:
   * GNB 우측 상단 영구 고정 문의 버튼 + 모든 서브 페이지 하단 Quick CTA 연동으로 견적 문의 전환 유도.

---

## 3. 전체 사이트맵 트리 (Overall Sitemap Tree Structure - 2 Depth)

```
CN T HOTH Corporate Website (cnthoth.com)
│
├── 1.0 메인 (Home) [/]
│
├── 2.0 회사소개 (About Us) [신규] [/about]
│   ├── 2.1 기업개요 [/about/overview] (CEO 인사말, 미션/비전, 핵심가치)
│   ├── 2.2 회사연혁 [/about/history] (성장 타임라인)
│   ├── 2.3 고객사 & 레퍼런스 [/about/references] (SK그룹사 데이터센터 등 실적)
│   ├── 2.4 인증 & 파트너십 [/about/partnerships] (MS, NetApp, Oracle 등 인증)
│   └── 2.5 오시는 길 [/about/location] (본사 위치, 지도 API, 교통편)
│
├── 3.0 IT 인프라 & 유지보수 (Infra & Maintenance) [/infra]
│   ├── 3.1 시스템 구축 [/infra/construction] (H/W, S/W 구축 및 이행 절차)
│   ├── 3.2 시스템 유지보수 [/infra/maintenance] (설치/변경, HA, 종합유지보수, 성능분석)
│   └── 3.3 시스템 컨설팅 [/infra/consulting] (인프라 진단 및 전략 제안)
│
├── 4.0 IT 아웃소싱 (IT Outsourcing) [/outsourcing]
│   ├── 4.1 Infra 운영 서비스 [/outsourcing/infra] (데이터센터 24*365, 서버, VDI, 네트워크)
│   └── 4.2 APP 개발/운영 서비스 [/outsourcing/app] (기업시스템, 쇼핑몰, 보험분야)
│
├── 5.0 솔루션 & 파트너 (Solutions & Partners) [/solutions]
│   ├── 5.1 모니터링 솔루션 [/solutions/monitoring] (OnTune, OnTune VM)
│   ├── 5.2 백업 & 특화 솔루션 [/solutions/backup-special] (Phummy, 비파괴검사)
│   └── 5.3 하드웨어 & 클라우드 [/solutions/hardware-cloud] (NetApp, Oracle, Cloud Z)
│
├── 6.0 채용안내 (Careers) [/careers]
│   ├── 6.1 인재상 & 조직문화 [/careers/culture]
│   └── 6.2 채용공고 [/careers/jobs] (상시 및 프로젝트 채용)
│
└── 7.0 견적 및 문의 (Contact Us) [/contact]
    ├── 7.1 온라인 문의/견적 신청 [/contact/inquiry] (통합 문의 폼)
    ├── 7.2 서비스 이용약관 [/terms] 
    └── 7.3 개인정보 처리방침 [/privacy]
```

---

## 4. 상세 IA 메트릭스 (Detailed Information Architecture Matrix - 2 Depth)

| Page ID | 1 Depth | 2 Depth | URL Path | 주요 콘텐츠 및 핵심 기능 | UI 컴포넌트 | 주요 CTA |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CNT-PG-100** | 메인 | 메인 | `/` | • 비주얼 Hero 슬라이더<br>• 핵심 사업 4종 카로셀<br>• 주요 고객사 로고 슬라이더<br>• Quick Inquiry | Hero Banner, Card Carousel, Logo Wall, Floating Inquiry | [견적 및 문의], [자세히 보기] |
| **CNT-PG-210** | 회사소개 | 기업개요 | `/about/overview` | • CEO 인사말 및 서명<br>• 미션 & 비전 카드시각화<br>• 4대 핵심 가치 안내 | Profile Card, Graphic Grid, Mission Icon | [상담 신청] |
| **CNT-PG-220** | 회사소개 | 회사연혁 | `/about/history` | • 설립부터 현재까지 연도별 주요 성과<br>• 대형 수주 및 파트너십 체결 내역 | Vertical Timeline, Scroll Animate | [회사소개서 다운로드] |
| **CNT-PG-230** | 회사소개 | 고객사 & 레퍼런스 | `/about/references` | • SK C&C, SK하이닉스, SKT, KISTI 등 실적<br>• 데이터센터/유지보수 분야별 필터링 | Filterable Logo Grid, Modal Detail | [유사 구축 문의] |
| **CNT-PG-240** | 회사소개 | 인증 & 파트너십 | `/about/partnerships` | • MS, NetApp, Oracle, Cloud Z 파트너 뱃지<br>• 보유 기술 특화 인증서 | Badge Grid, Lightbox Modal | [파트너 문의] |
| **CNT-PG-250** | 회사소개 | 오시는 길 | `/about/location` | • 서초구 방배동 본사 주소<br>• Kakao/Naver 지도 API, 대중교통 안내 | Map API Container, Traffic List | [길찾기 링크] |
| **CNT-PG-310** | IT 인프라 & 유지보수 | 시스템 구축 | `/infra/construction` | • H/W(서버/스토리지) 및 S/W(App/DB) 구축<br>• 현황조사->이행준비->최적화 3단계 프로세스 | Process Diagram, Comparison Table | [구축 견적 신청] |
| **CNT-PG-320** | IT 인프라 & 유지보수 | 시스템 유지보수 | `/infra/maintenance` | • 설치/변경, HA 고가용성, 종합유지보수<br>• 성능분석/조정 전문가 프로그램 상세표 | Service Card, Comparison Matrix | [유지보수 상담] |
| **CNT-PG-330** | IT 인프라 & 유지보수 | 시스템 컨설팅 | `/infra/consulting` | • 인프라 진단 및 IT 전략 방향성 제안<br>• 4단계 진단 수행 체계 가이드 | Flowchart Step, Benefit List | [컨설팅 신청] |
| **CNT-PG-410** | IT 아웃소싱 | Infra 운영 서비스 | `/outsourcing/infra` | • 24*365 데이터센터, 서버, VDI, 네트워크<br>• SK C&C, SK하이닉스 등 상주 운영 사례 | 4-Block Card, Operation Spec Table | [아웃소싱 문의] |
| **CNT-PG-420** | IT 아웃소싱 | APP 개발/운영 서비스 | `/outsourcing/app` | • 기업 시스템, 쇼핑몰, 보험분야 개발/운영<br>• 주요 수행 프로젝트 및 기술 스택 | Portfolio Card, Tech Stack Badge | [개발 문의] |
| **CNT-PG-510** | 솔루션 & 파트너 | 모니터링 솔루션 | `/solutions/monitoring` | • OnTune 및 OnTune VM 모니터링 솔루션<br>• 실시간 성능 진단 및 도입 효과 | Feature Grid, Spec Sheet | [솔루션 데모 신청] |
| **CNT-PG-520** | 솔루션 & 파트너 | 백업 & 특화 솔루션 | `/solutions/backup-special` | • Phummy 백업 솔루션<br>• 두산 비파괴검사 솔루션 소개 | Product Detail Box, Architecture Map | [도입 문의] |
| **CNT-PG-530** | 솔루션 & 파트너 | 하드웨어 & 클라우드 | `/solutions/hardware-cloud` | • NetApp (Storage/Cloud/HCI)<br>• Oracle (SPARC/X86/Engineered)<br>• Cloud Z 서비스 | Tab Switcher, Product Lineup Card | [제품 견적 요청] |
| **CNT-PG-610** | 채용안내 | 인재상 & 조직문화 | `/careers/culture` | • 씨앤토트 인재상 3대 요소<br>• 복리후생 및 성장 지원 제도 | Benefit Icon Grid, Culture Card | [채용 공고 보기] |
| **CNT-PG-620** | 채용안내 | 채용공고 | `/careers/jobs` | • 진행 중인 상시/프로젝트 채용 리스트<br>• 모집 직무, 자격요건, 제출 서류 안내 | Job List Board, Detail Accordion | [입사 지원하기] |
| **CNT-PG-710** | 견적 및 문의 | 온라인 문의/견적 신청 | `/contact/inquiry` | • 문의 유형 선택(유지보수/구축/아웃소싱 등)<br>• 작성 폼(기업명, 연락처, 파일 첨부)<br>• 개인정보 수집 동의 연동 | Contact Form, File Uploader, Checkbox | [문의 제출하기] |
| **CNT-PG-720** | 공통 모달 | 서비스 이용약관 | `/terms` | • 서비스 이용조건 및 규정 (모달/페이지) | Modal Dialog, Text Scroll Box | [확인] |
| **CNT-PG-730** | 공통 모달 | 개인정보 처리방침 | `/privacy` | • 개인정보 보호법 제30조 관련 수집/보유 규정 | Modal Dialog, Text Scroll Box | [확인] |

---

## 5. As-Is vs To-Be URL 매핑 및 리다이렉트 전략

| 기존 사이트 구분 | 기존 URL (As-Is) | 신규 통합 2-Depth URL (To-Be) | 리다이렉트 처리 방식 |
| :--- | :--- | :--- | :--- |
| **유지보수 사이트 메인** | `/docs/system/maintenance` | `/infra/maintenance` | **301 Permanent Redirect** |
| 시스템 구축 | `/docs/system/maintenance#sc1` | `/infra/construction` | **301 Permanent Redirect** |
| 시스템 유지보수 | `/docs/system/maintenance#sc2` | `/infra/maintenance` | **301 Permanent Redirect** |
| 시스템 컨설팅 | `/docs/system/maintenance#sc3` | `/infra/consulting` | **301 Permanent Redirect** |
| NetApp 라인업 | `/docs/system/netapp1` ~ `netapp4` | `/solutions/hardware-cloud` | **301 Permanent Redirect** |
| Cloud Z | `/docs/system/cloud` | `/solutions/hardware-cloud` | **301 Permanent Redirect** |
| 모니터링 Solution | `/docs/system/monitoring1` ~ `monitoring2` | `/solutions/monitoring` | **301 Permanent Redirect** |
| 백업 Solution | `/docs/system/backup` | `/solutions/backup-special` | **301 Permanent Redirect** |
| Oracle 라인업 | `/docs/system/oracle1` ~ `oracle5` | `/solutions/hardware-cloud` | **301 Permanent Redirect** |
| **아웃소싱 사이트 메인** | `/docs/plus/infra` | `/outsourcing/infra` | **301 Permanent Redirect** |
| Infra 운영 서비스 | `/docs/plus/infra#sc1` ~ `#sc4` | `/outsourcing/infra` | **301 Permanent Redirect** |
| APP 개발/운영 | `/docs/plus/app` | `/outsourcing/app` | **301 Permanent Redirect** |
| 채용공고 | `/board/lists/job` | `/careers/jobs` | **301 Permanent Redirect** |
| 통합 문의 폼 | `/form/write/basic/?type=0` | `/contact/inquiry` | **301 Permanent Redirect** |

---

## 6. 결론 및 향후 단계 (Conclusion & Next Steps)

본 **[03-ia-sitemap.md](file:///c:/AI-Assistant/docs/03-ia-sitemap.md)** 문서의 2-Depth 정보 아키텍처는 직관적이고 군더더기 없는 2단계 구조로 씨앤토트의 모든 서비스와 신규 회사소개 영역을 깔끔하게 재정리하였습니다.

* **다음 단계**:
  1. 본 2-Depth IA를 바탕으로 UI 퍼블리싱 및 와이어프레임 제작 진행.
