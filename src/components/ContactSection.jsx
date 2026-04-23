import { ValidationError, useForm } from '@formspree/react'
import { Clock3, Mail, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { contactLinks } from '../data/siteConfig'
import SectionIntro from './SectionIntro'

const detailIcons = {
  email: Mail,
  phone: Phone,
  response: Clock3,
}

const formFields = [
  { name: 'parentName', type: 'text', autoComplete: 'name' },
  { name: 'childName', type: 'text', autoComplete: 'off' },
  { name: 'childAge', type: 'number', autoComplete: 'off', min: 4, max: 17 },
  { name: 'email', type: 'email', autoComplete: 'email' },
  { name: 'phone', type: 'tel', autoComplete: 'tel' },
]

function ContactSection() {
  const { i18n, t } = useTranslation()
  const [state, handleSubmit] = useForm('mrerrzek')
  const detailCards = t('contact.detailCards', { returnObjects: true })
  const programOptions = t('contact.form.programOptions', { returnObjects: true })
  const language = (i18n.resolvedLanguage ?? i18n.language ?? 'en').slice(0, 2)

  return (
    <section id="contact" className="section section--contact">
      <SectionIntro
        eyebrowKey="contact.eyebrow"
        titleKey="contact.title"
        descriptionKey="contact.description"
      />

      <div className="contact-grid">
        <div className="contact-stack">
          <div className="contact-cards">
            {Array.isArray(detailCards)
              ? detailCards.map((card) => {
                  const Icon = detailIcons[card.type] ?? Mail
                  const href = contactLinks[card.type]

                  return (
                    <article key={card.label} className="panel">
                      <div className="panel__icon-row">
                        <Icon size={22} aria-hidden="true" />
                        <h3>{card.label}</h3>
                      </div>
                      {href ? (
                        <a className="contact-link" href={href}>
                          {card.value}
                        </a>
                      ) : (
                        <p>{card.value}</p>
                      )}
                    </article>
                  )
                })
              : null}
          </div>
        </div>

        <div className="form-card">
          <div className="form-card__header">
            <h3>{t('contact.form.title')}</h3>
            <p>{t('contact.form.description')}</p>
          </div>

          {state.succeeded ? (
            <div className="form-success-panel" role="status">
              <h4>{t('contact.form.successTitle')}</h4>
              <p>{t('contact.form.success')}</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="hidden" name="_subject" value={t('contact.form.subject')} />
              <input type="hidden" name="siteName" value={t('meta.siteName')} />
              <input type="hidden" name="language" value={language} />

              <div className="contact-form__grid">
                {formFields.map((field) => (
                  <label key={field.name} className="field">
                    <span>{t(`contact.form.fields.${field.name}.label`)}</span>
                    <input
                      name={field.name}
                      type={field.type}
                      min={field.min}
                      max={field.max}
                      autoComplete={field.autoComplete}
                      placeholder={t(`contact.form.fields.${field.name}.placeholder`)}
                      required
                    />
                    <ValidationError
                      className="field-error"
                      field={field.name}
                      prefix={t(`contact.form.fields.${field.name}.label`)}
                      errors={state.errors}
                    />
                  </label>
                ))}

                <label className="field field--full">
                  <span>{t('contact.form.fields.preferredProgram.label')}</span>
                  <select name="preferredProgram" defaultValue="" required>
                    <option value="" disabled>
                      {t('contact.form.fields.preferredProgram.placeholder')}
                    </option>
                    {Array.isArray(programOptions)
                      ? programOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))
                      : null}
                  </select>
                  <ValidationError
                    className="field-error"
                    field="preferredProgram"
                    prefix={t('contact.form.fields.preferredProgram.label')}
                    errors={state.errors}
                  />
                </label>

                <label className="field field--full">
                  <span>{t('contact.form.fields.message.label')}</span>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder={t('contact.form.fields.message.placeholder')}
                  />
                  <ValidationError
                    className="field-error"
                    field="message"
                    prefix={t('contact.form.fields.message.label')}
                    errors={state.errors}
                  />
                </label>
              </div>

              <button
                className="button button--primary button--wide"
                type="submit"
                disabled={state.submitting}
              >
                {state.submitting
                  ? t('contact.form.submitting')
                  : t('contact.form.submit')}
              </button>

              <ValidationError
                className="form-feedback form-feedback--error"
                errors={state.errors}
              />
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default ContactSection
