import { useState } from 'react'
import { site, waLink } from '../data/site.js'

const fmt = (value) => Number(value).toLocaleString('id-ID')

function SizeTable({ table }) {
  return (
    <div className="size-table-block">
      <h4>{table.title}</h4>
      <div className="size-table-wrap">
        <table className="size-table">
          <thead>
            <tr>
              <th scope="col">Ukuran</th>
              {table.columns.map((column) => (
                <th scope="col" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((value, index) => (
                  <td key={index}>{fmt(value)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function SizeGuide() {
  const { sizes } = site
  const [activeId, setActiveId] = useState(sizes.tabs[0].id)
  const tab = sizes.tabs.find((item) => item.id === activeId) || sizes.tabs[0]

  return (
    <section className="section sizes bg-charcoal" id="sizes">
      <div className="container">
        <div className="section-heading" data-reveal>
          <div>
            <p className="section-label">{sizes.label}</p>
            <h2 className="section-title">{sizes.title}</h2>
          </div>
          <p className="section-text heading-note">{sizes.description}</p>
        </div>

        <div className="product-filters" role="tablist" aria-label="Pilih jenis produk" data-reveal>
          {sizes.tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeId === item.id}
              className={`filter-btn ${activeId === item.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* key = id tab, supaya animasi muncul ulang tiap ganti tab */}
        <div className="size-panel" key={tab.id}>
          <div className="size-tables">
            {tab.tables.map((table) => (
              <SizeTable table={table} key={table.title} />
            ))}
          </div>

          {tab.showHowTo && (
            <div className="size-howto">
              {sizes.howTo.map((step) => (
                <div className="size-howto-card" key={step.title}>
                  <h4>Cara mengukur {step.title.toLowerCase()}</h4>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          )}

          {tab.notes.length > 0 && (
            <ul className="size-notes">
              {tab.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}

          {(tab.materials || tab.prices) && (
            <div className="size-extra">
              {tab.materials && (
                <div className="size-materials">
                  {tab.materials.map((group) => (
                    <div key={group.title}>
                      <h4>{group.title}</h4>
                      <div className="audience-chips">
                        {group.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab.prices && (
                <div className="size-prices">
                  <h4>{tab.prices.title}</h4>
                  <table className="price-table">
                    <tbody>
                      {tab.prices.rows.map((row) => (
                        <tr key={row.item}>
                          <td>{row.item}</td>
                          <td>Rp {fmt(row.price)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {tab.prices.note && <p className="price-note">{tab.prices.note}</p>}
                </div>
              )}
            </div>
          )}

          <div className="size-actions">
            <a
              className="btn btn-red"
              href={waLink(`Halo, saya ingin tanya ukuran/harga untuk ${tab.label}.`)}
              target="_blank"
              rel="noreferrer"
            >
              Tanya ukuran via WhatsApp <span aria-hidden="true">↗</span>
            </a>
            {tab.image && (
              <a className="size-original" href={tab.image} target="_blank" rel="noreferrer">
                Lihat size chart asli →
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}