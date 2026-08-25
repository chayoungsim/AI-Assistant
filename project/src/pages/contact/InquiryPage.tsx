import { useState, type ChangeEvent, type SyntheticEvent } from "react";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./InquiryPage.module.scss";

// 출처: https://www.cnthoth.com/form/write/basic/?type=0
const inquiryTypes = [
  "AI (Easy AI, Azure AI Foundry, Azure OpenAI 등)",
  "Data (Data 분석, Data Service, Fabric, snowflake 등)",
  "Microsoft Copilot (Copilot 도입 준비 워크샵/컨설팅 서비스, Copilot Studio 등)",
  "기술지원 / 매니지드 서비스 (SecureON, CloudON)",
  "Cloud Service (Microsoft Azure, Naver Cloud Platform, Microsoft 365 등)",
  "업무 협업 솔루션 Easy Apps (문서보안, 계정관리, 조직도)",
  "조직 변화관리 서비스/ 교육 (Microsoft 365 및 Copilot 관련)",
  "앱 개발/자동화 서비스 (Power Platform, Agent 등)",
  "기타 제품 문의 (Security, Adobe, AvePoint, ANACONDA 등)",
  "해외 솔루션 - 개발 · UI 컴포넌트 (Allround Automations, AG Grid, JQWidgets, GoJS)",
  "해외 솔루션 - 원격 제어 · 문서 관리 (Radmin, Black Ice Software)",
  "하드웨어 견적 및 유지보수 (Surface, Server, Storage 등)",
  "Etc",
];

const referralSources = [
  "포털 검색(네이버/구글 등)",
  "씨앤토트 이메일 (뉴스레터/Offering)",
  "기타 매체 이메일 (채널온티비, 지디넷코리아, Foundry 등)",
  "동료 및 지인 소개",
  "Youtube 씨앤토트 영상",
  "링크드인 씨앤토트 계정",
  "PR 기사",
  "기타 (행사, 웨비나 등)",
];

const PRIVACY_NOTICE = `씨앤토트는 제휴를 희망하는 기업 및 개인을 대상으로 아래와 같이 개인정보를 수집하고 있습니다.
1. 수집 개인정보 항목 : [필수] 회사명, 이메일 [선택] 이름, 전화번호
2. 개인정보의 수집 및 이용목적 : 제휴신청에 따른 본인확인 및 원활한 의사소통 경로 확보
3. 개인정보의 이용기간 : 모든 검토가 완료된 후 3개월간 이용자의 조회를 위하여 보관하며, 이후 해당정보를 지체 없이 파기합니다.
그 밖의 사항은 개인정보처리방침을 준수합니다.`;

const NOTICE_ITEMS = [
  "씨앤토트는 제안업체와 협력할 의무나 제안받은 내용에 대한 보안 의무가 없으며 이를 사용하지 않을 수 있습니다.",
  "검토 후 제안업체에 사전통지를 통한 보상 및 기타 의무의 부담을 하지 않을 수 있어 이에 따른 회신이 되지 않을 수 있으니 이 점 양해 부탁 드립니다.",
  "보내주신 제안을 검토한 후 사업 진행이 결정되면 꼭 연락을 드려 함께 진행할 수 있도록 하겠습니다.",
  "보내주신 제안 내용은 이용자의 조회를 위해 개인정보처리방침과 동일하게 3개월간 보관합니다.",
  "통계에 사용되는 '제휴 희망 사이트'와 '제휴 구분'을 제외한 나머지 정보는 보관 기간이 지나면 즉시 파기합니다.",
];

interface InquiryFormData {
  subject: string;
  writer: string;
  company: string;
  position: string;
  email: string;
  phone: string;
  referral: string;
  content: string;
}

const initialFormData: InquiryFormData = {
  subject: inquiryTypes[0],
  writer: "",
  company: "",
  position: "",
  email: "",
  phone: "",
  referral: referralSources[0],
  content: "",
};

// CNT-PG-710 · 견적 및 문의 > 온라인 문의/견적 신청
export default function InquiryPage() {
  const [formData, setFormData] = useState<InquiryFormData>(initialFormData);
  const [fileName, setFileName] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFileName(e.target.files?.[0]?.name ?? null);
  };

  // TODO: 실제 문의 접수 API 연동 필요. 현재는 백엔드가 없어 제출 시 완료 상태로만 전환합니다.
  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setFileName(null);
    setAgreed(false);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section className="contents">
        <div className="static">
          <div className={styles.successBox}>
            <h1 className={styles.successTitle}>문의가 접수되었습니다.</h1>
            <p className={styles.successDesc}>
              {formData.writer ? `${formData.writer}님, ` : ""}남겨주신 내용을 빠르게 검토한 후 입력하신 연락처 또는 이메일로 회신드리겠습니다.
            </p>
            <Button variant="secondary" onClick={handleReset}>
              새 문의 작성하기
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="contents">
      <PageHeader
        subtitle="견적 및 문의"
        title="온라인 문의/견적 신청"
        lead="어떤 비즈니스 영역에 대한 문의를 희망하십니까? 아래 내용을 작성해 주시면 빠르게 회신드리겠습니다."
        backgroundImage="/assets/images/page-headers/inquiry-hero.jpg"
      />
      <div className="static">
        <form className={styles.form} onSubmit={handleSubmit} noValidate={false}>
          <p className={styles.requiredNotice}>
            <span className={styles.required}>*</span> 필수항목입력
          </p>

          <div className={styles.fieldGrid}>
            <div className={styles.fieldFull}>
              <label className={styles.fieldLabel} htmlFor="subject">
                문의 분야 <span className={styles.required}>*</span>
              </label>
              <p className={styles.fieldHint}>어떤 비즈니스 영역에 대한 문의를 희망하십니까?</p>
              <select
                id="subject"
                name="subject"
                className={styles.select}
                value={formData.subject}
                onChange={handleChange}
                required
              >
                {inquiryTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.fieldHalf}>
              <label className={styles.fieldLabel} htmlFor="writer">
                성함 <span className={styles.required}>*</span>
              </label>
              <input
                id="writer"
                name="writer"
                type="text"
                className={styles.input}
                placeholder="입력 예) 홍길동"
                value={formData.writer}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.fieldHalf}>
              <label className={styles.fieldLabel} htmlFor="company">
                회사명 <span className={styles.required}>*</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                className={styles.input}
                placeholder="입력 예) 씨앤토트"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.fieldHalf}>
              <label className={styles.fieldLabel} htmlFor="position">
                부서/직급 <span className={styles.required}>*</span>
              </label>
              <input
                id="position"
                name="position"
                type="text"
                className={styles.input}
                placeholder="입력 예) IT보안팀/매니저"
                value={formData.position}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.fieldHalf}>
              <label className={styles.fieldLabel} htmlFor="email">
                회사 이메일 <span className={styles.required}>*</span>
              </label>
              <p className={styles.fieldHint}>개인 이메일 작성시 답변이 지연될 수 있습니다.</p>
              <input
                id="email"
                name="email"
                type="email"
                className={styles.input}
                placeholder="입력 예) hongkildong@naver.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.fieldHalf}>
              <label className={styles.fieldLabel} htmlFor="phone">
                연락처(휴대전화 or 유선번호) <span className={styles.required}>*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                className={styles.input}
                placeholder="입력 예) 010-1234-5678"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.fieldHalf}>
              <label className={styles.fieldLabel} htmlFor="referral">
                유입경로 <span className={styles.required}>*</span>
              </label>
              <select
                id="referral"
                name="referral"
                className={styles.select}
                value={formData.referral}
                onChange={handleChange}
                required
              >
                {referralSources.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.fieldHalf}>
              <label className={styles.fieldLabel} htmlFor="file0">
                첨부파일
              </label>
              <input id="file0" name="file0" type="file" className={styles.fileInput} onChange={handleFileChange} />
              {fileName && <p className={styles.fileName}>{fileName}</p>}
            </div>

            <div className={styles.fieldFull}>
              <label className={styles.fieldLabel} htmlFor="content">
                문의 내용
              </label>
              <p className={styles.fieldHint}>궁금하신 사항이나 요청 사항을 기재해주세요.</p>
              <textarea
                id="content"
                name="content"
                className={styles.textarea}
                rows={10}
                value={formData.content}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={styles.noticeBox}>
            <h2 className={styles.noticeTitle}>개인정보 수집 및 이용에 대한 안내</h2>
            <p className={styles.noticeText}>{PRIVACY_NOTICE}</p>

            <h2 className={styles.noticeTitle}>유의사항</h2>
            <ul className={styles.noticeList}>
              {NOTICE_ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <label className={styles.agreeRow} htmlFor="agreement">
            <input
              id="agreement"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              required
            />
            개인정보 수집 및 이용에 동의합니다. <span className={styles.required}>*</span>
          </label>

          <div className={styles.submitWrapper}>
            <Button type="submit" variant="primary">
              문의 제출하기
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
