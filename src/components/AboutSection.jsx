import { useTranslation } from 'react-i18next'
import SectionIntro from './SectionIntro'

function AboutSection() {
  const { t } = useTranslation()
  const cards = t('about.cards', { returnObjects: true })

  return (
    <section id="about" className="section">
      <SectionIntro
        eyebrowKey="about.eyebrow"
        titleKey="about.title"
        descriptionKey="about.description"
      />

      <div className="info-grid">
        {Array.isArray(cards)
          ? cards.map((card) => (
              <article key={card.title} className="panel panel--soft">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                {Array.isArray(card.items) ? (
                  <ul className="bullet-list">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))
          : null}
      </div>
    </section>
  )
}

export default AboutSection
