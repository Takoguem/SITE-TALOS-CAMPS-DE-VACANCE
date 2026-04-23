import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SiteLayout from './components/SiteLayout'
import { navigationPages } from './data/siteConfig'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ExtrasPage from './pages/ExtrasPage'
import FaqPage from './pages/FaqPage'
import GalleryPage from './pages/GalleryPage'
import HomePage from './pages/HomePage'
import InfoPage from './pages/InfoPage'
import LaunchPage from './pages/LaunchPage'
import PartnersPage from './pages/PartnersPage'
import ProgramPage from './pages/ProgramPage'
import './App.css'

function AppContent() {
  const { i18n } = useTranslation()
  const language = i18n.resolvedLanguage ?? i18n.language ?? 'en'
  const location = useLocation()

  useEffect(() => {
    const currentPage = navigationPages.find((page) => page.path === location.pathname)

    document.documentElement.lang = language
    document.title =
      currentPage && currentPage.path !== '/'
        ? `${i18n.t(currentPage.labelKey)} | ${i18n.t('meta.siteName')}`
        : i18n.t('meta.pageTitle')

    const metaDescription = document.querySelector('meta[name="description"]')

    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        currentPage?.descriptionKey ? i18n.t(currentPage.descriptionKey) : i18n.t('meta.description'),
      )
    }
  }, [i18n, language, location.pathname])

  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/program" element={<ProgramPage />} />
        <Route path="/info" element={<InfoPage />} />
        <Route path="/extras" element={<ExtrasPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/launch" element={<LaunchPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  )
}

export default App
