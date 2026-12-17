// Measures the repository pages share, so their tabs, hero and body line up at every width.
import { jtSpacing, navigation } from '@/theme'

/**
 * The content column: the scenario stories' gutter on phones, then 90% wide with the inset the
 * Background and evaluation pages and the section bar have.
 */
export const pageFrameSx = {
  width: { xs: 1, sm: '90dvw' },
  px: { xs: jtSpacing.component.md, sm: jtSpacing.gap.lg },
} as const

/** The hero's id: the dock starts there, before the first section. */
export const HERO_ID = 'top'

/** Where a section lands when linked to: below the navbar and, from lg up, the tabs (and bar). */
export const sectionScrollMargin = {
  xs: `${navigation.barHeight.xs + 16}px`,
  md: `${navigation.barHeight.md + 16}px`,
  lg: `${navigation.pageRailTop + navigation.sectionBarHeight}px`,
  xl: `${navigation.pageRailTop}px`,
} as const
