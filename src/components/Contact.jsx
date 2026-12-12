import { useState } from 'react'
import { site, waLink } from '../data/site.js'

const emptyForm = { name: '', email: '', topic: '', message: '' }

export default function Contact() {
  const { contact } = site
  const [form, setForm] = useState(emptyForm)
  const [sent, setSent] = useState(false)

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setSent(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    // Kirim lewat WhatsApp: pesan otomatis terisi dari isi form.
    const lines = [
      'Halo Kaos Gapura Merah Putih, saya ingin bertanya/memesan.',
      '',
      `Nama: ${form.name}`,
      form.email ? `Email: ${form.email}` : null,
      `Kebutuhan: ${form.topic}`,
      '',
      form.message,
    ].filter((line) => line !== null)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener,noreferrer')
    setSent(true)
    setForm(emptyForm)
  }

  return (
<section className="section contact bg-charcoal has-image flip-image" id="contact">
        <div className="container contact-grid">
        <div className="contact-copy">
          <p className="section-label" data-reveal>
            {contact.label}
          </p>
          <h2 className="section-title" data-reveal>
            {contact.title}
          </h2>
          <p className="section-text" data-reveal>
            {contact.description}
          </p>

          <div className="contact-details" data-reveal>
            {contact.details.map((detail) => (
              <div className="contact-detail" key={detail.label}>
                <span className="detail-label">{detail.label}</span>
                {detail.href ? (
                  <a href={detail.href}>{detail.value}</a>
                ) : (
                  <span className="detail-value">{detail.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} data-reveal>
          <div className="form-row">
            <label>
              <span>Nama</span>
              <input
                type="text"
                name="name"
                placeholder="Nama kamu"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="Opsional"
                value={form.email}
                onChange={handleChange}
              />
            </label>
          </div>

          <label>
            <span>Jenis kebutuhan</span>
            <select name="topic" value={form.topic} onChange={handleChange} required>
              <option value="" disabled>
                Pilih salah satu
              </option>
              {contact.topics.map((topic) => (
                <option key={topic.value} value={topic.value}>
                  {topic.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            <span>Pesan</span>
            <textarea
              name="message"
              rows="4"
              placeholder="Ceritakan sedikit tentang kebutuhanmu..."
              value={form.message}
              onChange={handleChange}
              required
            />
          </label>

          <button className="btn btn-red submit-button" type="submit">
            Kirim via WhatsApp <span aria-hidden="true">↗</span>
          </button>

          {sent && (
            <p className="form-note" role="status">
              WhatsApp dibuka dengan pesanmu. Tekan kirim di WhatsApp untuk menyelesaikan. Kalau tidak
              terbuka, hubungi kami langsung lewat nomor di samping.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}