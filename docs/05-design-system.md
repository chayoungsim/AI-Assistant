# 디자인 시스템 (Design System)

---

## 1. 문서 정보 (Document Information)

| 항목           | 내용                                                                                                                                                               |
| :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **문서명**     | CN T HOTH Corporate Website Renewal 디자인 시스템                                                                                                                  |
| **프로젝트명** | 씨앤토트 통합 기업 웹사이트 리뉴얼 프로젝트                                                                                                                        |
| **작성일**     | 2026년 7월 31일                                                                                                                                                    |
| **작성자**     | AI Assistant / 프로젝트 구축팀                                                                                                                                     |
| **문서 버전**  | v1.0                                                                                                                                                               |
| **관련 문서**  | [00-project-charter.md](00-project-charter.md), [01-requirements.md](01-requirements.md), [03-ia-sitemap.md](03-ia-sitemap.md), [04-wireframe.md](04-wireframe.md) |

---

## 2. 디자인 방향성 (Design Direction)

### 2.1 브랜드 핵심 가치

**신뢰성 (Trust)**: 엔터프라이즈 B2B 고객에게 안정감과 믿음을 주는 브랜드 이미지
**기술력 (Technology)**: IT 인프라, 아웃소싱 분야의 전문성과 혁신성을 시각적으로 표현
**명료성 (Clarity)**: 복잡한 B2B 서비스 정보를 명확한 구조와 가독성 높은 UI로 쉽게 전달

### 2.2 디자인 톤앤매너

**신뢰 (Trust)**: 딥 네이비(`--color-primary`)를 기본으로 사용하여 안정적이고 무게감 있는 엔터프라이즈 이미지를 구축합니다.
**기술 (Technology)**: 선명한 블루(`--color-secondary`)를 포인트로 사용하여 IT 전문성과 혁신적인 기술력을 표현합니다.
**명료 (Clarity)**: 충분한 여백과 카드형 레이아웃, 명확한 타이포그래피 위계를 통해 복잡한 B2B 정보를 쉽게 전달합니다.

---

## 3. 디자인 토큰 (Design Tokens)

### 3.1 색상 토큰 (Color Tokens)

#### 브랜드 컬러

- `--color-primary`: `#0A192F`
- `--color-secondary`: `#0066FF`
- `--color-accent`: `#00F0FF`

#### UI 컬러

- `--color-bg`: `#F8FAFC` (Clean Gray)
- `--color-surface`: `#FFFFFF` (White)
- `--color-text`: `#0F172A` (Slate 900)
- `--color-text-muted`: `#64748B` (Slate 500)
- `--color-border`: `#E2E8F0` (Slate 200)
- `--color-success`: `#10B981`
- `--color-warning`: `#F59E0B`
- `--color-danger`: `#EF4444`

#### 그라디언트

- `linear-gradient(135deg, #0A192F 0%, #0066FF 100%)`
- `linear-gradient(90deg, #0066FF 0%, #00F0FF 100%)`

### 3.2 타이포그래피 토큰 (Typography Tokens)

#### 폰트 패밀리

- `--font-kr`: `"Noto Sans KR", sans-serif`
- `--font-en`: `"Montserrat", sans-serif`

#### 폰트 스케일

- `--text-xs`: `0.75rem` / `12px`
- `--text-sm`: `0.875rem` / `14px`
- `--color-bg`: `#F8FAFC` (Clean Gray)
- `--color-surface`: `#FFFFFF` (White)
- `--color-text`: `#0F172A` (Slate 900)
- `--color-text-muted`: `#64748B` (Slate 500)
- `--color-border`: `#E2E8F0` (Slate 200)
- `--color-success`: `#10B981`
- `--color-warning`: `#F59E0B`
- `--color-danger`: `#EF4444`

#### 제목/본문 스타일
- Hero title (H1): `font-weight: 700` / `line-height: 1.2`
- Section title (H2): `font-weight: 700` / `line-height: 1.3`
- Card title (H3): `font-weight: 600` / `line-height: 1.4`
- Body text: `font-weight: 400` / `line-height: 1.6`

### 3.3 간격 토큰 (Spacing Tokens)

- `--space-1`: `4px`
- `--space-2`: `8px`
- `--space-3`: `12px`
- `--space-4`: `16px`
- `--space-5`: `24px`
- `--space-6`: `32px`
- `--space-7`: `48px`
- `--space-8`: `64px`
- `--space-9`: `96px`

### 3.4 Radius / Shadow 토큰

- `--radius-sm`: `6px`
- `--radius-md`: `12px`
- `--radius-lg`: `20px`
- `--shadow-card`: `0 10px 30px rgba(10, 25, 47, 0.08)`
- `--shadow-hover`: `0 16px 40px rgba(0, 102, 255, 0.16)`

