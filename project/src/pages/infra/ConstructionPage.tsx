import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./ConstructionPage.module.scss";

// 출처: https://www.cnthoth.com/docs/system/maintenance (섹션 #sc1 · 시스템 구축)
const INTRO =
  "대내외 많은 Best Practice를 토대로 축적된 노하우를 가지고 최적의 시나리오와 최고의 인적자원을 투입하여 시스템 구축/관리 및 유지보수, 소프트웨어와 하드웨어 장비의 판매/설치, 컨설팅에 이르기까지 고객의 비즈니스 가치를 극대화하기 위한 종합 시스템 서비스를 제공합니다.";

const managementAreas = [
  { title: "시스템 구축", items: ["고객사 시스템 현황 분석", "최적의 구축 방안 제공, 수행", "구축 결과 검토 및 보고"] },
  { title: "성능 관리", items: ["지속적인 성능 모니터링", "성능 개선 방안 심의/수행"] },
  { title: "구성 관리", items: ["구성 관리 계획 수립", "시스템 현황 관리", "시스템 식별, 변경상태 기록"] },
  { title: "장애 관리", items: ["시스템 이벤트 모니터링", "신속한 장애조치", "안정적인 예비부품 공급 체계"] },
];

const buildTargets = [
  {
    type: "H/W",
    target: "서버 / 스토리지",
    activities: ["시스템 현황 분석", "최적의 구축 방안 제공, 수행", "성능분석 및 개선방안 제공/이행", "이벤트 모니터링", "신속한 장애처리 및 예비부품 확보"],
    support: ["신규도입 장비설치 기술지원", "재설치, 재배치, 재구성 수행기술지원", "이전 및 마이그레이션 기술지원", "운영환경 개선 방안 제시"],
  },
  {
    type: "S/W",
    target: "Application (DB 환경)",
    activities: ["최적의 DB환경 구축방안 제공/이행", "성능분석 및 개선방안 제공/이행", "완벽한 장애처리"],
    support: ["DB 튜닝 및 최적화 기술지원", "DB 모델링", "마이그레이션"],
  },
];

const processSteps = [
  { step: "01", title: "현황조사", items: ["현황 조사 방안 협의", "환경분석"] },
  { step: "02", title: "이행준비", items: ["기술협의", "수행계획수립", "구축일정확정"] },
  {
    step: "03",
    title: "이행 및 최적화",
    items: ["환경준비", "시스템구축", "마이그레이션", "구축검증", "인프라 최적화", "최종검증", "서비스 오픈"],
  },
];

// CNT-PG-310 · IT 인프라 & 유지보수 > 시스템 구축
export default function ConstructionPage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="SYSTEM CONSTRUCTION"
        title="시스템 구축"
        lead={INTRO}
        backgroundImage="/assets/images/page-headers/tech-hero.jpg"
      />
      <div className="static">
        <div className={styles.section}>
          <ul className={styles.areaGrid}>
            {managementAreas.map((area) => (
              <li key={area.title} className={styles.areaCard}>
                <h2 className={styles.areaTitle}>{area.title}</h2>
                <ul className={styles.areaList}>
                  {area.items.map((item) => (
                    <li key={item} className={styles.areaItem}>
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
            <span className={styles.subtitle}>H/W &amp; S/W</span>
            <h2 className={styles.sectionTitle}>구축 · 관리 대상</h2>
          </div>
          <div className={styles.tableWrapper}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th scope="col">구분</th>
                  <th scope="col">대상</th>
                  <th scope="col">주요 활동</th>
                  <th scope="col">기술지원 항목</th>
                </tr>
              </thead>
              <tbody>
                {buildTargets.map((row) => (
                  <tr key={row.type}>
                    <th scope="row">{row.type}</th>
                    <td>{row.target}</td>
                    <td>
                      <ul className={styles.cellList}>
                        {row.activities.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </td>
                    <td>
                      <ul className={styles.cellList}>
                        {row.support.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>PROCESS</span>
            <h2 className={styles.sectionTitle}>시스템 구축 프로세스</h2>
            <p className={styles.sectionDesc}>현황조사 → 이행준비 → 이행 및 최적화 3단계로 진행됩니다.</p>
          </div>
          <ol className={styles.processList}>
            {processSteps.map((step) => (
              <li key={step.step} className={styles.processStep}>
                <span className={styles.processNumber}>{step.step}</span>
                <h3 className={styles.processTitle}>{step.title}</h3>
                <ul className={styles.processItemList}>
                  {step.items.map((item) => (
                    <li key={item} className={styles.processItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">구축 견적 신청</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
