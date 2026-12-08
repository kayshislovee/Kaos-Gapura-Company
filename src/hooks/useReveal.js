import { useEffect } from 'react'

/**
 * Menambahkan kelas `is-visible` pada elemen [data-reveal]
 * ketika posisinya masuk/melampaui area viewport.
 *
 * Memakai pemeriksaan posisi pada scroll (bukan hanya IntersectionObserver)
 * agar konten tetap muncul walau pengguna menggulir dengan cepat atau
 * melompat lewat anchor link.
 */
export function useReveal() {
  useEffect(() => {
    const elements = [...document.querySelectorAll('[data-reveal]')]

    if (!elements.length) return

    const revealInView = () => {
      const viewportBottom = window.innerHeight - 40

      elements.forEach((el) => {
        if (el.classList.contains('is-visible')) return
        if (el.getBoundingClientRect().top < viewportBottom) {
          el.classList.add('is-visible')
        }
      })
    }

    revealInView()

    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        revealInView()
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
}
