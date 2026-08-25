import { useCountUp } from "@/hooks";
import styles from "./StatsSection.module.scss";

const stats = [
  { end: 20, suffix: "+", label: "데이터센터 운영 경험(년)" },
  { end: 500, suffix: "+", label: "누적 고객사" },
  { end: 24, suffix: "x365", label: "무중단 모니터링" },
];

function FloatingStat({ end, suffix, label }: (typeof stats)[number]) {
  const countRef = useCountUp<HTMLSpanElement>({ end });

  return (
    <div className={styles.floatingStat}>
      <strong className={styles.floatingValue}>
        <span ref={countRef}>0</span>
        {suffix}
      </strong>
      <span className={styles.floatingLabel}>{label}</span>
    </div>
  );
}

/**
 * Hero 하단에 겹쳐 보이는 플로팅 통계 카드 섹션.
 */
export default function StatsSection() {
  return (
    <section className={styles.statsSection}>
      <div className={styles.floatingCard}>
        {stats.map((stat) => (
          <FloatingStat key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  );
}
