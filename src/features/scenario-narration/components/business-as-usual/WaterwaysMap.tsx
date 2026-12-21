import { Box } from '@mui/material'
import type { ReactNode } from 'react'
import { map } from '@/theme'
import { assetUrl } from '@/utils/baseUrl'
import { toDrawing } from './waterwaysProjection'

/** A name on the map, ringed in the page's ground so it reads over water and lines. */
export function MapLabel({
  x,
  y,
  end,
  children,
}: {
  x: number
  y: number
  /** Ends at `x` instead of starting there. */
  end?: boolean
  children: string
}) {
  return (
    <Box
      component="text"
      x={x}
      y={y}
      textAnchor={end ? 'end' : 'start'}
      sx={{
        typography: 'body2',
        // In the drawing's units, so it takes a larger number to read the same on a small map
        fontSize: { xs: 40, sm: 24, lg: 28 },
        fill: map.labels.text,
        stroke: map.labels.halo,
        strokeWidth: 9,
        strokeLinejoin: 'round',
        paintOrder: 'stroke',
      }}
    >
      {children}
    </Box>
  )
}

/** The Bay and Delta's waterways, the one drawing every period of the salinity history sits on. */
export default function WaterwaysMap({ label, children }: { label: string; children: ReactNode }) {
  const [x, y] = toDrawing([-121.29, 37.958])
  return (
    <Box
      component="svg"
      viewBox="250 150 1110 856"
      role="img"
      aria-label={label}
      sx={{ display: 'block', width: 1, height: 'auto' }}
    >
      <image
        href={assetUrl('/images/scenarios/business-as-usual/delta-waterways.webp')}
        width="1400"
        height="1006"
        opacity="0.5"
      />
      {children}
      <circle cx={x} cy={y} r="6" fill={map.labels.text} />
      <MapLabel x={1345} y={y - 22} end>
        Stockton
      </MapLabel>
    </Box>
  )
}
