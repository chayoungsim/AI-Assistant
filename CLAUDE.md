# 프로젝트 컨벤션

## 필수 참조 문서
- 마크업/네이밍: ../Dev/ui-library/docs/publishing-guide.md
- 접근성: ../Dev/ui-library/docs/accessibility-checklist.md (KWCAG 2.2)
- 성능: ../Dev/ui-library/docs/js-performance-checklist.md
- 컴포넌트: ../Dev/ui-library/docs/guide.html


## 코드 생성 시 반드시 지킬 것
- 클래스 네이밍: BEM 축약형, 접두사 규칙(ui-/js-/is-)
- 색상·간격·z-index는 토큰만 사용, 하드코딩 금지
- 모든 이미지에 width/height, 첫 화면은 fetchpriority="high"
- 버튼은 type 명시, div에 클릭 이벤트 금지
- GSAP은 cleanup 필수, transform/opacity만 애니메이션


## 개발 환경
* 언어 : TypeScript
* 선호 프레임워크 : React 19

## 코딩 스타일
* 들여쓰기 : 4칸
* 폰트: Noto Sans KR
* 스타일: SCSS 

## 추가 사항
* 컴포넌트 분리 및 재사용
* 반응형 필수
* 접근성 필수