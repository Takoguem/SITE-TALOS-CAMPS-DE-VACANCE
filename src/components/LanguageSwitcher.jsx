import { useTranslation } from 'react-i18next'

const languages = ['fr', 'en']

function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const currentLanguage = (i18n.resolvedLanguage ?? i18n.language ?? 'en').slice(0, 2)

  const handleLanguageChange = async (language) => {
    localStorage.setItem('talos-language', language)
    await i18n.changeLanguage(language)
  }

  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={t('meta.switchLanguage')}
    >
      {languages.map((language) => (
        <button
          key={language}
          type="button"
          className={`language-switcher__button${
            currentLanguage === language ? ' is-active' : ''
          }`}
          onClick={() => handleLanguageChange(language)}
          aria-pressed={currentLanguage === language}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitcher
