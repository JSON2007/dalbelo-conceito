import { CLIENT_CONFIG } from '../config/client'

export default function HeroScrubCanvas() {
  return (
    <section className="hero-scrub has-poster">
      <div className="hero-stage">
        <img
          className="hero-image"
          src={CLIENT_CONFIG.hero.fallbackPoster}
          alt="Ambiente arquitetônico com madeira natural"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-shade" />
        <div className="hero-copy content-width">
          <div className="hero-copy-inner">
            <p className="eyebrow light">{CLIENT_CONFIG.hero.eyebrow}</p>
            <h1>{CLIENT_CONFIG.hero.title}</h1>
          </div>
          <div className="hero-meta">
            <span className="md:hidden">Edição Arquitetônica</span>
            <span className="hidden md:inline">{CLIENT_CONFIG.hero.locationLine}</span>
            <span>{CLIENT_CONFIG.hero.instruction}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
