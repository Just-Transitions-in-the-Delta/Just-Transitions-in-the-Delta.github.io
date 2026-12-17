import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { ScrollReveal } from '@/ui'
import { jtSpacing } from '@/theme'
import { sectionScrollMargin } from './pageFrame'

/** One section of a repository page: a heading, an optional intro, then its content. */
export default function PageSection({
  id,
  title,
  intro,
  children,
}: {
  id: string
  title: string
  intro?: ReactNode
  children: ReactNode
}) {
  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={`${id}-title`}
      sx={{
        scrollMarginTop: sectionScrollMargin,
        pt: { xs: jtSpacing.section.sm, md: jtSpacing.section.md },
      }}
    >
      <ScrollReveal sx={{ mb: jtSpacing.component.xl }}>
        <Typography id={`${id}-title`} variant="h2">
          {title}
        </Typography>
        {intro && (
          <Typography
            variant="body1"
            sx={{ mt: jtSpacing.component.md, maxWidth: '70ch', color: 'base.100' }}
          >
            {intro}
          </Typography>
        )}
      </ScrollReveal>
      {children}
    </Box>
  )
}
