import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./MaintenancePage.module.scss";

// 출처: https://www.cnthoth.com/docs/system/maintenance (섹션 #sc2 · 시스템 유지보수)
const services = [
  {
    title: "설치 서비스",
    desc: "IBM, HP, Oracle, Lenovo, NetApp 서버군 및 스토리지 모델에 대한 설치 서비스와 고객 요구사항을 반영한 하드웨어 및 소프트웨어 설치를 제공합니다.",
  },
  {
    title: "시스템 변경 서비스",
    desc: "이전 서비스, OS 버전 업그레이드 및 데이터 마이그레이션, 하드웨어 재구성/업그레이드를 지원합니다.",
  },
  {
    title: "HA 고가용 환경 구축",
    desc: "고가용 환경을 구축하고, 서버 중단 발생 시 자동이관을 통해 업무 중단을 최소화합니다.",
  },
  {
    title: "종합 유지보수",
    desc: "다양한 이기종 장비 관리를 위한 단일 접점을 제공하여 관리 복잡성을 제거하고 유지보수 총 비용을 절감합니다.",
  },
  {
    title: "성능 분석/조정 서비스",
    desc: "시스템 운영환경을 최적화하고 성능개선 방향을 제시하며, 잠재된 장애요소를 진단해 안정적 운영을 보장합니다.",
  },
];

const expertPrograms = [
  { name: "통합유지보수", features: ["단일 책임 · 창구", "일원화된 계약", "업무 수행 관리 강화", "One-stop service"] },
  { name: "성능분석/조정", features: ["IT 자원 100% 활용", "저비용 업그레이드", "시스템 최적화로 장애 예방"] },
  { name: "설치/변경", features: ["고객 기밀 보호", "최소 시간 이전", "TCO 절감"] },
  { name: "HA 고가용성", features: ["저비용 구축", "운영자 업무 자동화", "서비스 자동이관"] },
];

// CNT-PG-320 · IT 인프라 & 유지보수 > 시스템 유지보수
export default function MaintenancePage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="SYSTEM MAINTENANCE"
        title="시스템 유지보수"
        lead="설치/변경, HA 고가용성, 종합유지보수, 성능분석/조정까지 — 안정적인 IT 인프라 운영을 위한 전문가 프로그램을 제공합니다."
        backgroundImage="/assets/images/page-headers/tech-hero.jpg"
      />
      <div className="static">

        <div className={styles.section}>
          <ul className={styles.serviceGrid}>
            {services.map((service) => (
              <li key={service.title} className={styles.serviceCard}>
                <h2 className={styles.serviceTitle}>{service.title}</h2>
                <p className={styles.serviceDesc}>{service.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>EXPERT PROGRAM</span>
            <h2 className={styles.sectionTitle}>전문가 프로그램 비교</h2>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col">주요 특징</th>
                </tr>
              </thead>
              <tbody>
                {expertPrograms.map((program) => (
                  <tr key={program.name}>
                    <th scope="row">{program.name}</th>
                    <td>
                      <ul className={styles.featureList}>
                        {program.features.map((feature) => (
                          <li key={feature} className={styles.featureBadge}>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">유지보수 상담</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
