import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, NavLink } from 'react-router-dom'
import { navigationPages } from '../data/siteConfig'
import LanguageSwitcher from './LanguageSwitcher'

function Navbar() {
  const { t } = useTranslation()

  return (
    <header className="topbar">
      <div className="topbar__inner">
        <Link className="brand" to="/">
          <img
            className="brand__logo"
            src="/images/talos-logo.svg"
            alt=""
            aria-hidden="true"
          />
          <span>
            <span className="brand__name">{t('meta.siteName')}</span>
            <span className="brand__tagline">{t('meta.siteTagline')}</span>
          </span>
        </Link>

        <nav className="topnav" aria-label={t('meta.primaryNavigation')}>
          {navigationPages.map((page) => (
            <NavLink
              key={page.id}
              to={page.path}
              end={page.path === '/'}
              className={({ isActive }) =>
                `topnav__link${isActive ? ' is-active' : ''}`
              }
            >
              {t(page.labelKey)}
            </NavLink>
          ))}
        </nav>

        <div className="topbar__actions">
          <Link className="button button--ghost" to="/contact">
            {t('hero.secondaryCta')}
            <ChevronRight size={18} aria-hidden="true" />
          </Link>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}

export default Navbar
