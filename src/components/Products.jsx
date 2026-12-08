import { useState } from 'react'
import { site, waLink } from '../data/site.js'

export default function Products() {
  const { products } = site
  const [active, setActive] = useState(products.filters[0])

  const items =
    active === products.filters[0]
      ? products.items
      : products.items.filter((item) => item.category === active)

  return (
    <section className="section products" id="products">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="section-label">{products.label}</p>
            <h2 className="section-title">{products.title}</h2>
          </div>
          <p className="section-text heading-note">{products.description}</p>
        </div>

        <div className="product-filters" role="tablist" aria-label="Filter kategori produk" data-reveal>
          {products.filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active === filter}
              className={`filter-btn ${active === filter ? 'is-active' : ''}`}
              onClick={() => setActive(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Kartu tidak memakai data-reveal karena daftar berubah saat filter diganti;
            animasi muncul dilakukan lewat CSS (card-in). */}
        <div className="product-grid">
          {items.map((item, index) => (
            <article className={`product-card tone-${item.tone}`} key={item.name}>
              <div className="product-image" aria-hidden={item.image ? undefined : 'true'}>
                <span className="product-index">0{index + 1}</span>
                {item.image ? (
                  <img className="product-photo" src={item.image} alt={item.name} loading="lazy" />
                ) : (
                  <span className={`product-shape shape-${item.shape || 'shirt'}`} />
                )}
                <span className="product-category-tag">{item.badge}</span>
              </div>
              <div className="product-body">
                <p className="product-category">{item.category}</p>
                <h3>{item.name}</h3>
                <p className="product-description">{item.description}</p>
                <div className="product-footer">
                  <span>{item.meta}</span>
                  <a
                    href={waLink(`Halo, saya tertarik dengan ${item.name}. Boleh tanya detailnya?`)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Tanya tentang ${item.name} via WhatsApp`}
                  >
                    Tanya →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}