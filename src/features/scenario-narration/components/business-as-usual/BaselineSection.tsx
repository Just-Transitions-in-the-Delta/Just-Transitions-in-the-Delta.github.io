import { Box, Stack, Typography } from '@mui/material'
import { BAU_BASELINE } from '@/content/businessAsUsual'
import { jtSpacing, navigation } from '@/theme'
import { SectionHead } from '@/ui'
import BaselineMap from './BaselineMap'
import MapMark from './MapMark'
import WhenNear from './WhenNear'

/** The gap above and below the pinned map, in px. */
const mapGap = 24
const mapTop = navigation.barHeight.md + mapGap

/** How salinity is watched today: each kind of station, with its mark, beside the map. */
export default function BaselineSection() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 5fr) minmax(0, 7fr)' },
        gap: { xs: jtSpacing.section.sm, lg: jtSpacing.section.md },
        alignItems: 'start',
      }}
    >
      <Box>
        <SectionHead title={BAU_BASELINE.title} sx={{ mb: jtSpacing.component.lg }} />
        <Typography variant="body1" sx={{ color: 'base.100' }}>
          {BAU_BASELINE.intro}
        </Typography>
        <Stack spacing={jtSpacing.component.lg} sx={{ mt: jtSpacing.section.sm }}>
          {BAU_BASELINE.entries.map((entry) => (
            <Box key={entry.title}>
              <Stack direction="row" spacing={jtSpacing.gap.sm} sx={{ alignItems: 'center' }}>
                {entry.mark && <MapMark mark={entry.mark} />}
                <Typography variant="cardTitle" component="h3">
                  {entry.title}
                </Typography>
              </Stack>
              <Typography variant="body1" sx={{ mt: jtSpacing.gap.sm, color: 'base.100' }}>
                {entry.text}
              </Typography>
            </Box>
          ))}
        </Stack>
        <Stack
          component="ul"
          direction="row"
          useFlexGap
          sx={{
            m: 0,
            mt: jtSpacing.component.md,
            p: 0,
            listStyle: 'none',
            flexWrap: 'wrap',
            columnGap: jtSpacing.gap.lg,
            rowGap: jtSpacing.gap.sm,
          }}
        >
          {BAU_BASELINE.uses.map(({ label, mark }) => (
            <Stack
              key={mark}
              component="li"
              direction="row"
              spacing={jtSpacing.gap.xs}
              sx={{ alignItems: 'center' }}
            >
              <MapMark mark={mark} />
              <Typography variant="body2" component="span">
                {label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
      <WhenNear
        label="Map of salinity and water quality stations in the Delta"
        sx={{
          height: { xs: 480, lg: `calc(100dvh - ${mapTop + mapGap}px)` },
          position: { xs: 'relative', lg: 'sticky' },
          top: { lg: mapTop },
        }}
      >
        <BaselineMap />
      </WhenNear>
    </Box>
  )
}
