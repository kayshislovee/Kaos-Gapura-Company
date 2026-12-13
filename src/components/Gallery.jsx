import { useEffect, useState } from 'react'
import { site } from '../data/site.js'

function Photo({ item }) {
  if (item.image) {
    return <img src={item.image} alt={`${item.project} — ${item.client}`} loading="lazy" draggable="false" />
  }
  return (
    <div className="gallery-placeholder">
      <span>{item.category}</span>
    </div>
  )
}

function MarqueeRow({ items, reverse = false, onOpen }) {
  // Ulang item supaya satu set cukup lebar menutupi layar, lalu gandakan untuk loop mulus
  const repeat = Math.ceil(8 / items.length)
  const base = Array.from({ length: repeat }, () => items).flat()

  const renderSet = (hidden) =>
    base.map((item, n) => (
      <button
        key={`${hidden ? 'b' : 'a'}-${n}`}
        type="button"
        className="gallery-card"
        onClick={() => onOpen(item.i)}
        tabIndex={hidden ? -1 : 0}
        aria-hidden={hidden || undefined}
      >
        <Photo item={item} />
        <span className="gallery-caption">
          <strong>{item.client}</strong>
          <small>{item.project}</small>
        </span>
      </button>
    ))

  return (
    <div className="gallery-row">
      <div
        className={`gallery-track ${reverse ? 'is-reverse' : ''}`}
        style={{ '--duration': `${base.length * 5}s` }}
      >
        {renderSet(false)}
        {renderSet(true)}
      </div>
    </div>
  )
}

export default function Gallery() {
  const { gallery } = site
  const items = gallery.items.map((item, i) => ({ ...item, i }))
  const [selected, setSelected] = useState(null)

  const close = () => setSelected(null)
  const prev = () => setSelected((c) => (c + items.length - 1) % items.length)
  const next = () => setSelected((c) => (c + 1) % items.length)

  useEffect(() => {
    if (selected === null) return

    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') prev()
      if (event.key === 'ArrowRight') next()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  if (!items.length) return null

  const clients = [...new Set(items.map((item) => item.client))]
  const current = selected !== null ? items[selected] : null

  return (
    <section className="section gallery bg-black" id="gallery">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="section-label">{gallery.label}</p>
            <h2 className="section-title">{gallery.title}</h2>
          </div>
          <p className="section-text heading-note">{gallery.description}</p>
        </div>
      </div>

      <div className="gallery-rows" data-reveal>
        <MarqueeRow items={items} onOpen={setSelected} />
        {items.length >= 4 && <MarqueeRow items={[...items].reverse()} reverse onOpen={setSelected} />}
      </div>

      <div className="container">
        <p className="gallery-hint">Arahkan kursor untuk menjeda · klik foto untuk memperbesar</p>
        <div className="gallery-clients desktop-only" data-reveal>
          <span>Pernah dipercaya oleh</span>
          <div className="audience-chips">
            {clients.map((client) => (
              <span key={client}>{client}</span>
            ))}
          </div>
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Foto proyek" onClick={close}>
          <div className="lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button className="lightbox-close" type="button" aria-label="Tutup" onClick={close}>
              ×
            </button>
            <div className="lightbox-media">
              <Photo item={current} />
            </div>
            <div className="lightbox-caption">
              <strong>{current.client}</strong>
              <span>{current.project}</span>
            </div>
            <button className="lightbox-nav is-prev" type="button" aria-label="Foto sebelumnya" onClick={prev}>
              ‹
            </button>
            <button className="lightbox-nav is-next" type="button" aria-label="Foto berikutnya" onClick={next}>
              ›
            </button>
          </div>
        </div>
      )}
    </section>
  )
}