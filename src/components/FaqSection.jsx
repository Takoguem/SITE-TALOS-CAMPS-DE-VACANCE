import { ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import SectionIntro from './SectionIntro'

function FaqSection() {
  const { t } = useTranslation()
  const items = t('faq.items', { returnObjects: true })

  return (
    <section id="faq" className="section">
      <SectionIntro
        eyebrowKey="faq.eyebrow"
        titleKey="faq.title"
        descriptionKey="faq.description"
      />

      <div className="faq-list">
        {Array.isArray(items)
          ? items.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>
                  <span>{item.question}</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))
          : null}
      </div>
    </section>
  )
}

export default FaqSection
