import { site } from '../data/site.js'

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m4 10.5 4 4 8-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function About() {
  const { about, hero } = site

  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-copy">
          <p className="section-label" data-reveal>
            {about.label}
          </p>
          <h2 className="section-title" data-reveal>
            {about.title}
          </h2>

          {about.paragraphs.map((paragraph) => (
            <p className="section-text" key={paragraph} data-reveal>
              {paragraph}
            </p>
          ))}

          <ul className="feature-list" data-reveal>
            {about.features.map((feature) => (
              <li key={feature}>
                <span className="feature-icon">
                  <CheckIcon />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="about-stats" data-reveal>
            {hero.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-aside" data-reveal aria-hidden="true">
          <span className="aside-mark">MP</span>
          <span className="aside-note">{about.badge}</span>
        </div>
      </div>
    </section>
  )
}
