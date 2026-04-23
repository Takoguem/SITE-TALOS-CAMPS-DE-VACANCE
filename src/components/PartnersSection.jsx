import { BookOpen, BusFront, Languages } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionIntro from './SectionIntro'

function PartnersSection() {
  const { t } = useTranslation()
  const cards = t('partners.cards', { returnObjects: true })
  const icons = [BookOpen, Languages, BusFront]

  return (
    <section id="partners" className="section">
      <SectionIntro
        eyebrowKey="partners.eyebrow"
        titleKey="partners.title"
        descriptionKey="partners.description"
      />

      <div className="info-grid">
        {Array.isArray(cards)
          ? cards.map((card, index) => {
              const Icon = icons[index] ?? BookOpen

              return (
                <article key={card.title} className="panel panel--soft">
                  <div className="panel__icon-row">
                    <Icon size={22} aria-hidden="true" />
                    <h3>{card.title}</h3>
                  </div>
                  {card.text ? <p>{card.text}</p> : null}
                  {Array.isArray(card.items) ? (
                    <ul className="bullet-list">
                      {card.items.map((item) => (
                        <li key={item}>{item}</li>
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

export default PartnersSection
