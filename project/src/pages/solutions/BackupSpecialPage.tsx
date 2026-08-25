import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./BackupSpecialPage.module.scss";

const IMG_BASE = "/assets/images/solutions";

// 출처: https://www.cnthoth.com/docs/system/backup
const plans = [
  {
    id: "starter",
    name: "스타터 플랜",
    capacity: "200GB",
    desc: "고객사 데이터를 품(Phum) 클라우드로 백업",
    features: ["월간 서비스 리포트 제공", "연 1회 방문, 연 1회 원격 지원(복구)"],
    diagram: { src: `${IMG_BASE}/phummy-plan-starter.png`, width: 508, height: 112 },
  },
  {
    id: "basic",
    name: "베이직 플랜",
    capacity: "1TB",
    desc: "고객사 내부에 백업시스템 구축 후 진행",
    features: ["월간 서비스 리포트 제공", "연 1회 방문, 연 2회 원격 지원(복구)"],
    diagram: { src: `${IMG_BASE}/phummy-plan-basic.png`, width: 493, height: 122 },
  },
  {
    id: "standard",
    name: "스탠다드 플랜",
    recommended: true,
    capacity: "1TB",
    desc: "고객사 내 1차 백업 후 품 클라우드로 2차 백업",
    features: ["월간 서비스 리포트 제공", "연 2회 방문, 연 4회 원격 지원(복구)"],
    diagram: { src: `${IMG_BASE}/phummy-plan-standard.png`, width: 1116, height: 165 },
  },
];

// 출처: https://www.cnthoth.com/docs/system/backup ("품 백업 서비스 푸미(Phummy) 특장점" 섹션)
const strengths = [
  {
    id: "ransomware",
    title: "랜섬웨어 대응 백업, 복구 서비스",
    accent: "랜섬웨어",
    image: { src: `${IMG_BASE}/phummy-ransomware-dashboard.jpg`, width: 484, height: 235 },
    features: [
      "일일 백업 및 최대 4주 데이터 보관, 시점 복구",
      "재해 대비 품(Phum) 클라우드로 2차 백업",
      "서버, NAS, PC 등 수량제한 없이 백업 가능",
    ],
  },
  {
    id: "support",
    title: "데이터 전문가의 안정적인 지원",
    accent: "안정적인 지원",
    image: { src: `${IMG_BASE}/phummy-support-dashboard.jpg`, width: 484, height: 234 },
    features: [
      "백업 설정, 모니터링, 점검 서비스 제공",
      "서비스 레벨에 따라 데이터 복구 서비스 제공",
      "랜섬웨어 대응 등 데이터 보호 컨설팅 제공",
    ],
  },
];

// CNT-PG-520 · 솔루션 & 파트너 > 백업 & 특화 솔루션
export default function BackupSpecialPage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="BACKUP & SPECIAL SOLUTION"
        title="백업 & 특화 솔루션"
        lead="IT 환경에 맞는 백업 구성으로 중요 데이터를 보호하는 Phummy 클라우드 백업 서비스를 소개합니다."
        backgroundImage="/assets/images/page-headers/tech-hero.jpg"
      />
      <div className="static">
        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>PRODUCT</span>
            <h2 className={styles.sectionTitle}>Phummy 백업 솔루션</h2>
          </div>

          <ul className={styles.planGrid}>
            {plans.map((plan) => (
              <li key={plan.id} className={styles.planCard}>
                {plan.recommended && <span className={styles.recommendedBadge}>추천</span>}
                <h3 className={styles.planName}>{plan.name}</h3>
                <p className={styles.planCapacity}>{plan.capacity}</p>
                <p className={styles.planDesc}>{plan.desc}</p>
                <div className={styles.diagramWrapper}>
                  <img
                    className={styles.diagramImg}
                    src={plan.diagram.src}
                    width={plan.diagram.width}
                    height={plan.diagram.height}
                    alt={`${plan.name} 백업 아키텍처 구성도`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <ul className={styles.planFeatureList}>
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <div className={styles.strengthHeading}>
            <h2 className={styles.sectionTitle}>품 백업 서비스 푸미(Phummy) 특장점</h2>
          </div>
          <ul className={styles.strengthList}>
            {strengths.map((item) => {
              const [before, after] = item.title.split(item.accent);
              return (
                <li key={item.id} className={styles.strengthCard}>
                  <h3 className={styles.strengthTitle}>
                    {before}
                    <span className={styles.strengthAccent}>{item.accent}</span>
                    {after}
                  </h3>
                  <div className={styles.strengthImageWrapper}>
                    <img
                      src={item.image.src}
                      width={item.image.width}
                      height={item.image.height}
                      alt={`${item.title} 관련 Phummy 대시보드 화면`}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <ul className={styles.detailList}>
                    {item.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.doosanBanner}>
            <p className={styles.doosanEyebrow}>VIRTUALIZATION MANAGEMENT</p>
            <h2 className={styles.doosanTitle}>
              비파괴 이미지 분석 D-Vision
              <br />
              <span className={styles.doosanSubtitle}>제품 소개서 다운로드</span>
            </h2>
            <a
              className={styles.doosanPdfLink}
              href="https://www.cnthoth.com/board/view/files/51"
              target="_blank"
              rel="noopener noreferrer"
            >
              PDF DOWNLOAD
            </a>
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">도입 문의</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
