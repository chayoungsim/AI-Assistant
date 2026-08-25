import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./PartnershipsPage.module.scss";

const LOGO_BASE = "/assets/logos/partners";

// 출처: https://www.cnthoth.com/docs/sub05/about ("Microsoft Advanced Specializations" 섹션)
// 뱃지/아이콘 이미지는 원본 사이트에서 사용 중인 실제 파일을 그대로 사용
const officialPartners = [
  {
    name: "Microsoft Solutions Partner",
    logo: { src: `${LOGO_BASE}/microsoft-partner.jpg`, width: 81, height: 65 },
  },
  {
    name: "Microsoft",
    logo: { src: `${LOGO_BASE}/microsoft.png`, width: 314, height: 67 },
  },
  {
    name: "Adobe Sign",
    logo: { src: `${LOGO_BASE}/adobe.png`, width: 280, height: 73 },
  },
];

const specializations = [
  {
    category: "Azure",
    icon: { src: `${LOGO_BASE}/icon-azure.png`, width: 59, height: 48 },
    items: [
      "Analytics on Microsoft Azure",
      "Infra and Database Migration to Microsoft Azure",
      "Azure Virtual Desktop",
    ],
  },
  {
    category: "Modern Work",
    icon: { src: `${LOGO_BASE}/icon-modern-work.png`, width: 59, height: 48 },
    items: ["Copilot", "Modernize Endpoints", "Adoption & Change Management"],
  },
  {
    category: "Security",
    icon: { src: `${LOGO_BASE}/icon-security.png`, width: 59, height: 48 },
    items: ["Cloud Security", "Identity and Access Management", "Threat Protection", "Data Security"],
  },
];

// 출처: https://www.cnthoth.com 사업영역(GNB "솔루션 & 파트너") 메뉴 구성
// 원본 사이트에는 각 벤더별 개별 로고 이미지가 없어(기능 아이콘/스크린샷만 존재),
// TrustSection과 동일하게 텍스트 워드마크로 표기합니다.
const techPartnerGroups = [
  { category: "클라우드", items: ["Microsoft Azure", "Naver Cloud Platform", "Microsoft 365"] },
  { category: "데이터 & 분석", items: ["Microsoft Fabric", "Snowflake", "Power Platform", "Power BI"] },
  { category: "보안", items: ["Recorded Future", "Symantec", "Trend Micro", "Palo Alto Networks"] },
  { category: "협업 & 기타 솔루션", items: ["Adobe", "AvePoint", "BMC", "Anaconda"] },
];

// CNT-PG-240 · 회사소개 > 인증 & 파트너십
export default function PartnershipsPage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="PARTNERSHIPS"
        title="인증 & 파트너십"
        lead="글로벌 기술 파트너십과 공인 인증을 바탕으로 검증된 전문성을 제공합니다."
        backgroundImage="/assets/images/page-headers/about-hero.jpg"
      />
      <div className="static">
        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>OFFICIAL PARTNER</span>
            <h2 className={styles.sectionTitle}>공식 파트너 뱃지</h2>
          </div>
          <ul className={styles.badgeGrid}>
            {officialPartners.map((partner) => (
              <li key={partner.name} className={styles.badgeCard}>
                <img
                  className={styles.badgeLogo}
                  src={partner.logo.src}
                  width={partner.logo.width}
                  height={partner.logo.height}
                  alt={`${partner.name} 로고`}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>CERTIFICATION</span>
            <h2 className={styles.sectionTitle}>Microsoft Advanced Specializations</h2>
            <p className={styles.sectionDesc}>
              Azure · Modern Work · Security 3개 영역에서 총 10개 부문의 마이크로소프트 공인 전문 인증을 보유하고 있습니다.
            </p>
          </div>
          <ul className={styles.specGrid}>
            {specializations.map((spec) => (
              <li key={spec.category} className={styles.specCard}>
                <img
                  className={styles.specIcon}
                  src={spec.icon.src}
                  width={spec.icon.width}
                  height={spec.icon.height}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className={styles.specCategory}>{spec.category}</h3>
                <ul className={styles.specList}>
                  {spec.items.map((item) => (
                    <li key={item} className={styles.specItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>TECHNOLOGY PARTNERS</span>
            <h2 className={styles.sectionTitle}>기술 파트너십 & 솔루션</h2>
          </div>
          <div className={styles.techGroups}>
            {techPartnerGroups.map((group) => (
              <div key={group.category} className={styles.techGroup}>
                <h3 className={styles.techGroupTitle}>{group.category}</h3>
                <ul className={styles.techList}>
                  {group.items.map((item) => (
                    <li key={item} className={styles.techBadge}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">파트너 문의</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
