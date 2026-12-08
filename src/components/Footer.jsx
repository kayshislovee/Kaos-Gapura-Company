import Brand from './Brand.jsx'
import { site } from '../data/site.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <a href="#home" aria-label={site.brandFull}>
            <Brand />
          </a>
          <p>{site.footer.note}</p>
        </div>

        <div className="footer-column">
          <h3>Navigasi</h3>
          {site.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="footer-column">
          <h3>Ikuti Kami</h3>
          {site.footer.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          ))}
        </div>

        <div className="footer-column">
          <h3>Kontak</h3>
          {site.contact.details.slice(0, 2).map((detail) => (
            <a key={detail.label} href={detail.href}>
              {detail.value}
            </a>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} {site.brandFull}. Hak cipta dilindungi.
        </span>
       <span>{site.footer.tagline}</span>
      </div>
    </footer>
  )
}
