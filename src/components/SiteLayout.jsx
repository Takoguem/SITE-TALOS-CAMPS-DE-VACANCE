import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import FloatingCallButton from './FloatingCallButton'
import Navbar from './Navbar'
import SiteFooter from './SiteFooter'

function SiteLayout() {
  const { t } = useTranslation()

  return (
    <div className="page-shell">
      <a className="skip-link" href="#main-content">
        {t('meta.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <SiteFooter />
      <FloatingCallButton />
    </div>
  )
}

export default SiteLayout
