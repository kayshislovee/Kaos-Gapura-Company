import { useEffect, useState } from 'react'
import Brand from './Brand.jsx'
import { site, waLink } from '../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" onClick={closeMenu} aria-label={site.brandFull}>
          <Brand />
        </a>

        <nav className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Navigasi utama">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a
  className="btn btn-red nav-cta"
  href={waLink(site.whatsappGreeting)}
  target="_blank"
  rel="noreferrer"
  onClick={closeMenu}
>
  Pesan via WA
</a>
        </nav>

        <button
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          type="button"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
