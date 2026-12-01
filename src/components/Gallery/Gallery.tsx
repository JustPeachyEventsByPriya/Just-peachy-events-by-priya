import { galleryItems } from '../../data/gallery'
import { workCategories, workHref, type WorkCategory } from '../../data/workNavigation'
import './Gallery.css'

function Gallery({ category }: { category?: WorkCategory } = {}) {
  const visible = category ? galleryItems.filter(item => item.service === category) : galleryItems
  const categoryTitle = workCategories.find(([id]) => id === category)?.[1]

  return (
    <section
      className="gallery"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="gallery__container">
        <div className="gallery__header">
          <div>
            <p className="gallery__eyebrow">Our Work</p>

            <h1 id="gallery-title" className="gallery__title">
              {categoryTitle ?? "Moments we've brought to life"}
            </h1>
          </div>

          <p className="gallery__intro">
            A glimpse into celebrations thoughtfully designed and brought
            together by Just Peachy Events.
          </p>
        </div>

        <div className="gallery__filters" role="group" aria-label="Filter event gallery">
          <a href={workHref()} aria-current={category === undefined ? "true" : undefined}>All work</a>
          {workCategories.map(([id, label]) => (
            <a key={id} href={workHref(id)} aria-current={category === id ? "true" : undefined}>{label}</a>
          ))}
        </div>
        <p className="gallery__count" role="status">{visible.length} designs</p>
        <div className="gallery__grid">
          {visible.map((item) => (
            <article className="gallery-card" key={item.id}>
              <img
                className="gallery-card__image"
                src={item.imageUrl}
                alt={item.alt}
                loading="lazy"
                decoding="async"
              />

              <div className="gallery-card__overlay">
                <p className="gallery-card__category">{item.category}</p>

                <h3 className="gallery-card__title">{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Gallery
