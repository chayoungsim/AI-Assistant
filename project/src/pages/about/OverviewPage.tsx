import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./OverviewPage.module.scss";

// 출처: https://www.cnthoth.com/docs/sub05/about
const INTRO_TEXT =
  "씨앤토트는 기업의 인프라와 데이터에 가치를 더하고 미래 성장을 디자인 합니다. 클라우드 도입을 위한 기업 분석과 컨설팅을 시작으로, 클라우드 환경 구축 및 운영 기술 지원 서비스까지 전문 매니지드 서비스들을 모두 보유하고 있으며, 도입 후 기업의 안정적인 비즈니스 향상과 기회 모델 발굴을 위한 변화관리 서비스 및 데이터 분석 & AI 서비스까지 제공하는 고객중심의 파트너사 입니다.";
const TAGLINE = "고객이 비즈니스 그 자체에 더 집중하실 수 있도록 디지털 전환의 여정을 함께하겠습니다.";
const CI_PHILOSOPHY =
  "고객의 신뢰를 바탕으로 기업의 새로운 가치를 창조하고 전달하는데 일조하고자 하는 회사의 이념입니다.";

const ciMeanings = [
  { letter: "C", desc: "신용 · 신뢰 · 확신, 전달 · 소통, 도전" },
  { letter: "Thoth", desc: "이집트 신화 속 지혜와 정의의 신 — 학문, 지식, 예술을 창조한 신" },
];

// 출처: https://www.cnthoth.com/docs/sub05/ethics
const ETHICS_DECLARATION =
  '"믿음과 신뢰를 바탕으로 투명하고 공정한 경영 실천"을 통해 상생과 발전의 기업문화를 조성하며, 관련 법규와 기업윤리를 철저히 실천하겠습니다.';

const coreValues = [
  {
    title: "임직원",
    items: [
      "다양성 인정 및 차별 없는 평등한 기회 제공",
      "능력과 성과에 대한 공정한 평가 및 합리적 대우",
      "유연한 기업문화를 통한 국가·사회 발전 기여",
    ],
  },
  {
    title: "고객",
    items: ['"정직한 소통과 신뢰" 기반 최고 수준의 상품·서비스 제공', "고객만족을 최우선 기준으로 설정"],
  },
  {
    title: "협력사 · 경쟁사",
    items: ["투명하고 합리적인 거래 관계 유지", "자유경쟁원칙 준수 및 상호존중"],
  },
  {
    title: "국가와 사회",
    items: [
      "법규 준수 및 건전한 기업문화 조성",
      "임직원의 사회활동 · 봉사 활동 적극 지원",
      "사회적 가치를 회사 이익보다 우선시",
    ],
  },
];

// CNT-PG-210 · 회사소개 > 기업개요
export default function OverviewPage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="ABOUT C&THOTH"
        title="기업개요"
        lead="씨앤토트가 지향하는 가치와 신뢰의 경영 원칙을 소개합니다."
        backgroundImage="/assets/images/page-headers/about-hero.jpg"
      />
      
      <div className="static">
        <div className={styles.introBlock}>
          <p className={styles.introText}>{INTRO_TEXT}</p>
          <p className={styles.tagline}>“{TAGLINE}”</p>
        </div>

        <div className={styles.ciSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>BRAND STORY</span>
            <h2 className={styles.sectionTitle}>C&amp;Thoth의 의미</h2>
          </div>
          <div className={styles.ciGrid}>
            {ciMeanings.map((ci) => (
              <div key={ci.letter} className={styles.ciCard}>
                <span className={styles.ciLetter}>{ci.letter}</span>
                <p className={styles.ciDesc}>{ci.desc}</p>
              </div>
            ))}
          </div>
          <p className={styles.ciPhilosophy}>{CI_PHILOSOPHY}</p>
        </div>

        <div className={styles.valuesSection}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>CORE VALUES</span>
            <h2 className={styles.sectionTitle}>핵심가치 &amp; 윤리경영</h2>
          </div>
          <blockquote className={styles.declaration}>{ETHICS_DECLARATION}</blockquote>
          <ul className={styles.valueGrid}>
            {coreValues.map((value) => (
              <li key={value.title} className={styles.valueCard}>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <ul className={styles.valueList}>
                  {value.items.map((item) => (
                    <li key={item} className={styles.valueItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.ethicsCenter}>
          <h3 className={styles.ethicsCenterTitle}>기업윤리상담센터</h3>
          <p className={styles.ethicsCenterDesc}>
            임직원 및 이해관계자의 윤리 위반 신고와 상담을 신분 보호 원칙 아래 신속하게 처리합니다.
          </p>
          <dl className={styles.ethicsCenterInfo}>
            <div className={styles.ethicsCenterRow}>
              <dt>이메일</dt>
              <dd>
                <a href="mailto:ethics@cnthoth.com">ethics@cnthoth.com</a>
              </dd>
            </div>
            <div className={styles.ethicsCenterRow}>
              <dt>주소</dt>
              <dd>서울시 서초구 방배천로 91, 구산타워 5층</dd>
            </div>
          </dl>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">상담 신청</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
