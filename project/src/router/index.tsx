import { createBrowserRouter, Navigate } from 'react-router-dom'
import Layout from '@/components/layout/Layout'

import HomePage from '@/pages/home/HomePage'

import OverviewPage from '@/pages/about/OverviewPage'
import HistoryPage from '@/pages/about/HistoryPage'
import ReferencesPage from '@/pages/about/ReferencesPage'
import PartnershipsPage from '@/pages/about/PartnershipsPage'
import LocationPage from '@/pages/about/LocationPage'

import ConstructionPage from '@/pages/infra/ConstructionPage'
import MaintenancePage from '@/pages/infra/MaintenancePage'
import ConsultingPage from '@/pages/infra/ConsultingPage'

import OutsourcingInfraServicePage from '@/pages/outsourcing/InfraServicePage'
import AppServicePage from '@/pages/outsourcing/AppServicePage'

import MonitoringPage from '@/pages/solutions/MonitoringPage'
import BackupSpecialPage from '@/pages/solutions/BackupSpecialPage'
import HardwareCloudPage from '@/pages/solutions/HardwareCloudPage'

import CulturePage from '@/pages/careers/CulturePage'
import JobsPage from '@/pages/careers/JobsPage'

import InquiryPage from '@/pages/contact/InquiryPage'
import TermsPage from '@/pages/terms/TermsPage'
import PrivacyPage from '@/pages/privacy/PrivacyPage'

import NotFoundPage from '@/pages/not-found/NotFoundPage'

// 03-ia-sitemap.md 2-Depth 구조 기준 라우트 정의
export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage />, handle: { hasVisual: true } }, // CNT-PG-100

      { path: 'about', element: <Navigate to="/about/overview" replace /> },
      { path: 'about/overview', element: <OverviewPage /> ,handle: { hasVisual: true }}, // CNT-PG-210
      { path: 'about/history', element: <HistoryPage /> ,handle: { hasVisual: true }}, // CNT-PG-220
      { path: 'about/references', element: <ReferencesPage /> ,handle: { hasVisual: true }}, // CNT-PG-230
      { path: 'about/partnerships', element: <PartnershipsPage /> ,handle: { hasVisual: true }}, // CNT-PG-240
      { path: 'about/location', element: <LocationPage /> ,handle: { hasVisual: true }}, // CNT-PG-250

      { path: 'infra', element: <Navigate to="/infra/construction" replace /> },
      { path: 'infra/construction', element: <ConstructionPage /> ,handle: { hasVisual: true }}, // CNT-PG-310
      { path: 'infra/maintenance', element: <MaintenancePage /> ,handle: { hasVisual: true }}, // CNT-PG-320
      { path: 'infra/consulting', element: <ConsultingPage /> ,handle: { hasVisual: true }}, // CNT-PG-330

      { path: 'outsourcing', element: <Navigate to="/outsourcing/infra" replace /> },
      { path: 'outsourcing/infra', element: <OutsourcingInfraServicePage /> ,handle: { hasVisual: true }}, // CNT-PG-410
      { path: 'outsourcing/app', element: <AppServicePage /> ,handle: { hasVisual: true }}, // CNT-PG-420

      { path: 'solutions', element: <Navigate to="/solutions/monitoring" replace /> },
      { path: 'solutions/monitoring', element: <MonitoringPage /> ,handle: { hasVisual: true }}, // CNT-PG-510
      { path: 'solutions/backup-special', element: <BackupSpecialPage /> ,handle: { hasVisual: true }}, // CNT-PG-520
      { path: 'solutions/hardware-cloud', element: <HardwareCloudPage /> ,handle: { hasVisual: true }}, // CNT-PG-530

      { path: 'careers', element: <Navigate to="/careers/culture" replace /> },
      { path: 'careers/culture', element: <CulturePage /> ,handle: { hasVisual: true }}, // CNT-PG-610
      { path: 'careers/jobs', element: <JobsPage /> ,handle: { hasVisual: true }}, // CNT-PG-620

      { path: 'contact', element: <Navigate to="/contact/inquiry" replace /> },
      { path: 'contact/inquiry', element: <InquiryPage /> ,handle: { hasVisual: true }}, // CNT-PG-710

      { path: 'terms', element: <TermsPage /> ,handle: { hasVisual: true }}, // CNT-PG-720
      { path: 'privacy', element: <PrivacyPage /> ,handle: { hasVisual: true }}, // CNT-PG-730

      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
