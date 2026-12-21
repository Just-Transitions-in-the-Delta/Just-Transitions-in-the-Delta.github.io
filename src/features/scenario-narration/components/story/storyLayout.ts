import { navigation } from '@/theme'

const narrativeAndMap = 'minmax(0, 1fr) minmax(320px, .9fr)'

/**
 * The story page's columns on large screens: narrative and map, with the section rail first
 * from xl up. From lg to xl the sections sit in a bar under the scenario tabs instead, so the
 * narrative keeps the rail's width.
 */
export const storyGridColumns = {
  xs: '1fr',
  lg: narrativeAndMap,
  xl: `${navigation.railColumn} ${narrativeAndMap}`,
} as const

/** The narrative's place in that grid, for content that spans the narrative and map. */
export const storyContentColumns = { lg: '1 / 3', xl: '2 / 4' } as const

/**
 * The narrative and map columns alone, for a page whose sections lay themselves out beside
 * the rail (Business as Usual): they line up with the story page's columns.
 */
export const storySectionColumns = { xs: 'minmax(0, 1fr)', lg: narrativeAndMap } as const