---

## 4. 레이아웃 규칙 (Layout Rules)

### 4.1 컨테이너 폭

- Desktop Large: `max-width: 1280px`
- Desktop: `1200px ~ 1439px`
- Tablet: `768px ~ 1199px`
- Mobile: `~ 767px`

### 4.2 그리드 기준

- 기본 12컬럼 구조 사용
- 섹션 간 여백은 최소 `64px` 이상 유지
- 카드형 UI는 `gap: 24px` 기준으로 정렬

---

## 5. 컴포넌트 스타일 가이드 (Component Style Guide)

### 5.1 버튼 (Buttons)

#### Primary Button (주요 CTA)

- 배경: `--color-secondary`
- 텍스트: `#FFFFFF`
- Hover: 배경색이 살짝 어두워지며 그림자 강조
- 사용처: '견적 및 문의', '상담 신청하기' 등 가장 중요한 행동 유도

#### Secondary Button (보조)

- 배경: `--color-surface`
- 테두리: `--color-border`
- 텍스트: `--color-text`
- Hover: 배경색이 `--color-bg`로 변경
- 사용처: '회사소개 보기', '더 알아보기' 등

#### 버튼 규칙

- 모든 `<button>` 태그에 `type="button"` 명시 (submit이 아닐 경우)
- 최소 높이: `var(--space-7)` (48px)
- 패딩: `var(--space-3) var(--space-5)` (12px 24px)
- Radius: `var(--radius-sm)` (6px)

### 5.2 카드 (Cards)

- **구조**: 이미지(옵션) + 제목 + 요약 텍스트 + 링크
- **스타일**:
  - 배경: `var(--color-surface)`
  - 테두리: `1px solid var(--color-border)`
  - Radius: `var(--radius-md)` (12px)
  - Shadow: `var(--shadow-card)`
- **인터랙션**:
  - Hover 시 그림자가 `var(--shadow-hover)`로 확장되며 위로 살짝 떠오르는 효과 적용 (`transform: translateY(-4px)`)

### 5.3 폼 요소 (Form Controls)

- **기본 상태**: `1px solid var(--color-border)`
- **Focus 상태**: 테두리 색상이 `var(--color-secondary)`로 변경
- **에러 상태**: 테두리 색상이 `var(--color-danger)`로 변경 및 에러 메시지 노출
- **접근성**: 모든 `<input>`에 대응하는 `<label>`을 제공하고 `id`와 `for`로 연결

### 5.4 헤더 / GNB

- **레이아웃**: 로고 - GNB 메뉴 - CTA 버튼(`견적 및 문의`)
- **동작**: 스크롤 시 상단에 고정되는 `Sticky Header` 적용
- **배경**: `var(--color-primary)`
- **모바일**: 햄버거 메뉴 아이콘으로 전환, 클릭 시 전체 메뉴 패널 노출

### 5.5 섹션 타이틀

- 상단에 짧은 소개 문구와 함께 사용
- 제목은 `2rem` 이상, 본문은 `1rem` 수준 유지

---

## 6. 사용성 및 접근성 기준 (Accessibility Standards)

- 텍스트 대비는 WCAG 기준에 맞춰 충분한 명암비 확보
- 버튼/링크는 명확한 포커스 스타일 제공
- 모든 이미지에는 대체 텍스트 또는 의미 있는 설명 제공
- 키보드 탐색이 가능한 UI 구조 유지
- 모달, 탭, 드롭다운은 적절한 포커스 이동과 닫기 동작 지원

---

## 7. 퍼블리싱 구현 원칙 (Publishing Implementation Principles)

- 색상, 간격, 타이포그래피는 토큰 기반으로 관리
- 공통 요소는 재사용 가능한 클래스 형태로 구성
- 반응형은 Mobile First 접근으로 설계
- 인터랙션은 단순하고 빠르게 동작하도록 구성
- 유지보수를 위해 SCSS 변수와 컴포넌트 단위 구조를 우선 적용

---

## 8. 적용 예시 (Application Example)

```css
:root {
  --color-primary: #0a192f;
  --color-secondary: #0066ff;
  --color-accent: #00f0ff;
  --color-bg: #f8fafc;
  --color-surface: #ffffff;
  --color-text: #0f172a;
  --color-text-muted: #64748b;
  --color-border: #e2e8f0;
}
```

---

## 9. 참고 문서

- [00-project-charter.md](00-project-charter.md)
- [01-requirements.md](01-requirements.md)
- [03-ia-sitemap.md](03-ia-sitemap.md)
- [04-wireframe.md](04-wireframe.md)
