import heroSmall from '../../assets/images/hero/reception-stage-960.webp'
import heroLarge from '../../assets/images/hero/reception-stage-1920.webp'
import { workHref } from '../../data/workNavigation'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero__image"
        src={heroLarge}
        srcSet={`${heroSmall} 960w, ${heroLarge} 1920w`}
        sizes="100vw"
        fetchPriority="high"
        alt="Elegant event decor by Just Peachy Events"
      />

      <div className="hero__overlay" />

      <div className="hero__content">
        <p className="hero__eyebrow">Elegant Event Decor</p>

        <h1 id="hero-title" className="hero__title">
  Beautifully Designed.
  <br />
  Uniquely Yours.
</h1>

        <p className="hero__description">
          Thoughtfully designed decor for life's most memorable celebrations.
        </p>

        <div className="hero__actions">
          <a className="hero__button hero__button--primary" href={workHref()}>
            Explore Our Work
          </a>

          <a className="hero__button hero__button--secondary" href="#contact">
            Get a Quote
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
