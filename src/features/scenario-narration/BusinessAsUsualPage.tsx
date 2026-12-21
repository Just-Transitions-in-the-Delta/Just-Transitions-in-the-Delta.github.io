// /scenarios/business-as-usual: the starting point the other futures are compared with, told
// from the project's Business as Usual board. It shares the scenario stories' hero, rail and
// columns, but it isn't one of the adaptation scenarios: it has no number, tabs or way on to
// the results, and only some sections have a map beside them. It ends back at choosing a future.
// Words live in src/content/businessAsUsual.ts.
import { Box, Container, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import { BAU_DESCRIPTION, BAU_HERO, BAU_NEXT } from '@/content/businessAsUsual'
import { baseline } from '@/content/scenarios'
import { jtSpacing, navigation } from '@/theme'
import { ActionButton, Footer, Navbar, NavRail, SectionBar } from '@/ui'
import { highlightPhrases } from '@/utils/highlightText'
import BaselineSection from './components/business-as-usual/BaselineSection'
import Chapter from './components/business-as-usual/Chapter'
import DriversSection from './components/business-as-usual/DriversSection'
import SalinityHistorySection from './components/business-as-usual/SalinityHistorySection'
import StrategiesSection from './components/business-as-usual/StrategiesSection'
import StoryHero from './components/story/StoryHero'

const heroScenario = { ...baseline, summary: BAU_HERO }

/** What this future looks like, its key sentence in primary blue as in the stories. */
function DescriptionSection({ id }: { id: string }) {
  return (
    <Chapter id={id} title={BAU_DESCRIPTION.title}>
      <Stack spacing={jtSpacing.gap.md}>
        {BAU_DESCRIPTION.paragraphs.map((paragraph) => (
          <Typography key={paragraph} variant="body1" sx={{ color: 'base.100' }}>
            {highlightPhrases(paragraph, [BAU_DESCRIPTION.highlight], (phrase, key) => (
              <Box component="strong" key={key} sx={{ color: 'secondary.main' }}>
                {phrase}
              </Box>
            ))}
          </Typography>
        ))}
      </Stack>
    </Chapter>
  )
}

/** The rail and section bar name each section by topic; its title is on the section itself. */
const sections = [
  { id: 'description', label: 'Motivation', Content: DescriptionSection },
  { id: 'baseline', label: 'Today’s baseline', Content: BaselineSection },
  { id: 'strategies', label: 'Strategies', Content: StrategiesSection },
  { id: 'salinity-over-time', label: 'Salinity over time', Content: SalinityHistorySection },
  { id: 'drivers-of-change', label: 'Drivers of change', Content: DriversSection },
]
const railItems = sections.map(({ id, label }) => ({ id, label }))

export default function BusinessAsUsualPage() {
  const theme = useTheme()
  const isLgUp = useMediaQuery(theme.breakpoints.up('lg'), { noSsr: true })
  const isXlUp = useMediaQuery(theme.breakpoints.up('xl'), { noSsr: true })

  return (
    <>
      <Navbar />
      <Box component="main" sx={{ bgcolor: 'base.800', color: 'common.white' }}>
        <StoryHero scenario={heroScenario} numbered={false} />
        {/* As on the story pages: from lg to xl the sections ride in a bar; from xl up they're a rail. */}
        {isLgUp && !isXlUp && <SectionBar sections={railItems} sticky />}

        <Container
          maxWidth={false}
          sx={{
            // The story pages' gutters
            width: { xs: 1, sm: '90dvw' },
            px: { xs: jtSpacing.component.md, sm: 0 },
            py: { xs: jtSpacing.section.lg, md: jtSpacing.section.xl },
          }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                xl: `${navigation.railColumn} minmax(0, 1fr)`,
              },
              gap: jtSpacing.section.md,
              alignItems: 'start',
            }}
          >
            {(isXlUp || !isLgUp) && (
              <NavRail variant="page" ariaLabel={`${baseline.title} sections`} items={railItems} />
            )}
            <Stack spacing={jtSpacing.section.lg} sx={{ minWidth: 0 }}>
              {sections.map(({ id, Content }) => (
                <Content key={id} id={id} />
              ))}
            </Stack>
          </Box>

          <Box sx={{ mt: jtSpacing.section.xl, display: 'flex', justifyContent: 'center' }}>
            <ActionButton {...BAU_NEXT} />
          </Box>
        </Container>
      </Box>
      <Footer />
    </>
  )
}
