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

- 신뢰성: 기업/공공기관 대상 서비스에 적합한 안정적 이미지
- 기술력: IT 인프라, 유지보수, 아웃소싱 분야의 전문성 표현
- 명료성: 정보 구조가 명확하고 사용자가 빠르게 이해할 수 있는 UI
- 실용성: 문의 전환과 정보 탐색에 최적화된 경험

### 2.2 디자인 톤앤매너

- 딥 네이비 기반의 엔터프라이즈형 레이아웃
- 기술적이고 세련된 블루 액센트 사용
- 여백과 카드형 구조를 통해 정보 가독성 확보
- 인터랙티브 요소는 단순하고 직관적으로 구성

---

## 3. 디자인 토큰 (Design Tokens)

### 3.1 색상 토큰 (Color Tokens)

#### 브랜드 컬러

- `--color-primary`: `#0A192F`
- `--color-secondary`: `#0066FF`
- `--color-accent`: `#00F0FF`

#### UI 컬러

- `--color-bg`: `#F8FAFC`
- `--color-surface`: `#FFFFFF`
- `--color-text`: `#0F172A`
- `--color-text-muted`: `#64748B`
- `--color-border`: `#E2E8F0`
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
- `--text-base`: `1rem` / `16px`
- `--text-lg`: `1.125rem` / `18px`
- `--text-xl`: `1.35rem` / `21px`
- `--text-2xl`: `2rem` / `32px`
- `--text-3xl`: `2.75rem` / `44px`

#### 제목/본문 스타일

- Hero title: `700` / `1.2`
- Section title: `700` / `1.3`
- Card title: `600` / `1.4`
- Body text: `400` / `1.6`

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

#### Primary Button

- 배경: `--color-secondary`
- 텍스트: `#FFFFFF`
- Hover: 밝은 블루/그라디언트 강조
- 사용처: 문의/CTA

#### Secondary Button

- 배경: 투명 또는 흰색
- 테두리: `--color-border`
- 텍스트: `--color-text`
- 사용처: 회사소개/보조 CTA

#### 버튼 규칙

- `type="button"` 명시
- 최소 높이: `48px`
- 패딩: `12px 24px`

### 5.2 카드 (Cards)

- 배경: `--color-surface`
- 테두리: `1px solid --color-border`
- Radius: `12px`
- Shadow: `--shadow-card`
- Hover 시 약한 그림자 확장

### 5.3 폼 요소 (Form Controls)

- 입력창 기본 테두리: `#CBD5E1`
- Focus 상태: `--color-secondary`
- 에러 상태: `--color-danger`
- 라벨은 명확하게 표시하고 접근성 기준에 맞게 구성

### 5.4 헤더 / GNB

- 로고는 좌측 고정
- 주요 메뉴는 Desktop에서 수평 정렬
- Mobile에서는 햄버거 메뉴로 축약
- CTA 버튼은 우측에 배치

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
