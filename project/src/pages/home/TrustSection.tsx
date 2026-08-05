import styles from "./TrustSection.module.scss";

const clients = ["SK C&C", "SK하이닉스", "SKT", "SK이노베이션", "KISTI", "SK증권"];

const certifications = ["Microsoft Gold Partner", "NetApp Partner"];

// CNT-PG-100 · 메인 고객사 & 레퍼런스
// 실제 로고 이미지 에셋이 준비되기 전까지 텍스트 워드마크로 대체합니다.
export default function TrustSection() {
    return (
        <section className={styles.trustSection}>
            <div className={styles.inner}>
                <div className={styles.sectionHeader}>
                    <span className={styles.subtitle}>COMPANY TRUST &amp; REFERENCE</span>
                    <h2 className={styles.title}>
                        국내 최대 규모의 프로젝트 레퍼런스와
                        <br />
                        신뢰할 수 있는 기술 파트너십으로 증명합니다.
                    </h2>
                </div>

                <ul className={styles.clientGrid}>
                    {clients.map((client) => (
                        <li key={client} className={styles.clientLogo}>
                            {client}
                        </li>
                    ))}
                </ul>

                <ul className={styles.certList}>
                    {certifications.map((cert) => (
                        <li key={cert} className={styles.certBadge}>
                            {cert}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
