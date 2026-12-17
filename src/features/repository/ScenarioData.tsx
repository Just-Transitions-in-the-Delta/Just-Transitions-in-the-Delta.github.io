// Repository page for the modeled data: what can be downloaded, how to use it, and which
// baseline each scenario is compared with.
import { Box, Stack, Typography } from '@mui/material'
import { ActionButton, ScrollReveal, TextLink, type NavRailItem } from '@/ui'
import { jtSpacing } from '@/theme'
import PageSection from './PageSection'
import RepoLayout from './RepoLayout'
import { BASELINE_PAIRS, DATA_LINKS, DATASETS } from './data/scenarioData'

const rail: NavRailItem[] = [
  { id: 'downloads', label: 'What you can download' },
  { id: 'ways-to-use', label: 'Two ways to use it' },
  { id: 'baselines', label: 'Which baseline to use' },
]

const pairSx = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
  gap: { xs: jtSpacing.gap.md, md: jtSpacing.gap.lg },
} as const

const cardSx = {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  p: jtSpacing.component.lg,
  bgcolor: 'surface',
  border: 1,
  borderColor: 'border.subtle',
  borderRadius: 1,
} as const

export default function ScenarioData() {
  return (
    <RepoLayout
      current="data"
      rail={rail}
      title={
        <>
          Scenario Modeling{' '}
          <Box component="span" sx={{ color: 'primary.main' }}>
            Data
          </Box>
        </>
      }
      lede="Download the model results behind this project: salinity, water temperature, water level and velocity, every 15 minutes at about 400 stations across the Bay and the Delta."
      heroActions={
        <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: 'wrap' }}>
          <ActionButton label="Open the data folder" href={DATA_LINKS.folder} />
          <ActionButton label="Read the guide" href={DATA_LINKS.guide} variant="outlined" />
        </Stack>
      }
    >
      <PageSection
        id="downloads"
        title="What you can download"
        intro="Each file holds one scenario and one measurement at every station, so you can download only what you need."
      >
        <Box sx={pairSx}>
          {DATASETS.map((dataset, index) => (
            <ScrollReveal key={dataset.title} delay={index * 0.08}>
              <Box sx={cardSx}>
                <Typography variant="h3" sx={{ color: 'primary.main' }}>
                  {dataset.title}
                </Typography>
                <Typography variant="body1" sx={{ mt: jtSpacing.gap.sm }}>
                  {dataset.body}
                </Typography>
                <Box component="dl" sx={{ m: 0, my: jtSpacing.component.lg }}>
                  {dataset.facts.map(([term, value]) => (
                    <Box
                      key={term}
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: '8.5rem minmax(0, 1fr)',
                        gap: jtSpacing.gap.sm,
                        py: jtSpacing.gap.sm,
                        borderTop: 1,
                        borderColor: 'border.default',
                      }}
                    >
                      <Typography component="dt" variant="body2" sx={{ color: 'base.200' }}>
                        {term}
                      </Typography>
                      <Typography component="dd" variant="body2" sx={{ m: 0 }}>
                        {value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ mt: 'auto' }}>
                  <ActionButton label="Open folder" href={dataset.href} variant="outlined" />
                </Box>
              </Box>
            </ScrollReveal>
          ))}
        </Box>
      </PageSection>

      <PageSection id="ways-to-use" title="Two ways to use it">
        <Box sx={pairSx}>
          <ScrollReveal>
            <Box sx={cardSx}>
              <Typography variant="h3">Download one file</Typography>
              <Typography variant="body1" sx={{ mt: jtSpacing.gap.sm, color: 'base.100' }}>
                Every file is a CSV that opens in Excel, R or Python. Most are 115 to 290 MB. The
                station list in each folder shows where the stations are and which evaluation
                criteria use them.
              </Typography>
            </Box>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <Box sx={cardSx}>
              <Typography variant="h3">Use the notebook</Typography>
              <Typography
                variant="body1"
                sx={{ mt: jtSpacing.gap.sm, mb: jtSpacing.component.md, color: 'base.100' }}
              >
                Choose scenarios, stations by criterion, dates, and daily or monthly means from
                menus, then download a smaller file. It runs on your computer and needs Python and
                the data files you want to use.
              </Typography>
              <Box sx={{ mt: 'auto' }}>
                <TextLink label="Get the notebook" href={DATA_LINKS.notebook} />
              </Box>
            </Box>
          </ScrollReveal>
        </Box>
      </PageSection>

      <PageSection
        id="baselines"
        title="Compare each scenario with its own baseline"
        intro="The scenarios were modeled in three groups, each with its own baseline. For a sea level rise file, use the sea level rise version of the same baseline."
      >
        <Box
          component="table"
          sx={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', mb: 4 }}
        >
          <thead>
            <tr>
              {['Scenarios', 'Compare with'].map((head) => (
                <Box
                  key={head}
                  component="th"
                  scope="col"
                  sx={{ typography: 'columnHead', pb: jtSpacing.gap.sm, pr: jtSpacing.gap.md }}
                >
                  {head}
                </Box>
              ))}
            </tr>
          </thead>
          <tbody>
            {BASELINE_PAIRS.map((pair) => (
              <Box
                component="tr"
                key={pair.baseline}
                sx={{ borderTop: 1, borderColor: 'border.strong' }}
              >
                <Box
                  component="td"
                  sx={{
                    typography: 'body1',
                    py: jtSpacing.component.md,
                    pr: jtSpacing.gap.md,
                    verticalAlign: 'top',
                  }}
                >
                  {pair.scenarios}
                </Box>
                <Box
                  component="td"
                  sx={{
                    typography: 'cardTitle',
                    py: jtSpacing.component.md,
                    verticalAlign: 'top',
                  }}
                >
                  {pair.baseline}
                </Box>
              </Box>
            ))}
          </tbody>
        </Box>
        <TextLink label="How scenarios are modeled" href="/scenarios/modeling/method" />
      </PageSection>
    </RepoLayout>
  )
}
