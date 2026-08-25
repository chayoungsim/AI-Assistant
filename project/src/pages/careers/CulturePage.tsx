import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./CulturePage.module.scss";

// 출처: https://www.cnthoth.com/board/lists/job (상단 안내문구 · 모집 직군)
const roles = ["인프라 관리자", "개발자", "시스템 엔지니어"];

// 출처: https://www.cnthoth.com/docs/system/ethics ("임직원" 행동방침) — 기업개요 페이지와 동일 출처
const cultureValues = [
  {
    title: "다양성과 평등한 기회",
    desc: "다양성을 인정하고 차별 없는 평등한 기회를 제공합니다.",
  },
  {
    title: "공정한 평가와 대우",
    desc: "능력과 성과에 대한 공정한 평가와 합리적인 대우를 원칙으로 합니다.",
  },
  {
    title: "유연한 기업문화",
    desc: "유연한 기업문화를 통해 국가·사회 발전에 기여하고자 합니다.",
  },
];

// CNT-PG-610 · 채용안내 > 인재상 & 조직문화
export default function CulturePage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="CAREERS"
        title="인재상 & 조직문화"
        lead="고객사의 IT Infra 환경에 대한 전문 인력으로서, 씨앤토트가 함께하고 싶은 사람과 지향하는 조직문화를 소개합니다."
        backgroundImage="/assets/images/page-headers/careers-hero.jpg"
      />
      <div className="static">
        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>TALENT</span>
            <h2 className={styles.sectionTitle}>우리가 찾는 사람</h2>
          </div>
          <ul className={styles.roleGrid}>
            {roles.map((role) => (
              <li key={role} className={styles.roleCard}>
                {role}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionHeading}>
            <span className={styles.subtitle}>CULTURE</span>
            <h2 className={styles.sectionTitle}>조직문화</h2>
          </div>
          <ul className={styles.cultureGrid}>
            {cultureValues.map((value) => (
              <li key={value.title} className={styles.cultureCard}>
                <h3 className={styles.cultureTitle}>{value.title}</h3>
                <p className={styles.cultureDesc}>{value.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.ctaWrapper}>
          <Link to="/careers/jobs">
            <Button variant="primary">채용 공고 보기</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
