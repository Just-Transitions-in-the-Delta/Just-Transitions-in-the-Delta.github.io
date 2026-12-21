import { Box, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { BAU_DRIVERS } from '@/content/businessAsUsual'
import { chart, jtSpacing } from '@/theme'
import { highlightPhrases } from '@/utils/highlightText'
import Chapter from './Chapter'
import ElevationMap from './ElevationMap'
import LandscapeSwipeMap from './LandscapeSwipeMap'
import WhenNear from './WhenNear'

const { reclamation, subsidence, climate } = BAU_DRIVERS

function Driver({
  title,
  text,
  highlights = [],
}: {
  title: string
  text: string
  highlights?: string[]
}) {
  return (
    <Box>
      <Typography variant="h4" component="h3">
        {title}
      </Typography>
      <Typography variant="body1" sx={{ mt: jtSpacing.component.md, color: 'base.100' }}>
        {highlightPhrases(text, highlights, (phrase, key) => (
          <Box component="strong" key={key} sx={{ color: 'secondary.main' }}>
            {phrase}
          </Box>
        ))}
      </Typography>
    </Box>
  )
}

/** Every map is one height, so the landscapes' outlines line up. */
const mapHeight = { xs: 380, sm: 520, xl: 580 }

/** A map of the Delta under its title, with its key below. */
function MapFigure({
  title,
  map,
  children,
}: {
  title: string
  map: ReactNode
  children?: ReactNode
}) {
  return (
    <Box component="figure" sx={{ m: 0, minWidth: 0 }}>
      <Typography
        component="figcaption"
        sx={{
          typography: { xs: 'chartTitleCompact', sm: 'chartTitle' },
          // On phones a title can wrap; room for two lines keeps neighboring maps level
          minHeight: { xs: '2.4em', sm: 0 },
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        {title}
      </Typography>
      <Box sx={{ my: jtSpacing.component.md }}>{map}</Box>
      {children}
    </Box>
  )
}

/** The colors both sides of the landscape swipe map are drawn in. */
function LandCoverKey() {
  return (
    <Box>
      <Stack component="ul" spacing={jtSpacing.gap.xs} sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {reclamation.covers.map(({ cover, label }) => (
          <Stack
            key={cover}
            component="li"
            direction="row"
            spacing={jtSpacing.gap.sm}
            sx={{ alignItems: 'center' }}
          >
            <Box
              aria-hidden
              sx={{ width: 14, height: 14, flex: 'none', bgcolor: chart.landCover[cover] }}
            />
            <Typography variant="body2" component="span">
              {label}
            </Typography>
          </Stack>
        ))}
      </Stack>
      <Typography
        variant="captionProse"
        component="p"
        sx={{ mt: jtSpacing.component.md, color: 'base.100' }}
      >
        {reclamation.credit}
      </Typography>
    </Box>
  )
}

function ElevationScale() {
  return (
    <Box sx={{ maxWidth: 320, mx: 'auto' }}>
      <Box
        aria-hidden
        sx={{ height: 12, background: `linear-gradient(90deg, ${chart.subsidence.join(', ')})` }}
      />
      <Stack direction="row" sx={{ mt: jtSpacing.gap.xs, justifyContent: 'space-between' }}>
        {subsidence.scale.map((end) => (
          <Typography key={end} variant="captionSmall">
            {end}
          </Typography>
        ))}
      </Stack>
    </Box>
  )
}

/**
 * What is already changing the Delta: reclamation, sinking land, and the climate. From lg up
 * it is one grid of three columns: the text spans the first two, and the two maps stack in the
 * third, the landscape swipe map over the land elevation map, one width.
 */
export default function DriversSection({ id }: { id: string }) {
  return (
    <Chapter
      id={id}
      title={BAU_DRIVERS.title}
      wide={
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(3, minmax(0, 1fr))',
            },
            // The elevation map spans the last two rows; the spare height goes under the text
            gridTemplateRows: { lg: 'auto auto 1fr' },
            columnGap: { xs: jtSpacing.gap.sm, sm: jtSpacing.section.sm },
            rowGap: jtSpacing.section.md,
          }}
        >
          <Stack
            spacing={jtSpacing.component.lg}
            sx={{
              gridColumn: { xs: '1 / -1', lg: '1 / 3' },
              justifyContent: 'space-between',
            }}
          >
            <Driver {...reclamation} />
            <LandCoverKey />
          </Stack>
          <Box sx={{ gridColumn: { xs: '1 / -1', lg: '3' } }}>
            <WhenNear
              label="Swipe map of the Delta's land cover in the early 1800s and in 2015"
              sx={{ height: mapHeight, borderRadius: 1, borderColor: 'base.400' }}
            >
              <LandscapeSwipeMap />
            </WhenNear>
          </Box>

          <Box sx={{ gridColumn: { xs: '1 / -1', lg: '1 / 3' } }}>
            <Driver {...subsidence} />
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', lg: '3' }, gridRow: { lg: '2 / 4' } }}>
            <MapFigure
              title={subsidence.mapTitle}
              map={
                <WhenNear
                  label="Map of land elevation in the Delta, lowest on the central islands"
                  sx={{ height: mapHeight, borderRadius: 1, borderColor: 'base.400' }}
                >
                  <ElevationMap />
                </WhenNear>
              }
            >
              <ElevationScale />
            </MapFigure>
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', lg: '1 / 3' } }}>
            <Driver {...climate} />
          </Box>
        </Box>
      }
    />
  )
}
