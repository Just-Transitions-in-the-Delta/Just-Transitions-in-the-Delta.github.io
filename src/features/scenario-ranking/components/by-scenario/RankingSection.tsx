import { Box, Container, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { jtSpacing, navigation } from '@/theme'
import { railSx } from '../rankingLayout'

export default function RankingSection({
  sectionId,
  eyebrow,
  title,
  introduction,
  introductionMedia,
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
  /** A figure the introduction wraps around: beside it from sm, after it on phones. */
  introductionMedia?: ReactNode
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
              <Box
                sx={{
                  display: {
                    xs: 'flex',
                    sm: 'flow-root',
                    md: introductionMedia ? 'grid' : 'block',
                  },
                  flexDirection: 'column',
                  gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 4fr)',
                  alignItems: 'start',
                  gap: { xs: jtSpacing.gap.lg, md: jtSpacing.section.md },
                }}
              >
                {introductionMedia && (
                  <Box
                    sx={{
                      order: { xs: 1, md: 0 },
                      gridColumn: 2,
                      gridRow: 1,
                      float: { sm: 'right', md: 'none' },
                      width: { sm: '45%', md: 'auto' },
                      ml: { sm: jtSpacing.gap.xl, md: 0 },
                      mb: { sm: jtSpacing.gap.md, md: 0 },
                    }}
                  >
                    {introductionMedia}
                  </Box>
                )}
                {/* Plain blocks, not a Stack, so the paragraphs can wrap around the floated figure. */}
                <Box
                  sx={{
                    color: 'base.100',
                    maxWidth: introductionMedia
                      ? { md: jtSpacing.paragraphMaxWidth.default }
                      : jtSpacing.paragraphMaxWidth.default,
                    '& > p + p': { mt: jtSpacing.gap.md },
                  }}
                >
                  {[introduction].flat().map((paragraph, index) => (
                    <Typography key={index} variant="body1" sx={{ color: 'inherit' }}>
                      {paragraph}
                    </Typography>
                  ))}
                </Box>
              </Box>
            )}
          </Stack>
          <Box sx={{ minWidth: 0 }}>{children}</Box>
        </Stack>
      </Container>
    </Box>
  )
}
