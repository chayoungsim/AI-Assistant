import type { ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { FaYoutube, FaLinkedin } from "react-icons/fa6";
import styles from "./Footer.module.scss";
import { NAVIGATION } from "@/constants/navigation";

// TODO: 실제 대표자명 / 사업자등록번호 확정 후 교체
const COMPANY_NAME = "주식회사 씨앤토트";
const CEO_NAME = "홍길동";
const BUSINESS_REG_NO = "123-45-67890";
const ADDRESS = "(06675) 서울특별시 서초구 방배천로 91 구산타워 5층";
const PHONE = "02-6900-7022";
const FAX = "02-6900-7099";
const EMAIL = "cnthoth@cnthoth.com";

// docs/01-requirements.md 16장 · 서피스 기업쇼핑몰 외부 링크(패밀리 사이트) 제공 범위 기준
const FAMILY_SITES = [
  { label: "패밀리 사이트", url: "" },
  { label: "서피스 기업쇼핑몰", url: "https://www.surfacepro.co.kr" },
];

// 견적 및 문의는 헤더 우측 CTA/QuickButton으로 충분히 노출되어 사이트맵 컬럼에서는 제외합니다.
const CONTACT_PATH = "/contact/inquiry";
const SITE_MAP_ITEMS = NAVIGATION.filter((item) => item.path !== CONTACT_PATH);

// Lucide는 브랜드 로고 아이콘을 제공하지 않아 유튜브/링크드인만 react-icons(Font Awesome 6)로 표기합니다.
const SNS_LINKS = [
  { Icon: FaYoutube, label: "유튜브" },
  { Icon: FaLinkedin, label: "링크드인" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const handleFamilySiteChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const url = event.target.value;
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
    event.target.value = "";
  };

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} static`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              CN T HOTH
            </Link>
            <ul className={styles.snsList}>
              {SNS_LINKS.map(({ Icon, label }) => (
                <li key={label}>
                  <a href="#" aria-label={label}>
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className={styles.siteMap} aria-label="푸터 사이트맵">
            {SITE_MAP_ITEMS.map((item) => (
              <div key={item.path} className={styles.siteMapColumn}>
                <Link to={item.path} className={styles.siteMapTitle}>
                  {item.label}
                </Link>
                {item.children && (
                  <ul>
                    {item.children.map((sub) => (
                      <li key={sub.path}>
                        <Link to={sub.path}>{sub.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <div className={styles.companyInfo}>
            <p>
              <strong>{COMPANY_NAME}</strong>
              <span>대표이사 {CEO_NAME}</span>
              <span>사업자등록번호 {BUSINESS_REG_NO}</span>
            </p>
            <p>
              <span>{ADDRESS}</span>
              <span>
                전화 <a href={`tel:${PHONE.replace(/-/g, "")}`}>{PHONE}</a>
              </span>
              <span>팩스 {FAX}</span>
              <span>
                이메일 <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </span>
            </p>
          </div>

          <div className={styles.utility}>
            <ul className={styles.legalLinks}>
              <li>
                <Link to="/terms">서비스 이용약관</Link>
              </li>
              <li>
                <Link to="/privacy" className={styles.emphasis}>
                  개인정보 처리방침
                </Link>
              </li>
            </ul>

            <label className={styles.familySite}>
              <span className="sr-only">패밀리 사이트 바로가기</span>
              <select defaultValue="" onChange={handleFamilySiteChange}>
                {FAMILY_SITES.map((site) => (
                  <option key={site.label} value={site.url} disabled={!site.url}>
                    {site.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className={styles.copyright}>&copy; {year} CN T HOTH. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
