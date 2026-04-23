import { ArrowRight, Calendar, Clock3, ShieldCheck, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

function HeroSection() {
  const { t } = useTranslation()
  const stats = t('hero.stats', { returnObjects: true })
  const highlights = t('hero.highlights', { returnObjects: true })

  return (
    <section id="home" className="hero-section section">
      <div className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">{t('hero.eyebrow')}</p>
          <h1 className="hero__title">{t('hero.title')}</h1>
          <p className="hero__description">{t('hero.description')}</p>

          <div className="hero__actions">
            <Link className="button button--primary" to="/program">
              {t('hero.primaryCta')}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className="button button--secondary" to="/contact">
              {t('hero.secondaryCta')}
            </Link>
          </div>

          <div className="hero__stats">
            {Array.isArray(stats)
              ? stats.map((stat, index) => {
                  const icons = [Calendar, Clock3, Users]
                  const Icon = icons[index] ?? ShieldCheck

                  return (
                    <article key={stat.label} className="hero__stat-card">
                      <Icon size={20} aria-hidden="true" />
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </article>
                  )
                })
              : null}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__visual-frame">
            <img
              className="hero__image"
              src="/images/talos-hero-scene.svg"
              alt={t('hero.imageAlt')}
            />
            <div className="hero__floating-note">
              <p>{t('hero.floatingCard.title')}</p>
              <strong>{t('hero.floatingCard.value')}</strong>
              <span>{t('hero.floatingCard.text')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__highlights">
        {Array.isArray(highlights)
          ? highlights.map((highlight) => (
              <article key={highlight.title} className="highlight-card">
                <h3>{highlight.title}</h3>
                <p>{highlight.text}</p>
              </article>
            ))
          : null}
      </div>
    </section>
  )
}

export default HeroSection
