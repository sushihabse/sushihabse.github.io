import { useEffect, useRef, type MouseEvent, type RefObject } from 'react'
import { useLocation, useNavigate } from 'react-router'

export function sectionScrollTop(sectionTop: number, scrollY: number, headerHeight: number, maxScroll: number) {
  return Math.max(0, Math.min(maxScroll, sectionTop + scrollY - headerHeight - 12))
}

export function useSectionNavigation(header: RefObject<HTMLElement | null>, closeMenu: () => void) {
  const location = useLocation()
  const navigate = useNavigate()
  const cancel = useRef<() => void>(() => {})
  const scroll = useRef<(hash: string) => void>(() => {})

  useEffect(() => {
    scroll.current = hash => {
      cancel.current()
      const target = document.getElementById(hash.slice(1))
      if (!target || !hash.startsWith('#pf-')) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
      let frame = 0
      let effect: Animation | undefined
      let cancelled = false
      const stop = () => {
        cancelled = true
        cancelAnimationFrame(frame)
        effect?.cancel()
        window.removeEventListener('wheel', stop)
        window.removeEventListener('touchstart', stop)
        window.removeEventListener('keydown', stop)
      }
      cancel.current = stop
      window.addEventListener('wheel', stop, { passive: true })
      window.addEventListener('touchstart', stop, { passive: true })
      window.addEventListener('keydown', stop)
      // Measure after the mobile menu has closed and the layout has settled.
      frame = requestAnimationFrame(() => {
        if (cancelled) return
        const start = window.scrollY
        const destination = () => sectionScrollTop(target.getBoundingClientRect().top, window.scrollY,
          header.current?.getBoundingClientRect().height ?? 80,
          Math.max(0, document.documentElement.scrollHeight - window.innerHeight))
        const end = destination()
        const duration = reduced.matches ? 0 : Math.min(750, 350 + Math.abs(end - start) * .08)
        const began = performance.now()
        const tick = (now: number) => {
          if (cancelled) return
          const progress = duration === 0 || reduced.matches ? 1 : Math.min(1, (now - began) / duration)
          const eased = 1 - Math.pow(1 - progress, 3)
          // Instant per-frame positioning avoids a second CSS/native smooth scroll.
          window.scrollTo({ top: start + (end - start) * eased, behavior: 'instant' })
          if (progress < 1) { frame = requestAnimationFrame(tick); return }
          window.scrollTo({ top: destination(), behavior: 'instant' })
          target.focus({ preventScroll: true })
          if (!reduced.matches && target.animate) {
            effect = target.animate([
              { translate: '0 0' }, { translate: '0 -3px', offset: .35 },
              { translate: '0 1px', offset: .7 }, { translate: '0 0' },
            ], { duration: 420, easing: 'ease-in-out' })
            effect.onfinish = stop
          } else stop()
        }
        frame = requestAnimationFrame(tick)
      })
    }
    return () => cancel.current()
  }, [header])

  useEffect(() => {
    if (location.hash.startsWith('#pf-')) scroll.current(location.hash)
    return () => cancel.current()
  }, [location.hash])

  return (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = event.target instanceof Element ? event.target.closest('a') : null
    const hash = anchor?.getAttribute('href')
    if (!hash?.startsWith('#pf-') || !document.getElementById(hash.slice(1))) return
    event.preventDefault()
    closeMenu()
    if (location.hash === hash) scroll.current(hash)
    else navigate({ pathname: location.pathname, search: location.search, hash }, { preventScrollReset: true })
  }
}
