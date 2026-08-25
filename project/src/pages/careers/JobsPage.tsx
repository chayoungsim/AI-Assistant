import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./JobsPage.module.scss";

interface JobPosting {
  id: number;
  title: string;
  location: string;
  postedAt: string;
  duty: string[];
  qualification: string;
  condition: string[];
  submit: string;
}

// 출처: https://www.cnthoth.com/board/lists/job, https://www.cnthoth.com/board/view/job/39~42
const jobs: JobPosting[] = [
  {
    id: 42,
    title: "데이터 센터 시스템 운영원 모집 [교대근무]",
    location: "대전 유성구",
    postedAt: "2020-06-26",
    duty: [
      "시스템 점검 및 H/W 육안 점검",
      "OS 백업 확인 및 백업 테이프 원격지 소산",
      "서버 재부팅 및 프로세스 기동/정지",
      "SK Telecom Batch 수행",
      "문서 작업 (엑셀, 워드, 파워포인트)",
    ],
    qualification: "신입 또는 관련 경력 1~3년",
    condition: ["365일 24시간 4조 3교대 (세부 일정은 면접 시 안내)", "씨앤토트플러스 소속 정규직", "경력자는 연봉 면접 협의"],
    submit: "이력서 및 경력기술서 (첨부 양식 사용)",
  },
  {
    id: 41,
    title: "네트워크 엔지니어 모집 [교대근무]",
    location: "판교",
    postedAt: "2020-06-26",
    duty: [
      "네트워크 장비 및 서비스 운영",
      "장애 발생 시 트러블슈팅",
      "네트워크 장비 자산 관리 (육안 점검 등)",
      "24/365 서비스 지원으로 주야간 교대 근무",
    ],
    qualification: "유관 경력 1~5년 또는 신입 (IT관련 학과 전공자 또는 IT 교육기관 수료자)",
    condition: ["정규직 (씨앤토트플러스 소속)", "연봉은 면접 시 협의", "투입 일정: ASAP"],
    submit: "이력서 및 경력기술서 (씨앤토트플러스_입사지원서_일반양식.docx)",
  },
  {
    id: 40,
    title: "방화벽 운영 엔지니어 경력자 모집",
    location: "판교",
    postedAt: "2020-06-26",
    duty: ["방화벽 정책 운영 및 실행, 관리", "방화벽 관련 Node 관리", "사용자 리퀘스트 접수 및 처리"],
    qualification: "유관 경력 2년 이상 보유자",
    condition: ["씨앤토트플러스 소속 정규직", "연봉은 면접 시 협의", "투입 일정: ASAP"],
    submit: "이력서 및 경력기술서 (씨앤토트플러스 입사지원서 일반양식)",
  },
  {
    id: 39,
    title: "보안 솔루션 운영 엔지니어 경력자 모집",
    location: "판교",
    postedAt: "2020-06-26",
    duty: ["보안 솔루션 운영 (NAC, DRM 등)", "사용자 요청 접수 및 처리", "보안 정책 실행, 웹사이트 차단 등", "계정 및 사용자 권한 관리"],
    qualification: "관련 분야 경력 2년 이상 보유자",
    condition: ["정규직", "연봉은 면접 시 협의", "투입 일정: 가능한 빠른 시일 내"],
    submit: "이력서 및 경력기술서 (첨부 양식 사용)",
  },
];

const APPLY_EMAIL = "daniel@cnthoth.com";

// CNT-PG-620 · 채용안내 > 채용공고
export default function JobsPage() {
  const [openId, setOpenId] = useState<number | null>(jobs[0]?.id ?? null);

  return (
    <section className="contents">
      <PageHeader
        subtitle="CAREERS"
        title="채용공고"
        lead="고객사의 IT Infra 환경에 대한 전문 인력을 아웃소싱 합니다."
        backgroundImage="/assets/images/page-headers/careers-hero.jpg"
      >
        <ul className={styles.roleBadgeList}>
          {["인프라 관리자", "개발자", "시스템 엔지니어"].map((role) => (
            <li key={role} className={styles.roleBadge}>
              {role}
            </li>
          ))}
        </ul>
      </PageHeader>
      <div className="static">
        <p className={styles.notice}>
          아래 공고는 게시일 기준 정보입니다. 현재 진행 중인 채용 현황은 문의를 통해 확인해 주세요.
        </p>

        <ul className={styles.jobList}>
          {jobs.map((job) => {
            const isOpen = openId === job.id;
            return (
              <li key={job.id} className={styles.jobItem}>
                <button
                  type="button"
                  className={styles.jobHeader}
                  aria-expanded={isOpen}
                  aria-controls={`job-panel-${job.id}`}
                  onClick={() => setOpenId(isOpen ? null : job.id)}
                >
                  <span className={styles.jobTitleGroup}>
                    <span className={styles.jobTitle}>{job.title}</span>
                    <span className={styles.jobMeta}>
                      {job.location} · {job.postedAt} 등록
                    </span>
                  </span>
                  <span className={styles.jobToggleIcon} aria-hidden="true">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div id={`job-panel-${job.id}`} className={styles.jobPanel}>
                    <div className={styles.jobDetailRow}>
                      <h3 className={styles.jobDetailLabel}>담당업무</h3>
                      <ul className={styles.jobDetailList}>
                        {job.duty.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.jobDetailRow}>
                      <h3 className={styles.jobDetailLabel}>자격요건</h3>
                      <p className={styles.jobDetailText}>{job.qualification}</p>
                    </div>
                    <div className={styles.jobDetailRow}>
                      <h3 className={styles.jobDetailLabel}>근무조건</h3>
                      <ul className={styles.jobDetailList}>
                        {job.condition.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={styles.jobDetailRow}>
                      <h3 className={styles.jobDetailLabel}>제출서류</h3>
                      <p className={styles.jobDetailText}>{job.submit}</p>
                    </div>
                    <a
                      className={styles.applyLink}
                      href={`mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(`[입사지원] ${job.title}`)}`}
                    >
                      입사 지원하기 ({APPLY_EMAIL})
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
