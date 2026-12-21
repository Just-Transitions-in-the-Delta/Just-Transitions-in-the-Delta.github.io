// /scenarios/business-as-usual: the starting point the other futures are compared with, told
// from the project's Business as Usual board. It isn't one of the adaptation scenarios, so it
// has no number, tabs or way on to the results; it ends back at choosing a future.
// Words live in src/content/businessAsUsual.ts.
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { Box, Button, Container, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { BAU_DESCRIPTION, BAU_HERO, BAU_NEXT, BAU_QUESTIONS } from '@/content/businessAsUsual'
import { baseline } from '@/content/scenarios'
import { jtSpacing } from '@/theme'
import { ActionButton, Footer, Navbar, ScrollReveal, SectionHead } from '@/ui'
import { borderedPanelSx } from '@/ui/surfaceStyles'
import { assetUrl } from '@/utils/baseUrl'
import BaselineSection from './components/business-as-usual/BaselineSection'
import DriversSection from './components/business-as-usual/DriversSection'
import SalinityHistorySection from './components/business-as-usual/SalinityHistorySection'
import StrategiesSection from './components/business-as-usual/StrategiesSection'

/** The page's content column, matching the About us page. */
const contentWidth = { width: '90dvw', px: 0 } as const

/** The same height, shade and spacing as the other scenarios' hero, in this page's column. */
function Hero() {
  return (
    <Box
      component="header"
      id="overview"
      sx={(theme) => ({
        minHeight: { xs: 440, md: 560 },
        display: 'flex',
        alignItems: 'flex-end',
        py: { xs: jtSpacing.section.md, md: jtSpacing.section.lg },
        backgroundImage: `linear-gradient(90deg, ${theme.palette.translucent[900]}, ${theme.palette.translucent[600]}), url(${assetUrl(baseline.image)})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      })}
    >
      <Container maxWidth={false} sx={contentWidth}>
        <Button
          component={Link}
          to="/scenarios"
          startIcon={<ArrowBackIcon />}
          // Doubled class so it outweighs the button's own padding: the arrow lines up with the title
          sx={{ '&&': { px: 0 }, mb: jtSpacing.gap.md, color: 'base.100' }}
        >
          All scenarios
        </Button>
        <ScrollReveal>
          <Typography variant="h1" component="h1">
            {baseline.title}
          </Typography>
          <Typography
            variant="body1"
            component="p"
            sx={{ maxWidth: '60ch', mt: jtSpacing.gap.md, color: 'base.50' }}
          >
            {BAU_HERO}
          </Typography>
        </ScrollReveal>
      </Container>
    </Box>
  )
}

/** What this future looks like, beside the questions it raises. */
function Description() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 7fr) minmax(0, 5fr)' },
        gap: jtSpacing.section.md,
        alignItems: 'start',
      }}
    >
      <Box sx={{ maxWidth: jtSpacing.paragraphMaxWidth.default }}>
        <SectionHead title={BAU_DESCRIPTION.title} sx={{ mb: jtSpacing.component.lg }} />
        <Stack spacing={jtSpacing.gap.md}>
          {BAU_DESCRIPTION.paragraphs.map((paragraph) => (
            <Typography key={paragraph} variant="body1" sx={{ color: 'base.100' }}>
              {paragraph}
            </Typography>
          ))}
        </Stack>
      </Box>
      <Box sx={borderedPanelSx}>
        <Typography variant="h3" component="h2">
          {BAU_QUESTIONS.title}
        </Typography>
        <Stack
          component="ul"
          spacing={jtSpacing.component.md}
          sx={{ m: 0, mt: jtSpacing.component.md, p: 0, listStyle: 'none' }}
        >
          {BAU_QUESTIONS.questions.map((question) => (
            <Typography
              key={question}
              component="li"
              variant="body1"
              sx={{ pt: jtSpacing.component.md, borderTop: 1, borderColor: 'border.default' }}
            >
              {question}
            </Typography>
          ))}
        </Stack>
      </Box>
    </Box>
  )
}

const sections = [
  { id: 'description', Content: Description },
  { id: 'baseline', Content: BaselineSection },
  { id: 'strategies', Content: StrategiesSection },
  { id: 'salinity-over-time', Content: SalinityHistorySection },
  { id: 'drivers-of-change', Content: DriversSection },
]

export default function BusinessAsUsualPage() {
  return (
    <>
      <Navbar />
      <Box component="main" sx={{ bgcolor: 'base.700', color: 'common.white' }}>
        <Hero />
        {sections.map(({ id, Content }, index) => (
          <Box
            key={id}
            component="section"
            id={id}
            sx={{
              bgcolor: index % 2 ? 'base.700' : 'base.800',
              py: { xs: jtSpacing.section.md, md: jtSpacing.section.lg },
            }}
          >
            <Container maxWidth={false} sx={contentWidth}>
              <Content />
            </Container>
          </Box>
        ))}
        <Box sx={{ py: jtSpacing.section.md, display: 'flex', justifyContent: 'center' }}>
          <ActionButton {...BAU_NEXT} />
        </Box>
      </Box>
      <Footer />
    </>
  )
}
