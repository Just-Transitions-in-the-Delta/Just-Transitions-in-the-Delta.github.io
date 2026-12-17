import { Box, Container, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { jtSpacing, navigation } from '@/theme'
import { railSx } from '../rankingLayout'

export default function RankingSection({
  sectionId,
  eyebrow,
  title,
  introduction,
  background,
  singleLineTitle = false,
  titleComponent = 'h2',
  children,
}: {
  sectionId: string
  eyebrow?: string
  title: ReactNode
  /** One paragraph, or a list of them. */
  introduction?: string | ReactNode[]
  background: 'base.700' | 'base.800'
  singleLineTitle?: boolean
  /** 'h1' where the section opens a page that has no banner. */
  titleComponent?: 'h1' | 'h2'
  children: ReactNode
}) {
  return (
    <Box
      component="section"
      id={sectionId}
      aria-labelledby={`${sectionId}-title`}
      sx={{
        bgcolor: background,
        borderBottom: 1,
        borderColor: 'border.default',
        scrollMarginTop: navigation.barHeight,
      }}
    >
      <Container
        maxWidth={false}
        sx={{ ...railSx, py: { xs: jtSpacing.section.lg, md: jtSpacing.section.xl } }}
      >
        <Stack spacing={{ xs: jtSpacing.section.sm, md: jtSpacing.section.md }}>
          <Stack
            spacing={jtSpacing.gap.lg}
            sx={{ maxWidth: singleLineTitle ? 'none' : jtSpacing.layout.reading.width }}
          >
            {eyebrow && <Typography variant="eyebrow">{eyebrow}</Typography>}
            <Typography
              id={`${sectionId}-title`}
              variant="h2"
              component={titleComponent}
              sx={{ whiteSpace: { md: singleLineTitle ? 'nowrap' : 'normal' } }}
            >
              {title}
            </Typography>
            {introduction && (
              <Stack
                spacing={jtSpacing.gap.md}
                sx={{ color: 'base.100', maxWidth: jtSpacing.paragraphMaxWidth.default }}
              >
                {[introduction].flat().map((paragraph, index) => (
                  <Typography key={index} variant="body1" sx={{ color: 'inherit' }}>
                    {paragraph}
                  </Typography>
                ))}
              </Stack>
            )}
          </Stack>
          <Box sx={{ minWidth: 0 }}>{children}</Box>
        </Stack>
      </Container>
    </Box>
  )
}
