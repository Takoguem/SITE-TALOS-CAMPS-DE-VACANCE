import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'
import { navigationPages } from '../data/siteConfig'

function SiteFooter() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__eyebrow">{t('footer.eyebrow')}</p>
          <h2>{t('meta.siteName')}</h2>
          <p className="site-footer__text">{t('footer.description')}</p>
        </div>

        <nav className="site-footer__nav" aria-label={t('footer.navigationAriaLabel')}>
          {navigationPages.map((page) => (
            <NavLink
              key={page.id}
              to={page.path}
              end={page.path === '/'}
              className={({ isActive }) => (isActive ? 'is-active' : '')}
            >
              {t(page.labelKey)}
            </NavLink>
          ))}
        </nav>
      </div>

      <p className="site-footer__legal">{t('footer.legal')}</p>
    </footer>
  )
}

export default SiteFooter
