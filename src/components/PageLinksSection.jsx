import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { navigationPages } from '../data/siteConfig'
import SectionIntro from './SectionIntro'

function PageLinksSection() {
  const { t } = useTranslation()
  const pages = navigationPages.filter((page) => page.path !== '/')

  return (
    <section className="section">
      <SectionIntro
        eyebrowKey="homeOverview.eyebrow"
        titleKey="homeOverview.title"
        descriptionKey="homeOverview.description"
        centered
      />

      <div className="info-grid page-links-grid">
        {pages.map((page) => (
          <article key={page.id} className="panel panel--soft page-link-card">
            <h3>{t(page.labelKey)}</h3>
            <p>{t(page.descriptionKey)}</p>
            <Link className="button button--secondary page-link-card__cta" to={page.path}>
              {t('homeOverview.cta')}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PageLinksSection
