import { useTranslation } from 'react-i18next'

function SectionIntro({ eyebrowKey, titleKey, descriptionKey, centered = false }) {
  const { t } = useTranslation()

  return (
    <div className={`section-intro${centered ? ' section-intro--centered' : ''}`}>
      <p className="section-intro__eyebrow">{t(eyebrowKey)}</p>
      <h2 className="section-intro__title">{t(titleKey)}</h2>
      {descriptionKey ? (
        <p className="section-intro__description">{t(descriptionKey)}</p>
      ) : null}
    </div>
  )
}

export default SectionIntro
