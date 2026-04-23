import { BusFront, Calendar, Clock3, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionIntro from './SectionIntro'

function InfoSection() {
  const { t } = useTranslation()
  const cards = t('info.cards', { returnObjects: true })
  const options = t('info.options', { returnObjects: true })
  const icons = [Calendar, Users, Clock3]

  return (
    <section id="info" className="section">
      <SectionIntro
        eyebrowKey="info.eyebrow"
        titleKey="info.title"
        descriptionKey="info.description"
      />

      <div className="info-cards">
        {Array.isArray(cards)
          ? cards.map((card, index) => {
              const Icon = icons[index] ?? Calendar

              return (
                <article key={card.label} className="panel info-card">
                  <Icon size={22} aria-hidden="true" />
                  <p className="panel__label">{card.label}</p>
                  <strong className="panel__value">{card.value}</strong>
                </article>
              )
            })
          : null}
      </div>

      <div className="option-panel">
        <div className="option-panel__header">
          <BusFront size={24} aria-hidden="true" />
          <div>
            <h3>{t('info.optionsTitle')}</h3>
            <p>{t('info.optionsDescription')}</p>
          </div>
        </div>

        <div className="option-grid">
          {Array.isArray(options)
            ? options.map((option) => (
                <article key={option.title} className="option-card">
                  <h4>{option.title}</h4>
                  <p>{option.description}</p>
                </article>
              ))
            : null}
        </div>
      </div>
    </section>
  )
}

export default InfoSection
