// 03-ia-sitemap.md 기준 GNB 내비게이션 트리 (2-Depth)
export interface NavItem {
  label: string
  path: string
  children?: NavItem[]
}

export const NAVIGATION: NavItem[] = [
  {
    label: '회사소개',
    path: '/about/overview',
    children: [
      { label: '기업개요', path: '/about/overview' },
      { label: '회사연혁', path: '/about/history' },
      { label: '고객사 & 레퍼런스', path: '/about/references' },
      { label: '인증 & 파트너십', path: '/about/partnerships' },
      { label: '오시는 길', path: '/about/location' },
    ],
  },
  {
    label: 'IT 인프라 & 유지보수',
    path: '/infra/construction',
    children: [
      { label: '시스템 구축', path: '/infra/construction' },
      { label: '시스템 유지보수', path: '/infra/maintenance' },
      { label: '시스템 컨설팅', path: '/infra/consulting' },
    ],
  },
  {
    label: 'IT 아웃소싱',
    path: '/outsourcing/infra',
    children: [
      { label: 'Infra 운영 서비스', path: '/outsourcing/infra' },
      { label: 'APP 개발/운영 서비스', path: '/outsourcing/app' },
    ],
  },
  {
    label: '솔루션 & 파트너',
    path: '/solutions/monitoring',
    children: [
      { label: '모니터링 솔루션', path: '/solutions/monitoring' },
      { label: '백업 & 특화 솔루션', path: '/solutions/backup-special' },
      { label: '하드웨어 & 클라우드', path: '/solutions/hardware-cloud' },
    ],
  },
  {
    label: '채용안내',
    path: '/careers/culture',
    children: [
      { label: '인재상 & 조직문화', path: '/careers/culture' },
      { label: '채용공고', path: '/careers/jobs' },
    ],
  },
  {
    label: '견적 및 문의',
    path: '/contact/inquiry',
  },
]
