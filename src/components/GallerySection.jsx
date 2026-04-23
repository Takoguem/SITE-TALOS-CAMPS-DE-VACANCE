import { useTranslation } from 'react-i18next'
import { galleryImages } from '../data/siteConfig'
import SectionIntro from './SectionIntro'

function GallerySection() {
  const { t } = useTranslation()
  const items = t('gallery.items', { returnObjects: true })

  return (
    <section id="gallery" className="section">
      <SectionIntro
        eyebrowKey="gallery.eyebrow"
        titleKey="gallery.title"
        descriptionKey="gallery.description"
      />

      <div className="gallery-grid">
        {Array.isArray(items)
          ? items.map((item, index) => (
              <article key={item.title} className="gallery-card">
                <img
                  src={galleryImages[index]}
                  alt={item.alt}
                  className="gallery-card__image"
                />
                <div className="gallery-card__content">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </article>
            ))
          : null}
      </div>
    </section>
  )
}

export default GallerySection
