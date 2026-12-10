import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_NAME = 'Just Transitions in the Delta'

/**
 * Names the browser tab after the page (WCAG 2.4.2): "Eco Machine · Just Transitions in the
 * Delta". The name is read from the page's own h1, so it never drifts from the heading. Lazy
 * pages render their h1 a moment later, so this watches the page until one appears.
 */
export default function DocumentTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (pathname === '/') {
      document.title = SITE_NAME
      return
    }
    const apply = () => {
      const heading = document.querySelector('main h1, h1')
      const text = heading?.textContent?.replace(/\s+/g, ' ').trim()
      if (!text) return false
      document.title = `${text} · ${SITE_NAME}`
      return true
    }
    if (apply()) return
    document.title = SITE_NAME
    const observer = new MutationObserver(() => {
      if (apply()) observer.disconnect()
    })
    observer.observe(document.body, { childList: true, subtree: true, characterData: true })
    const stop = window.setTimeout(() => observer.disconnect(), 10000)
    return () => {
      observer.disconnect()
      window.clearTimeout(stop)
    }
  }, [pathname])

  return null
}
