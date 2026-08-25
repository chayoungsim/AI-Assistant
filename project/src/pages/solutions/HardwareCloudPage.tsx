import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/Button/Button";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import styles from "./HardwareCloudPage.module.scss";

const ICON_BASE = "/assets/icons/solutions";

type TabId = "netapp" | "oracle" | "cloudz";

const tabs: { id: TabId; label: string }[] = [
  { id: "netapp", label: "NetApp" },
  { id: "oracle", label: "Oracle" },
  { id: "cloudz", label: "Cloud Z" },
];

// 출처: https://www.cnthoth.com/docs/system/netapp1~4
const netappCloudServices = [
  { name: "Kubernetes Service", icon: "netapp-cloud-kubernetes.png", desc: "자동화된 Kubernetes 배포 엔진, Application Marketplace, Orchestration 제공. NetApp HCI에 배포 가능" },
  { name: "Cloud Volumes", icon: "netapp-cloud-volumes.png", desc: "고성능 영구 스토리지. 주요 퍼블릭 클라우드에서 간소화된 사용자 경험 제공" },
  { name: "Cloud Insight", icon: "netapp-cloud-insight.png", desc: "컴퓨팅·네트워크·스토리지 스택 및 애플리케이션 모니터링, 경보·분석, 멀티 클라우드·벤더 지원" },
  { name: "Cloud Tiering", icon: "netapp-cloud-tiering.png", desc: "오브젝트 스토리지 연결로 저장공간 확보, 비용 절감 및 데이터 효율성 향상" },
  { name: "Cloud Sync", icon: "netapp-cloud-sync.png", desc: "넷앱 및 이기종 장비 데이터를 클라우드로, 혹은 클라우드 간 이동. 데이터 압축으로 빠르고 저렴하게 이동" },
  { name: "Cloud Secure", icon: "netapp-cloud-secure.png", desc: "Hybrid Cloud 환경에서 모든 데이터 액세스에 대한 중앙 집중식 가시성과 제어 기능 제공" },
  { name: "SaaS Backup", icon: "netapp-cloud-saas-backup.png", desc: "고급 툴링과 클라우드의 강점을 활용해 SaaS 데이터를 어디서든 간단하고 효과적으로 보호" },
];

const netappStorageTiers = [
  { series: "FAS (Hybrid Storage)", tier: "Entry ~ High-End", formFactor: "2U ~ 8U", capacity: "최대 167PB", memory: "64GB ~ 12,288GB" },
  { series: "AFF (All Flash Storage)", tier: "Entry ~ High-End", formFactor: "2U ~ 8U", capacity: "최대 702.7PB", memory: "64GB ~ 15,360GB" },
];

const netappHciNodes = [
  { name: "H410C (컴퓨팅 노드)", desc: "2U, Intel Xeon 프로세서, 384GB~1TB 메모리, VMware vSphere 6.0/6.5/6.7 지원" },
  { name: "H610C (컴퓨팅 노드)", desc: "NVIDIA Tesla M10 GPU 탑재, 2x Intel Xeon Gold 6130, 512GB 메모리, VDI 가속화" },
  { name: "H610S SSD (스토리지 노드)", desc: "1/2U, 480GB~1.92TB SSD, 24개 디스크 슬롯, 5.5TB~44TB, 최대 100,000 IOPS" },
  { name: "H610S NVMe (스토리지 노드)", desc: "1U, 960GB~3.84TB NVMe, 12개 디스크 슬롯, 20TB~80TB, 최대 100,000 IOPS" },
];

