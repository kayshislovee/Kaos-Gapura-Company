import { site } from '../data/site.js'

export default function Hero() {
  const { hero } = site

  return (
    <section className="hero" id="home">
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-inner">
        <div className="hero-copy">
          

          <h1 className="hero-title" data-reveal>
            <span>{hero.titleTop}</span>
            <br />
            <em>{hero.titleBottom}</em>
          </h1>

          <p className="hero-description" data-reveal>
            {hero.description}
          </p>

          <div className="hero-actions" data-reveal>
            <a className="btn btn-outline-dark" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <span aria-hidden="true">→</span>
            </a>
           <a
  className="btn btn-dark"
  href={hero.secondaryCta.href}
  {...(hero.secondaryCta.href.startsWith('http')
    ? { target: '_blank', rel: 'noreferrer' }
    : {})}
>
  {hero.secondaryCta.label}
</a>
          </div>
        </div>
      </div>

      
    </section>
  )
}
