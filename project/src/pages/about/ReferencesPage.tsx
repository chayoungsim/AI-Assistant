import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./ReferencesPage.module.scss";

type Category = "cloud" | "data-ai" | "collaboration" | "security";

interface ReferenceCase {
  client: string;
  category: Category;
  summary: string;
  logo: { src: string; width: number; height: number };
}

const categoryLabels: Record<Category, string> = {
  cloud: "클라우드",
  "data-ai": "데이터/AI",
  collaboration: "협업",
  security: "보안",
};

const LOGO_BASE = "/assets/logos/references";

// 출처: https://www.cnthoth.com/board/lists/customer (1~2페이지, 총 20건)
// 로고 이미지는 원본 게시글 썸네일을 그대로 사용 (width/height는 원본 파일의 실제 픽셀 크기)
// 카테고리는 필터링 UX를 위해 각 사례의 요약 내용을 바탕으로 편집팀에서 분류한 값입니다.
const references: ReferenceCase[] = [
  {
    client: "위메이드",
    category: "cloud",
    summary: "Azure 멀티리전 아키텍처를 통해 안정적인 글로벌 게임 서비스 구현",
    logo: { src: `${LOGO_BASE}/wemade.jpg`, width: 385, height: 121 },
  },
  {
    client: "삼표",
    category: "cloud",
    summary: "노후화된 레거시 데이터센터를 Azure로 이전 후 디지털 혁신과 업무 환경의 현대화 실현",
    logo: { src: `${LOGO_BASE}/sampyo.jpg`, width: 385, height: 126 },
  },
  {
    client: "흥국자산운용",
    category: "data-ai",
    summary: "업계 최초 AI 서비스 도입으로 업무 생산성 극대화 및 전사 디지털 전환 속도를 높이다",
    logo: { src: `${LOGO_BASE}/heungkuk-am.jpg`, width: 385, height: 91 },
  },
  {
    client: "앰코테크놀로지",
    category: "data-ai",
    summary: "데이터 환경 투자로 고객 서비스 혁신 및 미래 비즈니스의 토대를 마련",
    logo: { src: `${LOGO_BASE}/amkor.png`, width: 385, height: 144 },
  },
  {
    client: "케이뱅크",
    category: "security",
    summary: "안정적인 금융권 보안 규제 적용과 멀티 클라우드를 통한 효율적인 고객 서비스 지원",
    logo: { src: `${LOGO_BASE}/kbank.jpg`, width: 385, height: 145 },
  },
  {
    client: "크레버스",
    category: "data-ai",
    summary: "학습 진척 및 러닝커브 지표 분석을 위한 클라우드 기반 DW 환경 구축",
    logo: { src: `${LOGO_BASE}/creverse.jpg`, width: 385, height: 89 },
  },
  {
    client: "식음료회사 A사",
    category: "data-ai",
    summary: "데이터 관리 시스템 구축 및 데이터 표준화 확립으로 사용성 및 효율성 향상",
    logo: { src: `${LOGO_BASE}/food-company-a.png`, width: 385, height: 202 },
  },
  {
    client: "이수그룹",
    category: "collaboration",
    summary: "우수한 화학소재 공급과 바이오 의약품 개발사업 추진을 위한 혁신 업무 환경 구축",
    logo: { src: `${LOGO_BASE}/isu-group.jpg`, width: 385, height: 140 },
  },
  {
    client: "씨젠",
    category: "data-ai",
    summary: "디지털 트랜스포메이션으로 내부 업무 환경을 강화하고 분자 진단 대중화를 위한 로드맵 제시",
    logo: { src: `${LOGO_BASE}/seegene.jpg`, width: 385, height: 123 },
  },
  {
    client: "SK텔레콤",
    category: "security",
    summary: "중앙 관제를 통한 출입통제 시스템 자동화 및 데이터 중앙 집중화 구성 완료",
    logo: { src: `${LOGO_BASE}/skt-access-control.png`, width: 385, height: 152 },
  },
  {
    client: "삼성물산",
    category: "cloud",
    summary: "안정적인 멀티클라우드 도입을 통한 업무 데이터 공유모델 구현 및 시스템 안정화 확보",
    logo: { src: `${LOGO_BASE}/samsung-cnt.jpg`, width: 385, height: 191 },
  },
  {
    client: "SK렌터카",
    category: "cloud",
    summary: "안정적인 클라우드 시스템 구현으로 서비스 안정성 확보 및 전용선 서비스로 더 빠르고 스마트하게",
    logo: { src: `${LOGO_BASE}/sk-rentcar.png`, width: 385, height: 182 },
  },
  {
    client: "SK텔레콤 (Tview 2.0)",
    category: "security",
    summary: "클라우드 기반 지능형 영상보안 솔루션으로 ICT강국 코리아의 위상을 이어나가다",
    logo: { src: `${LOGO_BASE}/skt-tview.png`, width: 385, height: 152 },
  },
  {
    client: "티맵모빌리티",
    category: "cloud",
    summary: "Azure를 이용한 서비스 환경 구현과 통합관제 시스템 구현으로 혁신에 혁신을 더하다",
    logo: { src: `${LOGO_BASE}/tmap.png`, width: 385, height: 34 },
  },
  {
    client: "SK네트웍스",
    category: "collaboration",
    summary: "에너지 유통·자동차 정비·정보통신 유통 등 다양한 사업을 운영하는 SK 계열 종합상사의 업무 환경 혁신",
    logo: { src: `${LOGO_BASE}/sk-networks.png`, width: 385, height: 154 },
  },
  {
    client: "티몬",
    category: "collaboration",
    summary: "협업툴 활용을 통해 업무환경을 효율적으로 개선하고 빠른 고객 대응 체계를 구축",
    logo: { src: `${LOGO_BASE}/tmon.jpg`, width: 385, height: 131 },
  },
  {
    client: "SK건설",
    category: "collaboration",
    summary: "클라우드 기반 문서 중앙화와 글로벌 협업 솔루션 도입으로 언제 어디서나 동일한 업무 환경 구성",
    logo: { src: `${LOGO_BASE}/sk-construction.jpg`, width: 351, height: 240 },
  },
  {
    client: "SK텔레콤 (모바일 보안)",
    category: "security",
    summary: "안전한 모바일 업무 환경 구성으로 데이터 연속성과 업무 지속성 향상",
    logo: { src: `${LOGO_BASE}/skt-mobile-security.png`, width: 385, height: 152 },
  },
  {
    client: "한온시스템",
    category: "security",
    summary: "안전한 협업 공간 및 보안 시스템 구축으로 지적재산권 보호 문제 해결",
    logo: { src: `${LOGO_BASE}/hanon-systems.jpg`, width: 385, height: 91 },
  },
  {
    client: "아반스트레이트코리아",
    category: "collaboration",
    summary: "업무 협업툴 도입으로 본사-지사간 원활한 커뮤니케이션을 완성한 LCD 글래스 제조기업",
    logo: { src: `${LOGO_BASE}/avanstrate.jpg`, width: 385, height: 112 },
  },
];

