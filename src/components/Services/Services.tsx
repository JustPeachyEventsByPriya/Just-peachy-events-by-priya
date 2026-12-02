import { workHref, type WorkCategory } from '../../data/workNavigation'
import ceremony from '../../assets/images/gallery/white-pillars.webp'
import reception from '../../assets/images/gallery/cream-lounge.webp'
import haldiMehendis from '../../assets/images/gallery/haldi-mehendis.webp'
import traditional from '../../assets/images/gallery/traditional-celebrations.webp'
import babyShower from '../../assets/images/gallery/baby-shower-service.webp'
import specialEvent from '../../assets/images/gallery/special-event.webp'
import './Services.css'

type Service = {
  title: string
  description: string
  image: string
  category: WorkCategory
  captionBelow?: boolean
}

const services: Service[] = [
  {
    title: 'Weddings',
    description:
      'Elegant decor thoughtfully designed around your ceremony, venue, and vision.',
    image: ceremony,
    category: "weddings",
  },
  {
    title: 'Receptions & Engagements',
    description:
      'Beautiful settings for engagements, receptions, and the celebrations surrounding your big day.',
    image: reception,
    category: "receptions",
  },
  {
    title: 'Haldi/Mehendis',
    description:
      'Colourful florals, layered draping, and traditional décor for Haldi and Mehendi celebrations.',
    image: haldiMehendis,
    category: "haldi-mehendis",
  },
  {
    title: 'Traditional Celebrations',
    description:
      'Meaningful decor for traditional ceremonies and culturally significant family celebrations.',
    image: traditional,
    category: "traditional",
    captionBelow: true,
  },
  {
    title: 'Baby Showers',
    description:
      'Warm and elegant settings for baby showers, seemantham, and welcoming a new beginning.',
    image: babyShower,
    category: "baby-showers",
    captionBelow: true,
  },
  {
    title: 'Corporate & Special Events',
    description:
      'Polished event styling for corporate gatherings, communions, and other special occasions.',
    image: specialEvent,
    category: "special-events",
  },
]

function Services() {
  return (
    <section
      className="services"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="services__container">
        <div className="services__intro">
          <p className="services__eyebrow">What We Create</p>

          <h2 id="services-title" className="services__title">
            Decor for every celebration
          </h2>

          <p className="services__description">
            From intimate gatherings to grand celebrations, we create
            thoughtfully designed spaces that feel personal to you.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service) => (
            <a
              className={service.captionBelow ? 'service-card service-card--caption-below' : 'service-card'}
              href={workHref(service.category)}
              key={service.title}
            >
              <img className="service-card__image" src={service.image} alt="" loading="lazy" decoding="async" />
              <div className="service-card__content">
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__description">{service.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
