import { site, waLink } from '../data/site.js'

export default function Process() {
  const { process } = site

  return (
    <section className="section process bg-red" id="process">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="section-label">{process.label}</p>
            <h2 className="section-title">{process.title}</h2>
          </div>
          <p className="section-text heading-note">{process.description}</p>
        </div>

        <ol className="process-grid">
          {process.steps.map((step, index) => (
            <li className="process-step" key={step.title} data-reveal>
              <span className="process-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="process-note">{step.note}</span>
            </li>
          ))}
        </ol>

        <div className="process-info" data-reveal>
          {process.info.map((item) => (
            <div className="process-info-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
          <a
            className="btn btn-outline-dark process-cta"
            href={waLink(site.whatsappGreeting)}
            target="_blank"
            rel="noreferrer"
          >
            {process.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}