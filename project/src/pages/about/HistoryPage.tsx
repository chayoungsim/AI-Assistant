import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./HistoryPage.module.scss";

interface HistoryItem {
  text: string;
  sub?: string[];
}

interface HistoryGroup {
  year: string;
  items: HistoryItem[];
}

// 출처: docs/reference-company-history.md (https://www.cnthoth.com/docs/sub05/about)
const historyData: HistoryGroup[] = [
  {
    year: "2005",
    items: [
      { text: "아이더블유티㈜ 설립 (2005년 6월)" },
      { text: "Oracle H/W사업, Outsourcing 사업 시작" },
    ],
  },
  {
    year: "2009",
    items: [
      { text: "씨앤토트㈜ 사명 변경 (2009년 1월) - SW사업 시작, Microsoft 기업라이선스 파트너" },
      { text: "씨앤토트시스템㈜ 설립 (2009년 10월) - H/W 사업 분리" },
    ],
  },
  {
    year: "2011",
    items: [
      { text: "씨앤토트플러스㈜ 설립 (2011년 3월)" },
      { text: "Outsourcing 사업 분리/확대" },
    ],
  },
  {
    year: "2015",
    items: [
      { text: "Cloud 사업 본격화" },
      { text: "Microsoft Cloud Solution Provider 지정" },
      { text: "Microsoft Surface Partner 지정" },
      { text: "전사 매출 1,000억원 달성" },
    ],
  },
  {
    year: "2019",
    items: [
      { text: "CloudON Service 런칭 (Azure Managed Service)" },
      { text: "SecureON Service 런칭 (M365 Managed Service)" },
      { text: "Microsoft Cloud Solution Partner, License Solution Partner 지정" },
      { text: "Surface ADR (Authorized Device Reseller)" },
    ],
  },
  {
    year: "2021",
    items: [
      { text: "SecureON Dashboard 런칭 (모니터링 서비스)" },
      { text: "MS ASP 취득 2건 (Adoption & Change Management, Windows Server & SQL Migration to Azure)" },
      { text: "Adobe Business Partner, TrendMicro Business Partner 지정" },
      { text: "Microsoft 365 FastTrack Partner" },
    ],
  },
  {
    year: "2022",
    items: [
      {
        text: "MS ASP 취득 4건",
        sub: [
          "Azure Virtual Desktop",
          "Information Protection & Governance",
          "Threat Protection",
          "Identity and Access Management",
        ],
      },
      { text: "Proofpoint Business Partner 지정" },
      { text: "MS Cyber Security Assessment Tool Partner" },
    ],
  },
  {
    year: "2023",
    items: [
      { text: "Microsoft 365 협업 솔루션 Easy Apps 개발 및 출시" },
      { text: "Microsoft Solutions Partner 인증 갱신 (4개 부문)" },
      { text: "Azure Data & AI 비즈니스 확대" },
      { text: "Adobe Substance Elite Partner (3D Solution)" },
    ],
  },
  {
    year: "2024",
    items: [
      { text: '인공지능 지능형 데이터 검색 서비스 "Easy AI" 개발 및 출시' },
      { text: '"Microsoft Partner of the Year" 올해의 파트너상 수상' },
      {
        text: "Microsoft Security 부문 4개 분야 ASP 취득 및 유지",
        sub: ["Cloud Security", "Threat Protection", "Identity & Access Management", "IP&G"],
      },
    ],
  },
  {
    year: "2025",
    items: [
      {
        text: '클라우드 문서 보호 기반 솔루션 "Easy Connector" 개발 및 출시',
        sub: ["MIP Connector", "File Connector", "MIP Agent", "MIP Labeler", "문서반출시스템"],
      },
      { text: "Data & AI(Azure) 부문 ASP 취득 (Analytics on Microsoft Azure Advanced Specialization)" },
    ],
  },
];

// CNT-PG-220 · 회사소개 > 회사연혁
export default function HistoryPage() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const index = Number((entry.target as HTMLElement).dataset.index);
          setVisibleItems((prev) => {
            if (prev.has(index)) return prev;
            return new Set(prev).add(index);
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="contents">
      <PageHeader
        subtitle="HISTORY"
        title="회사연혁"
        lead="2005년 설립 이래 IT 인프라와 클라우드 전문 기업으로 꾸준히 성장해 온 씨앤토트의 발자취입니다."
        backgroundImage="/assets/images/page-headers/about-hero.jpg"
      />
      <div className="static">
        <div className={styles.downloadWrapper}>
          {/* TODO: 실제 회사소개서 PDF 자산 업로드 필요 (public/assets/docs/company-profile.pdf) */}
          <a className={styles.downloadLink} href="/assets/docs/company-profile.pdf" download>
            회사소개서 다운로드
          </a>
        </div>

        <ol className={styles.timeline}>
          {historyData.map((group, index) => (
            <li
              key={group.year}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              data-index={index}
              className={`${styles.timelineItem} ${visibleItems.has(index) ? "is-visible" : ""}`}
            >
              <span className={styles.timelineDot} aria-hidden="true" />
              <div className={styles.timelineYear}>{group.year}</div>
              <ul className={styles.timelineList}>
                {group.items.map((item) => (
                  <li key={item.text} className={styles.timelineListItem}>
                    {item.text}
                    {item.sub && (
                      <div className={styles.timelineSubList}>
                        {item.sub.map((sub) => (
                          <span key={sub} className={styles.timelineSubItem}>
                            {sub}
                          </span>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
