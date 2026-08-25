import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./InfraServicePage.module.scss";

// 출처: https://www.cnthoth.com/docs/plus/infra (섹션 #sc1~#sc4)
const services = [
  {
    id: "datacenter",
    badge: "24 × 365",
    title: "데이터센터 운영 서비스",
    desc: "기존 조직운영시스템을 분석하여 개선안을 도출하고 24시간·365일의 안정적인 IT 서비스 제공을 목표로, 데이터 센터 H/W 점검 관리, 효과적인 서비스 모니터링, 1차적 장애전파, 주기적 배치 및 백업 명령을 수행합니다.",
    references: [
      "SK㈜ C&C 데이터센터 (판교·대덕·보라매) — 4조 2교대 또는 4조 3교대 운영",
      "SK하이닉스 데이터센터 (이천·청주)",
      "한국과학기술정보연구원(KISTI)",
      "SK증권",
      "SKT 콜센터 (구로)",
      "SK이노베이션 울산CLX 모니터링",
    ],
  },
  {
    id: "server",
    badge: "SERVER",
    title: "서버 운영 서비스",
    desc: "소규모 전산실 및 데이터센터에 설치된 서버 운영은 OS 설치, 변경관리, 장애조치, 주기적 백업/소산, DB서버 운영, Storage 운영으로 이루어집니다.",
    references: ["SK㈜ C&C 데이터센터 (판교·대덕·보라매)", "SK브로드밴드 (동작)"],
  },
  {
    id: "vdi",
    badge: "VDI",
    title: "VDI 운영 서비스",
    desc: "Virtual Desktop Infrastructure(데스크톱 가상화) 운영 서비스는 중앙에서 가상화로 동작하는 서버의 자원을 활용해 사용자별로 가상의 데스크탑과 데이터 저장공간을 제공하는 솔루션으로, 해킹의 위험으로부터 안전하며 데이터 유출을 원천 봉쇄합니다.",
    references: ["SK텔레콤", "SK이노베이션 — 사용자 VDI 구축 지원 및 운영"],
  },
  {
    id: "network",
    badge: "NETWORK",
    title: "네트워크 운영 서비스",
    desc: "네트워크 구축지원 및 운영 서비스는 L2, L3, L4 장비의 구축 지원과 24시간·365일 N/W 장비 모니터링 및 응급 장애 처리를 수행합니다. 네트워크 보안 운영 서비스는 DNS IP 할당, 방화벽 정책 운영 및 고객 Request 처리를 담당합니다.",
    references: ["SK㈜ 그룹사 네트워크 운영 — SK㈜C&C NOC(판교·대덕·보라매)에서 수도권 및 중/남부 장애 처리"],
  },
];

const serverSpecs = [
  { label: "OS별", value: "Unix (HPUX, AIX), Windows, Linux (Redhat, CentOS)" },
  { label: "기능별", value: "DB (Oracle, MS-SQL, MY-SQL), 대용량 Storage, M/W (WebLogic, Tomcat)" },
];

// CNT-PG-410 · IT 아웃소싱 > Infra 운영 서비스
export default function InfraServicePage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="IT OUTSOURCING"
        title="Infra 운영 서비스"
        lead="데이터센터, 서버, VDI, 네트워크까지 — 24시간·365일 안정적인 IT 인프라 상주 운영 서비스를 제공합니다."
        backgroundImage="/assets/images/page-headers/outsourcing-infra-hero.jpg"
      />
      <div className="static">
        <ul className={styles.serviceGrid}>
          {services.map((service) => (
            <li key={service.id} className={styles.serviceCard}>
              <span className={styles.serviceBadge}>{service.badge}</span>
              <h2 className={styles.serviceTitle}>{service.title}</h2>
              <p className={styles.serviceDesc}>{service.desc}</p>

              {service.id === "server" && (
                <dl className={styles.specList}>
                  {serverSpecs.map((spec) => (
                    <div key={spec.label} className={styles.specRow}>
                      <dt className={styles.specLabel}>{spec.label}</dt>
                      <dd className={styles.specValue}>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className={styles.referenceBlock}>
                <p className={styles.referenceLabel}>상주 운영 실적</p>
                <ul className={styles.referenceList}>
                  {service.references.map((ref) => (
                    <li key={ref} className={styles.referenceItem}>
                      {ref}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">아웃소싱 문의</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
