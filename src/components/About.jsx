import { site } from '../data/site.js'

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m4 10.5 4 4 8-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function About() {
  const { about } = site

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

          <div className="about-audience" data-reveal>
            <h3>{about.audience.title}</h3>
            <div className="audience-chips">
              {about.audience.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="about-aside" data-reveal>
          {about.image ? (
            <img className="about-photo" src={about.image} alt="Workshop Kaos Gapura Merah Putih" loading="lazy" />
          ) : (
            <span className="aside-mark" aria-hidden="true">MP</span>
          )}
          <span className="aside-note">{about.badge}</span>
        </div>
      </div>

      <div className="container about-extra">
        <div className="about-values">
          {about.values.map((value) => (
            <article className="value-card" key={value.title} data-reveal>
              <h4>{value.title}</h4>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}