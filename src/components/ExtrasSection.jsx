import { Compass, Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionIntro from './SectionIntro'

function ExtrasSection() {
  const { t } = useTranslation()
  const items = t('extras.items', { returnObjects: true })

  return (
    <section id="extras" className="section section--tinted">
      <SectionIntro
        eyebrowKey="extras.eyebrow"
        titleKey="extras.title"
        descriptionKey="extras.description"
      />

      <div className="feature-grid">
        {Array.isArray(items)
          ? items.map((item, index) => {
              const Icon = index === 0 ? Compass : Star

              return (
                <article key={item.title} className="feature-card">
                  <div className="feature-card__icon">
                    <Icon size={24} aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {Array.isArray(item.points) ? (
                    <ul className="bullet-list">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              )
            })
          : null}
      </div>
    </section>
  )
}

export default ExtrasSection
