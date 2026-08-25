import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./ConsultingPage.module.scss";

// 출처: https://www.cnthoth.com/docs/system/maintenance (섹션 #sc3 · 시스템 컨설팅)
const INTRO =
  "철저한 환경 분석을 통한 인프라 개선안을 제시하며, 객관적 근거 마련과 To-Be 아키텍처로의 진화를 지원합니다.";

const benefits = [
  {
    title: "IT의 전략적 방향성 회복",
    desc: "고객사의 경영 방향을 반영한 시스템 인프라 환경을 제안합니다.",
  },
  {
    title: "전산환경 효과적 증설 구축",
    desc: "철저한 환경 분석을 통해 서비스 증가량을 예측하여 최대한 효과적인 구성을 제시합니다.",
  },
  {
    title: "시스템 환경 제안",
    desc: "안정적 프로젝트 수행을 위한 단계적 분석 및 업무 체계를 정립합니다.",
  },
];

const diagnosisSteps = [
  {
    step: "01",
    title: "준비",
    groups: [
      { label: "진단 계획 수립", items: ["일정/범위 협의", "AS-IS DA · TA 검토"] },
      { label: "착수 및 환경설정", items: ["수행환경 설정", "착수 회의"] },
    ],
  },
  {
    step: "02",
    title: "현황파악",
    groups: [
      { label: "요구사항 파악", items: ["설문/인터뷰", "수행환경 설정"] },
      { label: "아키텍처 현황 파악", items: ["H/W, S/W, 기타 인프라 환경 분석"] },
    ],
  },
  {
    step: "03",
    title: "진단 수행 및 분석",
    groups: [
      { label: "진단환경 구성 및 모니터링", items: [] },
      { label: "진단결과분석", items: ["H/W, S/W, 기타 인프라"] },
      { label: "분석결과 검증", items: ["종속성검증", "영향도 분석"] },
    ],
  },
  {
    step: "04",
    title: "개선",
    groups: [
      { label: "개선방안 수립", items: ["TO-BE DA · TA", "개선항목 도출/분류"] },
      { label: "개선 및 결과확인", items: ["H/W, S/W, N/W", "결과확인"] },
    ],
  },
];

const CONSULTING_SUMMARY =
  "철저한 고객사현황 분석을 통해 최적 아키텍처를 제안하고, 실무를 겸비한 전문가를 투입합니다. 서비스 확장 시 시스템 리사이징과 ROI 극대화 방향을 제시하며, 향후 인프라 통합 컨설팅을 지향합니다.";

// CNT-PG-330 · IT 인프라 & 유지보수 > 시스템 컨설팅
export default function ConsultingPage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="SYSTEM CONSULTING"
        title="시스템 컨설팅"
        lead={INTRO}
        backgroundImage="/assets/images/page-headers/tech-hero.jpg"
      />
      <div className="static">
        <div className={styles.section}>
          <ul className={styles.benefitGrid}>
            {benefits.map((benefit, index) => (
              <li key={benefit.title} className={styles.benefitCard}>
                <span className={styles.benefitNumber}>{String(index + 1).padStart(2, "0")}</span>
                <h2 className={styles.benefitTitle}>{benefit.title}</h2>
                <p className={styles.benefitDesc}>{benefit.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>PROCESS</span>
            <h2 className={styles.sectionTitle}>4단계 진단 수행 체계</h2>
          </div>
          <ol className={styles.flowList}>
            {diagnosisSteps.map((step) => (
              <li key={step.step} className={styles.flowStep}>
                <span className={styles.flowNumber}>{step.step}</span>
                <h3 className={styles.flowTitle}>{step.title}</h3>
                <div className={styles.flowGroups}>
                  {step.groups.map((group) => (
                    <div key={group.label} className={styles.flowGroup}>
                      <p className={styles.flowGroupLabel}>{group.label}</p>
                      {group.items.length > 0 && (
                        <ul className={styles.flowItemList}>
                          {group.items.map((item) => (
                            <li key={item} className={styles.flowItem}>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.summaryBlock}>
          <p className={styles.summaryText}>{CONSULTING_SUMMARY}</p>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">컨설팅 신청</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
