import { Box, Stack, Typography } from '@mui/material'
import { BAU_DRIVERS } from '@/content/businessAsUsual'
import { chart, jtSpacing } from '@/theme'
import { ScrollReveal, SectionHead } from '@/ui'
import { assetUrl } from '@/utils/baseUrl'

const { reclamation, subsidence, climate } = BAU_DRIVERS
type Landscape = (typeof reclamation.landscapes)[number]

/** One landscape map with its land cover as a stacked bar and a key. */
function LandscapeFigure({ landscape }: { landscape: Landscape }) {
  return (
    <Box component="figure" sx={{ m: 0 }}>
      <Typography variant="chartTitle" component="figcaption">
        {landscape.title}
      </Typography>
      <Box
        component="img"
        src={assetUrl(landscape.image)}
        alt={`${landscape.title} map of the Delta`}
        loading="lazy"
        sx={{
          display: 'block',
          width: 1,
          height: { xs: 320, md: 520 },
          objectFit: 'contain',
          my: jtSpacing.component.md,
        }}
      />
      <Box aria-hidden sx={{ display: 'flex', gap: '2px', height: 16 }}>
        {landscape.shares.map(({ cover, percent }) => (
          <Box key={cover} sx={{ flex: percent, bgcolor: chart.landCover[cover] }} />
        ))}
      </Box>
      <Stack
        component="ul"
        spacing={jtSpacing.gap.xs}
        sx={{ m: 0, mt: jtSpacing.component.sm, p: 0, listStyle: 'none' }}
      >
        {landscape.shares.map(({ cover, label, percent }) => (
          <Stack
            key={cover}
            component="li"
            direction="row"
            spacing={jtSpacing.gap.sm}
            sx={{ alignItems: 'center' }}
          >
            <Box
              aria-hidden
              sx={{ width: 12, height: 12, flex: 'none', bgcolor: chart.landCover[cover] }}
            />
            <Typography variant="body2" component="span">
              {label}, {percent}%
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  )
}

/** The tallest column's height, in px. */
const columnHeight = 168

/** Acres reclaimed each decade, one column a decade with its value on top. */
function ReclaimedAcres() {
  const { title, unit, decades } = reclamation.acres
  const most = Math.max(...decades.map(({ value }) => value))
  return (
    <Box component="figure" sx={{ m: 0, mt: jtSpacing.section.sm }}>
      <Box component="figcaption">
        <Typography variant="chartTitle" component="p">
          {title}
        </Typography>
        <Typography variant="chartUnit" component="p" sx={{ color: 'base.200' }}>
          {unit}
        </Typography>
      </Box>
      <Box
        component="ul"
        sx={{
          m: 0,
          mt: jtSpacing.component.md,
          p: 0,
          listStyle: 'none',
          display: 'grid',
          gridTemplateColumns: `repeat(${decades.length}, minmax(0, 1fr))`,
          alignItems: 'end',
        }}
      >
        {decades.map(({ label, value }) => (
          <Stack key={label} component="li" sx={{ alignItems: 'center' }}>
            <Typography variant="chartValueLarge" component="span" sx={{ mb: jtSpacing.gap.xs }}>
              {value}
            </Typography>
            <Box
              aria-hidden
              sx={{
                width: '64%',
                maxWidth: 44,
                height: (value / most) * columnHeight,
                bgcolor: chart.series.highlight,
                borderRadius: '3px 3px 0 0',
              }}
            />
            <Typography
              variant="captionSmall"
              component="span"
              sx={{
                width: 1,
                pt: jtSpacing.gap.xs,
                borderTop: 1,
                borderColor: 'border.strong',
                textAlign: 'center',
              }}
            >
              {label}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  )
}

/** The sunken land map with its elevation scale, beside why it sinks. */
function Subsidence() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' },
        gap: jtSpacing.section.md,
        alignItems: 'center',
      }}
    >
      <Box sx={{ order: { lg: 2 } }}>
        <Typography variant="h3">{subsidence.title}</Typography>
        <Typography variant="body1" sx={{ mt: jtSpacing.component.md, color: 'base.100' }}>
          {subsidence.text}
        </Typography>
      </Box>
      <Box component="figure" sx={{ m: 0 }}>
        <Box
          component="img"
          src={assetUrl(subsidence.image)}
          alt="Map of land elevation in the Delta, lowest on the central islands"
          loading="lazy"
          sx={{ display: 'block', width: 1, maxHeight: 560, objectFit: 'contain' }}
        />
        <Box component="figcaption" sx={{ maxWidth: 360, mx: 'auto', mt: jtSpacing.component.md }}>
          <Box
            aria-hidden
            sx={{
              height: 12,
              background: `linear-gradient(90deg, ${chart.subsidence.join(', ')})`,
            }}
          />
          <Stack direction="row" sx={{ mt: jtSpacing.gap.xs, justifyContent: 'space-between' }}>
            {subsidence.scale.map((end) => (
              <Typography key={end} variant="captionSmall">
                {end}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}

/** What is already changing the Delta: reclamation, sinking land, and the climate. */
export default function DriversSection() {
  return (
    <Stack spacing={jtSpacing.section.lg}>
      <Box>
        <SectionHead title={BAU_DRIVERS.title} sx={{ mb: jtSpacing.section.sm }} />
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'minmax(0, 5fr) minmax(0, 7fr)' },
            gap: jtSpacing.section.md,
            alignItems: 'start',
          }}
        >
          <Box>
            <Typography variant="h3">{reclamation.title}</Typography>
            <Typography variant="body1" sx={{ mt: jtSpacing.component.md, color: 'base.100' }}>
              {reclamation.text}
            </Typography>
            <ReclaimedAcres />
          </Box>
          <Box>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: jtSpacing.gap.lg,
              }}
            >
              {reclamation.landscapes.map((landscape) => (
                <LandscapeFigure key={landscape.title} landscape={landscape} />
              ))}
            </Box>
            <Typography
              variant="captionProse"
              component="p"
              sx={{ mt: jtSpacing.component.md, color: 'base.100' }}
            >
              {reclamation.credit}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Subsidence />

      <ScrollReveal sx={{ maxWidth: jtSpacing.paragraphMaxWidth.default }}>
        <Typography variant="h3">{climate.title}</Typography>
        <Typography variant="body1" sx={{ mt: jtSpacing.component.md, color: 'base.100' }}>
          {climate.text}
        </Typography>
      </ScrollReveal>
    </Stack>
  )
}
