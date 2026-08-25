import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./MonitoringPage.module.scss";

// 출처: https://www.cnthoth.com/docs/system/monitoring1 (OnTune), monitoring2 (OnTune VM)
const onTuneStrengths = [
  { title: "정확한 현황 파악", desc: "초단위 성능 수집·저장·분석·시각화를 통해 현재 발생되고 있는 시스템의 상황을 가장 정확하게 전달합니다." },
  { title: "원인 추적", desc: "과거 이력 조회를 통해 시스템 이상 현상의 원인을 신속하게 파악할 수 있습니다." },
  { title: "검증된 제품", desc: "국내/외 100여 개 고객의 사용을 통해 검증된 제품입니다." },
];

const onTuneTiers = [
  { name: "Agent", desc: "데이터 수집 담당" },
  { name: "Manager", desc: "성능 및 이벤트 감지, 데이터 수집/저장" },
  { name: "Viewer", desc: "사용자가 데이터 조회 및 그래프·차트 확인" },
];

const onTuneRoadmap = ["On-Premise 환경 모니터링", "가상화 환경 모니터링", "Cloud 환경 모니터링", "빅데이터 기반 미래 성능 예측"];

const onTuneVmStrengths = [
  "가상화 벤더 전용 솔루션보다 쉽고 편리한 통합 환경",
  "실시간 성능 정보와 자원 할당 현황 기준의 즉각적이고 효율적인 자원 분배",
  "전체 가상화 환경에서의 VM 현황 관리 및 추적성 강화 (필터, 검색 기능)",
];

const onTuneVmFeatures = [
  "기존 onTune의 쉽고 간결한 UX/UI 활용",
  "VMware, Xen 등 대상별 특화 개발 API",
  "가상화 솔루션별 특화된 Resource 모니터링 (Cluster, Resource Pool, Shared, Reserved 등)",
  "CPU Clock(MHz), Balloon Memory 등 모니터링 단위 표기",
  "Hypervisor 자원과 Guest O/S의 실제 자원 사용량 통합 화면 제공",
];

// CNT-PG-510 · 솔루션 & 파트너 > 모니터링 솔루션
export default function MonitoringPage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="MONITORING SOLUTION"
        title="모니터링 솔루션"
        lead="팀스톤에서 독자 개발한 실시간 시스템 감시 및 데이터 분석 기술을 기반으로 한 전문 시스템 성능 및 관제 솔루션, OnTune과 OnTune VM을 소개합니다."
        backgroundImage="/assets/images/page-headers/tech-hero.jpg"
      />
      <div className="static">
        {/* OnTune */}
        <div className={styles.section}>
          <div className={styles.productHeading}>
            <span className={styles.productBadge}>PRODUCT</span>
            <h2 className={styles.productTitle}>OnTune</h2>
          </div>

          <ul className={styles.featureGrid}>
            {onTuneStrengths.map((item) => (
              <li key={item.title} className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{item.title}</h3>
                <p className={styles.featureDesc}>{item.desc}</p>
              </li>
            ))}
          </ul>

          <div className={styles.specBlock}>
            <p className={styles.specLabel}>3-Tier 아키텍처</p>
            <ol className={styles.tierList}>
              {onTuneTiers.map((tier) => (
                <li key={tier.name} className={styles.tierItem}>
                  <span className={styles.tierName}>{tier.name}</span>
                  <span className={styles.tierDesc}>{tier.desc}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.roadmapBlock}>
            <p className={styles.specLabel}>로드맵</p>
            <ul className={styles.roadmapList}>
              {onTuneRoadmap.map((item) => (
                <li key={item} className={styles.roadmapItem}>
                  {item}
                </li>
              ))}
            </ul>
            <p className={styles.roadmapNote}>OnTune의 풍부한 데이터에 ML 기법을 적용하여 제품을 고도화하고 있습니다.</p>
          </div>
        </div>

        {/* OnTune VM */}
        <div className={styles.section}>
          <div className={styles.productHeading}>
            <span className={styles.productBadge}>PRODUCT</span>
            <h2 className={styles.productTitle}>OnTune VM</h2>
            <p className={styles.productDesc}>
              VMware, Xen 등의 Virtual Machine 운영 현황과 Hypervisor 운영 현황, 자원 소모량, 시스템 이벤트에 대해 통합 모니터링을 제공하는 가상화 시스템 성능 분석 및 감시 솔루션입니다.
            </p>
          </div>

          <ul className={styles.featureGrid}>
            {onTuneVmStrengths.map((item) => (
              <li key={item} className={styles.featureCardSimple}>
                {item}
              </li>
            ))}
          </ul>

          <div className={styles.specBlock}>
            <p className={styles.specLabel}>제공 방식</p>
            <ul className={styles.roadmapList}>
              {onTuneVmFeatures.map((item) => (
                <li key={item} className={styles.roadmapItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">솔루션 데모 신청</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
