import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./LocationPage.module.scss";

const ADDRESS = "서울특별시 서초구 방배천로 91 구산타워 5층";
const POSTAL_CODE = "06675";
const PHONE = "02-6900-7022";
const FAX = "02-6900-7099";
const EMAIL = "cnthoth@cnthoth.com";
const SUBWAY_STATION = "총신대입구역(이수역)";

const fullAddress = `(${POSTAL_CODE}) ${ADDRESS}`;
const kakaoMapUrl = `https://map.kakao.com/link/search/${encodeURIComponent(ADDRESS)}`;
const naverMapUrl = `https://map.naver.com/p/search/${encodeURIComponent(ADDRESS)}`;

// CNT-PG-250 · 회사소개 > 오시는 길
export default function LocationPage() {
  return (
    <section className="contents">
      <PageHeader
        subtitle="LOCATION"
        title="오시는 길"
        lead="씨앤토트 본사를 방문하실 고객님을 위한 위치 안내입니다."
        backgroundImage="/assets/images/page-headers/about-hero.jpg"
      />
      <div className="static">
        <div className={styles.content}>
          {/* TODO: Kakao/Naver 지도 API Key 발급 후 실제 지도(iframe/SDK)로 교체 */}
          <div className={`${styles.mapContainer} ui-mapContainer`}>
            <div className={styles.mapPlaceholder}>
              <p className={styles.mapPlaceholderTitle}>지도 영역</p>
              <p className={styles.mapPlaceholderDesc}>
                Kakao Map / Naver Map API 연동 예정
              </p>
            </div>
          </div>

          <aside className={styles.infoPanel}>
            <dl className={styles.infoList}>
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>주소</dt>
                <dd className={styles.infoValue}>{fullAddress}</dd>
              </div>
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>전화</dt>
                <dd className={styles.infoValue}>
                  <a href={`tel:${PHONE.replace(/-/g, "")}`}>{PHONE}</a>
                </dd>
              </div>
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>팩스</dt>
                <dd className={styles.infoValue}>{FAX}</dd>
              </div>
              <div className={styles.infoRow}>
                <dt className={styles.infoLabel}>이메일</dt>
                <dd className={styles.infoValue}>
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </dd>
              </div>
            </dl>

            <div className={styles.transit}>
              <h2 className={styles.transitTitle}>대중교통 안내</h2>
              <ul className={styles.transitList}>
                <li className={styles.transitItem}>
                  <span className={styles.transitBadge}>지하철</span>
                  {SUBWAY_STATION} 하차
                </li>
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <a
                className={styles.mapLink}
                href={kakaoMapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                카카오맵에서 길찾기
              </a>
              <a
                className={`${styles.mapLink} ${styles.mapLinkSecondary}`}
                href={naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                네이버지도에서 길찾기
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
