import { BookOpen, Brain, Compass, Hammer, Leaf, Moon, Palette, Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionIntro from './SectionIntro'

const programIcons = {
  sport: Trophy,
  art: Palette,
  nature: Leaf,
  exploration: Compass,
  studies: BookOpen,
  rest: Moon,
  games: Brain,
  workshops: Hammer,
}

function ProgramSection() {
  const { t } = useTranslation()
  const activities = t('program.activities', { returnObjects: true })

  return (
    <section id="program" className="section">
      <SectionIntro
        eyebrowKey="program.eyebrow"
        titleKey="program.title"
        descriptionKey="program.description"
      />

      <div className="program-grid">
        {Array.isArray(activities)
          ? activities.map((activity) => {
              const Icon = programIcons[activity.key] ?? Trophy

              return (
                <article key={activity.key} className="program-card">
                  <span className="program-card__icon" aria-hidden="true">
                    <Icon size={24} />
                  </span>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </article>
              )
            })
          : null}
      </div>
    </section>
  )
}

export default ProgramSection
