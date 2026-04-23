import { Compass, Phone, ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionIntro from './SectionIntro'

const launchIcons = [ShieldCheck, Phone, Compass]

function LaunchSection() {
  const { t } = useTranslation()
  const cards = t('launch.cards', { returnObjects: true })
  const note = t('launch.note', { returnObjects: true })

  return (
    <section id="launch" className="section section--tinted">
      <SectionIntro
        eyebrowKey="launch.eyebrow"
        titleKey="launch.title"
        descriptionKey="launch.description"
      />

      <div className="info-grid launch-grid">
        {Array.isArray(cards)
          ? cards.map((card, index) => {
              const Icon = launchIcons[index] ?? ShieldCheck

              return (
                <article key={card.title} className="panel panel--soft launch-card">
                  <div className="launch-card__icon" aria-hidden="true">
                    <Icon size={22} />
                  </div>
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
              )
            })
          : null}
      </div>

      {note && typeof note === 'object' ? (
        <div className="launch-note">
          <p className="launch-note__eyebrow">{note.eyebrow}</p>
          <h3>{note.title}</h3>
          <p>{note.text}</p>
        </div>
      ) : null}
    </section>
  )
}

export default LaunchSection
