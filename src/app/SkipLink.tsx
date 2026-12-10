import { Box } from '@mui/material'
import type { MouseEvent } from 'react'
import { focusRing } from '@/ui/focusRing'

/**
 * "Skip to main content" (WCAG 2.4.1): the first tab stop on every page, hidden until it has
 * keyboard focus. It moves focus to the page's <main> without changing the URL.
 */
export default function SkipLink() {
  const skip = (event: MouseEvent<HTMLAnchorElement>) => {
    const main = document.querySelector('main')
    if (!main) return
    event.preventDefault()
    if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1')
    main.focus()
    main.scrollIntoView()
  }

  return (
    <Box
      component="a"
      href="#main"
      onClick={skip}
      sx={{
        position: 'fixed',
        zIndex: 'tooltip',
        top: 8,
        left: 8,
        px: 2,
        py: 1,
        borderRadius: 1,
        typography: 'navigationLabel',
        bgcolor: 'primary.main',
        color: 'common.black',
        transform: 'translateY(-200%)',
        '&:focus-visible': { transform: 'none', ...focusRing },
        '&:focus': { transform: 'none' },
      }}
    >
      Skip to main content
    </Box>
  )
}
