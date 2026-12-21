import { Box, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { BAU_SALINITY } from '@/content/businessAsUsual'
import { jtSpacing, map } from '@/theme'
import { ScrollReveal, SectionHead } from '@/ui'
import EstuaryFigure from './EstuaryFigure'
import IntrusionMap from './IntrusionMap'
import WhenNear from './WhenNear'

const { preColonial, eras } = BAU_SALINITY

/** One line of a figure's key: its mark, then what it stands for. */
function KeyLine({ mark, children }: { mark: ReactNode; children: ReactNode }) {
  return (
    <Stack direction="row" spacing={jtSpacing.gap.sm} sx={{ alignItems: 'center' }}>
      <Box aria-hidden sx={{ width: 28, flex: 'none', display: 'grid', placeItems: 'center' }}>
        {mark}
      </Box>
      <Typography variant="body2" component="span" sx={{ color: 'base.100' }}>
        {children}
      </Typography>
    </Stack>
  )
}

/** The dashed stroke the figure draws moving water with. */
const flowMark = (
  <Box
    sx={(theme) => ({
      width: 26,
      height: 10,
      background: `repeating-linear-gradient(90deg, ${theme.palette.common.white} 0 3px, transparent 3px 7px)`,
    })}
  />
)

const zoneMark = (
  <Box
    sx={{ width: 20, height: 20, border: 1.5, borderColor: 'common.white', borderRadius: '50%' }}
  />
)

/** The estuary before settlement, then how far salt reached in the two eras since. */
export default function SalinityHistorySection() {
  return (
    <>
      <SectionHead title={BAU_SALINITY.title} sx={{ mb: jtSpacing.section.sm }} />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' },
          gap: jtSpacing.section.md,
          alignItems: 'center',
        }}
      >
        <Box>
          <Typography variant="h3">{preColonial.title}</Typography>
          <Typography variant="body1" sx={{ mt: jtSpacing.component.md, color: 'base.100' }}>
            {preColonial.text}
          </Typography>
          <Stack spacing={jtSpacing.gap.sm} sx={{ mt: jtSpacing.component.lg }}>
            <KeyLine mark={flowMark}>{preColonial.key.flow}</KeyLine>
            <KeyLine mark={zoneMark}>{preColonial.key.zone}</KeyLine>
          </Stack>
        </Box>
        <EstuaryFigure label={preColonial.figureLabel} />
      </Box>

      <Box
        sx={{
          mt: jtSpacing.section.md,
          display: 'grid',
          gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
          gap: jtSpacing.section.md,
        }}
      >
        {eras.map(({ era, title, key, text }) => (
          <ScrollReveal key={era}>
            <WhenNear label={`Map of the Delta: ${key}`} sx={{ height: { xs: 340, md: 460 } }}>
              <IntrusionMap era={era} />
            </WhenNear>
            <Box sx={{ mt: jtSpacing.component.sm }}>
              <KeyLine
                mark={
                  <Box sx={{ width: 26, height: 3, bgcolor: map.scenarios.businessAsUsual[era] }} />
                }
              >
                {key}
              </KeyLine>
            </Box>
            <Typography variant="h3" sx={{ mt: jtSpacing.component.lg }}>
              {title}
            </Typography>
            <Typography variant="body1" sx={{ mt: jtSpacing.component.md, color: 'base.100' }}>
              {text}
            </Typography>
          </ScrollReveal>
        ))}
      </Box>
    </>
  )
}