const filters: Array<{ key: "all" | Category; label: string }> = [
  { key: "all", label: "전체" },
  { key: "cloud", label: "클라우드" },
  { key: "data-ai", label: "데이터/AI" },
  { key: "collaboration", label: "협업" },
  { key: "security", label: "보안" },
];

// CNT-PG-230 · 회사소개 > 고객사 & 레퍼런스
export default function ReferencesPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | Category>("all");

  const filteredReferences = useMemo(
    () => (activeFilter === "all" ? references : references.filter((item) => item.category === activeFilter)),
    [activeFilter]
  );

  return (
    <section className="contents">
      <PageHeader
        subtitle="REFERENCES"
        title="고객사 & 레퍼런스"
        lead="SK그룹사를 비롯한 다양한 산업군의 클라우드 전환, 데이터/AI, 협업환경, 보안 구축 사례입니다."
        backgroundImage="/assets/images/page-headers/about-hero.jpg"
      />
      <div className="static">
        <div className={styles.filterGroup} role="group" aria-label="레퍼런스 카테고리 필터">
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              className={styles.filterButton}
              aria-pressed={activeFilter === filter.key}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <ul className={styles.referenceGrid}>
          {filteredReferences.map((item) => (
            <li key={item.client} className={styles.referenceCard}>
              <span className={styles.referenceBadge}>{categoryLabels[item.category]}</span>
              <div className={styles.referenceLogoBox}>
                <img
                  className={styles.referenceLogo}
                  src={item.logo.src}
                  width={item.logo.width}
                  height={item.logo.height}
                  alt={`${item.client} 로고`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h2 className={styles.referenceClient}>{item.client}</h2>
              <p className={styles.referenceSummary}>{item.summary}</p>
            </li>
          ))}
        </ul>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">유사 구축 문의</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
