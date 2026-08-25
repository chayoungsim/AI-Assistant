import styles from "./MissionSection.module.scss";

/**
 * Hero와 핵심 서비스 사이에서 브랜드 미션을 짧게 선언하는 섹션.
 */
export default function MissionSection() {
  return (
    <section className={styles.missionSection}>
      <div className={styles.inner}>
        <div className={styles.textBlock}>
          <h2 className={styles.headline}>
            <em className={styles.accent}>정밀함</em>이 신뢰를 만듭니다
          </h2>
          <p className={styles.description}>
            씨앤토트는 설계부터 구축, 운영, 유지보수까지 IT 인프라의 전 과정을 하나의 팀으로
            책임집니다. 검증된 프로세스와 축적된 기술력으로 고객의 비즈니스가 멈추지 않도록
            지탱합니다.
          </p>
        </div>
        <div className={styles.abstractPanel} aria-hidden="true">
          <span className={styles.panelShape} />
        </div>
      </div>
    </section>
  );
}
