import { Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { contactLinks } from '../data/siteConfig'

function FloatingCallButton() {
  const { t } = useTranslation()

  return (
    <a
      className="floating-call"
      href={contactLinks.phone}
      aria-label={t('contact.callAriaLabel')}
    >
      <Phone size={22} aria-hidden="true" />
      <span>{t('contact.callCta')}</span>
    </a>
  )
}

export default FloatingCallButton