// 출처: https://www.cnthoth.com/docs/system/oracle1~5
const oracleLineups = [
  {
    id: "sparc",
    name: "SPARC 서버",
    models: ["SPARC T7-1", "SPARC T8-1", "SPARC T8-2", "SPARC T8-4", "SPARC S7-2", "SPARC S8-2L", "SPARC M8-8"],
    features: [
      { title: "가상화 및 관리", desc: "포괄적인 가상화와 시스템 관리 기능이 추가 비용 없이 기본 내장" },
      { title: "성능 최적화", desc: "소프트웨어 처리 방식을 코어에 하드웨어적으로 구현, 온칩 가속화 기술로 쿼리 성능 향상" },
      { title: "보안", desc: "현존 최대 개수의 암호화 기법을 지원하는 암호화 가속기 탑재" },
    ],
    note: "1986년 개발 이후 30년 이상 검증된 제품으로, 미션 크리티컬 애플리케이션 운영에 적합합니다.",
  },
  {
    id: "x86",
    name: "x86 서버",
    models: ["Oracle X7-2", "Oracle X7-2L", "Oracle X7-8", "Oracle X8-2", "Oracle X8-2L", "Oracle X8-8"],
    features: [
      { title: "비용 절감", desc: "무상으로 제공되는 OS와 서버 가상화 솔루션을 통해 TCO를 절감할 수 있는 가장 효과적인 방안" },
      { title: "기술 표준", desc: "개방형 표준 기반 x86 시스템" },
      { title: "안정성", desc: "데이터센터 환경을 위해 한층 향상된 안정성을 갖춘 플랫폼" },
    ],
  },
  {
    id: "exadata",
    name: "Exadata Database Machine",
    models: ["Exadata X7-2", "Exadata X7-8", "Exadata X8M-2", "Exadata X8M-8"],
    features: [
      { title: "최적화된 컴퓨팅", desc: "스케일 아웃, 데이터베이스에 최적화된 컴퓨터 구조" },
      { title: "향상된 알고리즘", desc: "데이터베이스 처리의 모든 측면에 향상된 알고리즘 적용" },
      { title: "하드웨어 설계", desc: "데이터베이스에 최적화되고 이상적인 하드웨어 구조 제공" },
    ],
    note: "데이터웨어하우징과 OLTP 및 혼합 애플리케이션을 제공하고 서비스 품질 및 전반적인 성능을 대폭 향상시킨 데이터베이스 머신입니다.",
  },
];

// 출처: https://www.cnthoth.com/docs/system/cloud
const cloudZServices = [
  { name: "베어 메탈", icon: "cloudz-baremetal.png", desc: "가상화 기술 없이 하드웨어 성능을 최대로 활용. 고성능, 높은 가성비, 초고속 Optane Storage 제공" },
  { name: "글로벌 네트워크", icon: "cloudz-network.png", desc: "글로벌 60개 이상 데이터센터 운영, 글로벌 사설망 무과금 및 다양한 트래픽 절감 모델" },
  { name: "Kubernetes", icon: "cloudz-kubernetes.png", desc: "완전 관리형 K8S 서비스로 빠른 개발·런칭과 높은 확장성·안정성" },
  { name: "CNTS의 기술지원", icon: "cloudz-support.png", desc: "CNTS의 고수준 운영 지원, Z Care 통합 지원 시스템" },
];

const cloudZProviders = [
  { name: "IBM Cloud", logo: "logo-ibm-cloud.jpg", width: 329, height: 74 },
  { name: "AWS", logo: "logo-aws.jpg", width: 134, height: 74 },
  { name: "Alibaba Cloud", logo: "logo-alibaba-cloud.jpg", width: 330, height: 56 },
];

const cloudZAreas = ["Compute", "Storage", "Networking", "Security", "Database", "Analytics", "AI", "Mobile", "Blockchain"];

