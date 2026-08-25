import styles from "./TrustSection.module.scss";

interface ClientLogo {
    client: string;
    logo: { src: string; width: number; height: number };
}

const LOGO_BASE = "/assets/logos/references";

// ReferencesPage(src/pages/about/ReferencesPage.tsx)와 동일한 실제 로고 에셋을 재사용합니다.
const clients: ClientLogo[] = [
    { client: "위메이드", logo: { src: `${LOGO_BASE}/wemade.jpg`, width: 385, height: 121 } },
    { client: "삼표", logo: { src: `${LOGO_BASE}/sampyo.jpg`, width: 385, height: 126 } },
    { client: "흥국자산운용", logo: { src: `${LOGO_BASE}/heungkuk-am.jpg`, width: 385, height: 91 } },
    { client: "앰코테크놀로지", logo: { src: `${LOGO_BASE}/amkor.png`, width: 385, height: 144 } },
    { client: "케이뱅크", logo: { src: `${LOGO_BASE}/kbank.jpg`, width: 385, height: 145 } },
    { client: "크레버스", logo: { src: `${LOGO_BASE}/creverse.jpg`, width: 385, height: 89 } },
    { client: "식음료회사 A사", logo: { src: `${LOGO_BASE}/food-company-a.png`, width: 385, height: 202 } },
    { client: "이수그룹", logo: { src: `${LOGO_BASE}/isu-group.jpg`, width: 385, height: 140 } },
    { client: "씨젠", logo: { src: `${LOGO_BASE}/seegene.jpg`, width: 385, height: 123 } },
    { client: "SK텔레콤", logo: { src: `${LOGO_BASE}/skt-access-control.png`, width: 385, height: 152 } },
    { client: "삼성물산", logo: { src: `${LOGO_BASE}/samsung-cnt.jpg`, width: 385, height: 191 } },
    { client: "SK렌터카", logo: { src: `${LOGO_BASE}/sk-rentcar.png`, width: 385, height: 182 } },
    { client: "SK텔레콤 (Tview 2.0)", logo: { src: `${LOGO_BASE}/skt-tview.png`, width: 385, height: 152 } },
    { client: "티맵모빌리티", logo: { src: `${LOGO_BASE}/tmap.png`, width: 385, height: 34 } },
    { client: "SK네트웍스", logo: { src: `${LOGO_BASE}/sk-networks.png`, width: 385, height: 154 } },
    { client: "티몬", logo: { src: `${LOGO_BASE}/tmon.jpg`, width: 385, height: 131 } },
    { client: "SK건설", logo: { src: `${LOGO_BASE}/sk-construction.jpg`, width: 351, height: 240 } },
    { client: "SK텔레콤 (모바일 보안)", logo: { src: `${LOGO_BASE}/skt-mobile-security.png`, width: 385, height: 152 } },
    { client: "한온시스템", logo: { src: `${LOGO_BASE}/hanon-systems.jpg`, width: 385, height: 91 } },
    { client: "아반스트레이트코리아", logo: { src: `${LOGO_BASE}/avanstrate.jpg`, width: 385, height: 112 } },
];

// CNT-PG-100 · 메인 고객사 & 레퍼런스
export default function TrustSection() {
    return (
        <section className={styles.trustSection}>
            <div className={styles.inner}>
                <div className={styles.sectionHeader}>
                    <span className={styles.subtitle}>COMPANY TRUST &amp; REFERENCE</span>
                    <h2 className={styles.title}>Client and Partners</h2>
                    <p className={styles.description}>
                        20여 곳의 대기업 및 공공기관과 함께, 신뢰할 수 있는 기술 파트너십으로 증명합니다.
                    </p>
                </div>

                <ul className={styles.clientGrid}>
                    {clients.map(({ client, logo }) => (
                        <li key={logo.src} className={styles.clientLogo}>
                            <img
                                className={styles.clientLogoImg}
                                src={logo.src}
                                width={logo.width}
                                height={logo.height}
                                alt={`${client} 로고`}
                                loading="lazy"
                                decoding="async"
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
