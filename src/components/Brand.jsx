import { useState } from 'react'
import { site } from '../data/site.js'

// Ikon cadangan (dipakai kalau logo.png belum ada)
function GapuraMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <g fill="currentColor">
        <path d="M8 58V31h7v27zM49 58V31h7v27z" />
        <path d="M7 25h50v8H7z" />
        <path d="M10 25l6-8h32l6 8z" />
        <path d="M17 17l5-7h20l5 7z" />
        <path d="M24 10l4-5h8l4 5z" />
      </g>
    </svg>
  )
}

export default function Brand() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <span className="brand">
      {logoFailed ? (
        <GapuraMark />
      ) : (
        <img
          className="brand-logo"
          src="/images/logo.png"
          alt=""
          onError={() => setLogoFailed(true)}
        />
      )}
      <span className="brand-name">
        {site.brandTop}
        <small>{site.brandBottom}</small>
      </span>
    </span>
  )
}