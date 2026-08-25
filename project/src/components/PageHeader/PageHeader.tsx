import type { ReactNode } from "react";
import styles from "./PageHeader.module.scss";

interface PageHeaderProps {
  /** 상단 영문 eyebrow 텍스트 (예: "ABOUT C&THOTH") */
  subtitle: ReactNode;
  /** 페이지 제목 (h1) */
  title: ReactNode;
  /** 제목 아래 설명 문구 */
  lead?: ReactNode;
  /** lead 아래에 추가로 넣을 콘텐츠 (뱃지 리스트 등) */
  children?: ReactNode;
  /** 히어로 배경 이미지 경로 (public/ 기준 절대경로). 미지정 시 단색 배경으로 표시 */
  backgroundImage?: string;
}

/**
 * 서브페이지 상단 공통 헤더.
 * `<div className="static">` 바깥(위)에 위치시켜 페이지 폭과 무관하게 사용합니다.
 *
 * @example
 * <PageHeader subtitle="LOCATION" title="오시는 길" lead="본사 위치 안내입니다." backgroundImage="/assets/images/page-headers/about-hero.jpg" />
 * <div className="static">...</div>
 */
export function PageHeader({ subtitle, title, lead, children, backgroundImage }: PageHeaderProps) {
  return (
    <section
      className={styles.pageHeader}
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
    >
      <div className={styles.content}>
        <span className={styles.subtitle}>{subtitle}</span>
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={styles.lead}>{lead}</p>}
        {children}
      </div>
    </section>
  );
}
