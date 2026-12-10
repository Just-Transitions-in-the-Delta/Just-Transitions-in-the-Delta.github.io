import { focusRingInset } from './focusRing'

/**
 * Props for a box that scrolls sideways: keyboard users can tab to it and scroll it with the
 * arrow keys (WCAG 2.1.1), and screen readers hear what it holds. Spread onto the scrolling Box
 * and add `scrollRegionSx` to its sx.
 */
export const scrollRegionProps = (label: string) =>
  ({ tabIndex: 0, role: 'region', 'aria-label': label }) as const

/** The focus ring for a scroll region, drawn inside its edge since the box clips overflow. */
export const scrollRegionSx = { '&:focus-visible': focusRingInset } as const