// CNT-PG-530 · 솔루션 & 파트너 > 하드웨어 & 클라우드
export default function HardwareCloudPage() {
  const [activeTab, setActiveTab] = useState<TabId>("netapp");

  return (
    <section className="contents">
      <PageHeader
        subtitle="HARDWARE & CLOUD"
        title="하드웨어 & 클라우드"
        lead="고객사의 IT Infra 환경에 대한 통합 서비스를 제공합니다 — NetApp, Oracle, Cloud Z 제품 라인업을 소개합니다."
        backgroundImage="/assets/images/page-headers/tech-hero.jpg"
      />
      <div className="static">
        <div className={styles.tabList} role="tablist" aria-label="하드웨어 & 클라우드 파트너 선택">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={activeTab === tab.id}
              aria-controls={`panel-${tab.id}`}
              className={styles.tabButton}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* NetApp */}
        {activeTab === "netapp" && (
          <div id="panel-netapp" role="tabpanel" aria-labelledby="tab-netapp" className={styles.tabPanel}>
            <p className={styles.tabIntro}>
              NetApp Hybrid Cloud Infrastructure는 서비스형 인프라(IaaS) 솔루션으로, 짧은 구축 기간으로도 엔터프라이즈 서비스가 요구하는 고성능·확장성·안정성을 충족하는 인프라를 신속하게 구현합니다.
            </p>

            <div className={styles.subSection}>
              <h2 className={styles.subTitle}>Data Storage (FAS / AFF)</h2>
              <div className={styles.tableWrapper}>
                <table className={styles.specTable}>
                  <thead>
                    <tr>
                      <th scope="col">제품군</th>
                      <th scope="col">등급</th>
                      <th scope="col">폼팩터</th>
                      <th scope="col">확장성</th>
                      <th scope="col">메모리</th>
                    </tr>
                  </thead>
                  <tbody>
                    {netappStorageTiers.map((row) => (
                      <tr key={row.series}>
                        <th scope="row">{row.series}</th>
                        <td>{row.tier}</td>
                        <td>{row.formFactor}</td>
                        <td>{row.capacity}</td>
                        <td>{row.memory}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.tableNote}>FAS와 AFF를 동일 클러스터에 배치해 하이브리드/올플래시를 혼합 사용할 수 있으며, 모든 시리즈에서 무중단 24 node 클러스터 확장이 가능합니다.</p>
            </div>

            <div className={styles.subSection}>
              <h2 className={styles.subTitle}>Cloud Service</h2>
              <ul className={styles.iconGrid}>
                {netappCloudServices.map((service) => (
                  <li key={service.name} className={styles.iconCard}>
                    <img
                      className={styles.iconImg}
                      src={`${ICON_BASE}/${service.icon}`}
                      width={103}
                      height={94}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                    />
                    <h3 className={styles.iconCardTitle}>{service.name}</h3>
                    <p className={styles.iconCardDesc}>{service.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.subSection}>
              <h2 className={styles.subTitle}>HCI (Hyper Converged Infrastructure)</h2>
              <ul className={styles.simpleList}>
                {netappHciNodes.map((node) => (
                  <li key={node.name} className={styles.simpleListItem}>
                    <strong>{node.name}</strong>
                    <span>{node.desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Oracle */}
        {activeTab === "oracle" && (
          <div id="panel-oracle" role="tabpanel" aria-labelledby="tab-oracle" className={styles.tabPanel}>
            <img
              className={styles.vendorLogo}
              src={`${ICON_BASE}/logo-oracle.jpg`}
              width={581}
              height={213}
              alt="Oracle"
              loading="lazy"
              decoding="async"
            />
            <ul className={styles.lineupList}>
              {oracleLineups.map((lineup) => (
                <li key={lineup.id} className={styles.lineupCard}>
                  <h2 className={styles.subTitle}>{lineup.name}</h2>
                  <ul className={styles.modelBadgeList}>
                    {lineup.models.map((model) => (
                      <li key={model} className={styles.modelBadge}>
                        {model}
                      </li>
                    ))}
                  </ul>
                  <ul className={styles.featureList}>
                    {lineup.features.map((f) => (
                      <li key={f.title} className={styles.featureListItem}>
                        <strong>{f.title}</strong>
                        <span>{f.desc}</span>
                      </li>
                    ))}
                  </ul>
                  {lineup.note && <p className={styles.lineupNote}>{lineup.note}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Cloud Z */}
        {activeTab === "cloudz" && (
          <div id="panel-cloudz" role="tabpanel" aria-labelledby="tab-cloudz" className={styles.tabPanel}>
            <p className={styles.tabIntro}>
              Cloud Z는 IaaS, PaaS, SaaS Cloud, Bare Metal 서비스를 제공합니다. IBM Cloud, AWS, Alibaba Cloud 등 다양한 공급자의 퍼블릭 클라우드와 하이브리드 클라우드 서비스를 제공하며, 다중 클라우드 환경에서 통합 요금·자원 관리가 가능합니다.
            </p>

            <ul className={styles.providerList}>
              {cloudZProviders.map((provider) => (
                <li key={provider.name} className={styles.providerItem}>
                  <img
                    src={`${ICON_BASE}/${provider.logo}`}
                    width={provider.width}
                    height={provider.height}
                    alt={provider.name}
                    loading="lazy"
                    decoding="async"
                  />
                </li>
              ))}
            </ul>

            <div className={styles.subSection}>
              <h2 className={styles.subTitle}>핵심 서비스</h2>
              <ul className={styles.iconGrid}>
                {cloudZServices.map((service) => (
                  <li key={service.name} className={styles.iconCard}>
                    <img
                      className={styles.iconImgLg}
                      src={`${ICON_BASE}/${service.icon}`}
                      width={149}
                      height={171}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                    />
                    <h3 className={styles.iconCardTitle}>{service.name}</h3>
                    <p className={styles.iconCardDesc}>{service.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.subSection}>
              <h2 className={styles.subTitle}>제공 서비스 영역</h2>
              <ul className={styles.areaBadgeList}>
                {cloudZAreas.map((area) => (
                  <li key={area} className={styles.areaBadge}>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className={styles.ctaWrapper}>
          <Link to="/contact/inquiry">
            <Button variant="primary">제품 견적 요청</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
