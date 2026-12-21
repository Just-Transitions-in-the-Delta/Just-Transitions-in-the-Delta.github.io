import { Box, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { jtSpacing, navigation } from '@/theme'
import { storySectionColumns } from '../story/storyLayout'

/**
 * One section of the page, set like a chapter of the other scenarios' stories: a rule, the
 * title, then the text in the narrative column. Unlike theirs, the column beside it is
 * optional (`aside`), a section can also run across both columns (`wide`), and text on its own
 * fills both.
 */
export default function Chapter({
  id,
  title,
  aside,
  wide,
  children,
}: {
  id: string
  title: string
  /** Beside the text from lg up, below it on smaller screens. */
  aside?: ReactNode
  /** Under the text, across the narrative and aside columns. */
  wide?: ReactNode
  children?: ReactNode
}) {
  const rule = { borderTop: 1, borderColor: 'border.subtle' } as const
  return (
    <Box
      component="section"
      id={id}
      sx={{
        // Below the navbar, and from lg to xl the section bar under it
        scrollMarginTop: {
          xs: `${navigation.barHeight.xs}px`,
          md: `${navigation.barHeight.md}px`,
          lg: `${navigation.barHeight.md + navigation.sectionBarHeight}px`,
          xl: `${navigation.barHeight.md}px`,
        },
        display: 'grid',
        gridTemplateColumns: storySectionColumns,
        columnGap: jtSpacing.section.md,
        rowGap: jtSpacing.section.sm,
        alignItems: 'start',
        // Beside an aside the rule stops at the narrative column, as it does beside a story's map
        ...(!aside && rule),
      }}
    >
      <Box
        sx={{
          pt: jtSpacing.section.md,
          ...(aside && rule),
          // Text on its own, or a title with only wide content under it, takes both columns
          ...(!aside && !(wide && children) && { gridColumn: '1 / -1' }),
        }}
      >
        <Typography variant="h3" component="h2">
          {title}
        </Typography>
        {children && <Box sx={{ mt: jtSpacing.component.lg }}>{children}</Box>}
      </Box>
      {aside}
      {wide && <Box sx={{ gridColumn: '1 / -1', minWidth: 0 }}>{wide}</Box>}
    </Box>
  )
}
