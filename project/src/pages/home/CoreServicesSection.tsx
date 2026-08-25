import { Link } from "react-router-dom";
import { Server, Wrench, Cloud, Puzzle } from "lucide-react";
import styles from "./CoreServicesSection.module.scss";

const services = [
  {
    Icon: Server,
    title: "IT 인프라 구축",
    description: "H/W & S/W 최적화 설계 및 구축",
    link: "/infra/construction",
  },
  {
    Icon: Wrench,
    title: "시스템 유지보수",
    description: "HA 고가용성, 성능분석 및 기술지원",
    link: "/infra/maintenance",
  },
  {
    Icon: Cloud,
    title: "IT 아웃소싱",
    description: "24x365 데이터센터 및 인프라 운영",
    link: "/outsourcing/infra",
  },
  {
    Icon: Puzzle,
    title: "솔루션 & 파트너",
    description: "NetApp, Oracle 등 글로벌 솔루션 공급",
    link: "/solutions",
  },
];

export default function CoreServicesSection() {
  return (
    <section id="core-services" className={styles.servicesSection}>
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className={styles.subtitle}>CORE BUSINESS</span>
          <h2 className={styles.title}>
            씨앤토트는 IT 인프라의 설계, 구축, 운영, 유지보수에 이르는
            <br />
            Total Service를 제공합니다.
          </h2>
        </div>
        <div className={styles.cardGrid}>
          {services.map(({ Icon, title, description, link }) => (
            <Link key={title} to={link} className={styles.card}>
              <span className={styles.cardIconWrap} aria-hidden="true">
                <Icon className={styles.cardIcon} width={56} height={56} strokeWidth={1.5} />
              </span>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDescription}>{description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
