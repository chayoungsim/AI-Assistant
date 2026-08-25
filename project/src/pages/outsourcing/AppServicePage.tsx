import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./AppServicePage.module.scss";

const ICON_BASE = "/assets/icons/outsourcing";

// 출처: https://www.cnthoth.com/docs/plus/app
const areas = [
  {
    id: "enterprise",
    icon: { src: `${ICON_BASE}/enterprise-system.png`, width: 85, height: 80 },
    title: "기업 시스템 개발/운영 서비스",
    desc: "유통, 제조, 금융 등 기업에서 내부 사용자 및 고객을 효과적으로 관리, 운영하기 위한 시스템을 개발 및 운영하고 있습니다.",
    clients: ["SK", "SKC", "SKT-DBM"],
  },
  {
    id: "mall",
    icon: { src: `${ICON_BASE}/shopping-mall.png`, width: 84, height: 59 },
    title: "쇼핑몰 개발/운영 서비스",
    desc: "SK매직㈜ 쇼핑몰의 주문, 결제, 배송, 재고관리 등을 개발/운영 서비스를 하고 있습니다.",
    clients: ["SK매직㈜"],
  },
  {
    id: "insurance",
    icon: { src: `${ICON_BASE}/insurance.png`, width: 77, height: 73 },
    title: "보험분야 개발/운영 서비스",
    desc: "AXA손해보험, 더케이손해보험 등의 내부 관리 모듈 및 고객관리 관련 보험상품판매, 계약관리, 결재업무 등을 개발/운영 서비스를 하고 있습니다.",
    clients: ["AXA손해보험", "더케이손해보험"],
  },
];

const systems = [
  {
    name: "MIS",
    icon: { src: `${ICON_BASE}/system-mis.png`, width: 58, height: 57 },
    desc: "고객사 재무, 회계, 인사, 그룹웨어 등 내부 업무 시스템 개발/운영",
  },
  {
    name: "MES",
    icon: { src: `${ICON_BASE}/system-mes.png`, width: 61, height: 49 },
    desc: "SK 저유소 출하시스템 개발/운영, SKC 생산관리 시스템 개발/운영 등",
  },
  {
    name: "ERP",
    icon: { src: `${ICON_BASE}/system-erp.png`, width: 58, height: 51 },
    desc: "SK 생산관리 ERP 시스템 운영 등",
  },
  {
    name: "CRM",
    icon: { src: `${ICON_BASE}/system-crm.png`, width: 56, height: 47 },
    desc: "고객사 마케팅 시스템 개발/운영",
  },
  {
    name: "DW",
    icon: { src: `${ICON_BASE}/system-dw.png`, width: 45, height: 52 },
    desc: "SKT-DBM 핸드폰 사용 기본 Data 추출 및 통신 과금 기준 Data 정제 등",
  },
];

// CNT-PG-420 · IT 아웃소싱 > APP 개발/운영 서비스
export default function AppServicePage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="APP DEVELOPMENT"
        title="APP 개발/운영 서비스"
        lead="기업 시스템, 쇼핑몰, 보험분야까지 — 업종별 전문성을 갖춘 개발/운영 서비스를 제공합니다."
        backgroundImage="/assets/images/page-headers/outsourcing-app-hero.jpg"
      />
      <div className="static">
        <ul className={styles.areaGrid}>
          {areas.map((area) => (
            <li key={area.id} className={styles.areaCard}>
              <img
                className={styles.areaIcon}
                src={area.icon.src}
                width={area.icon.width}
                height={area.icon.height}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
              />
              <h2 className={styles.areaTitle}>{area.title}</h2>
              <p className={styles.areaDesc}>{area.desc}</p>
              <ul className={styles.clientList}>
                {area.clients.map((client) => (
                  <li key={client} className={styles.clientBadge}>
                    {client}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>PORTFOLIO</span>
            <h2 className={styles.sectionTitle}>현 운영 주요 시스템</h2>
          </div>
          <ul className={styles.systemRow}>
            {systems.map((system) => (
              <li key={system.name} className={styles.systemItem}>
                <img
                  className={styles.systemIcon}
                  src={system.icon.src}
                  width={system.icon.width}
                  height={system.icon.height}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className={styles.systemName}>{system.name}</h3>
                <p className={styles.systemDesc}>{system.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">개발 문의</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
