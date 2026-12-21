import { Box } from '@mui/material'
import { map } from '@/theme'
import { assetUrl } from '@/utils/baseUrl'

/** Where the water moves, traced over the waterways image in its own coordinates. */
const flows = [
  // Saltwater, in through the Golden Gate and Carquinez Strait
  'M55 500 H112 Q142 494 141 468 Q138 442 127 414 Q118 384 148 358 Q184 340 228 345 Q250 353 258 364 Q268 371 280 363 L288 355',
  // The Sacramento
  'M538 243 Q533 258 508 273 Q488 298 478 318 Q453 343 418 346 L392 353',
  // The San Joaquin
  'M536 318 Q508 318 500 333 Q493 358 468 368 L436 369',
]

/** The estuary before settlement: ocean and river water meeting in the low salinity zone. */
export default function EstuaryFigure({ label }: { label: string }) {
  const ink = map.labels.text
  return (
    <Box
      component="svg"
      viewBox="0 0 761 548"
      role="img"
      aria-label={label}
      sx={{ display: 'block', width: 1, height: 'auto' }}
    >
      <defs>
        <marker
          id="bau-flow-head"
          viewBox="0 0 10 10"
          refX="3"
          refY="5"
          markerWidth="22"
          markerHeight="22"
          markerUnits="userSpaceOnUse"
          orient="auto"
        >
          <path d="M0 0 L10 5 L0 10 Z" fill={ink} />
        </marker>
      </defs>
      <image
        href={assetUrl('/images/scenarios/business-as-usual/delta-waterways.webp')}
        width="761"
        height="548"
      />
      <circle cx="353" cy="334" r="117" fill="none" stroke={ink} strokeWidth="1.5" />
      {flows.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={ink}
          strokeWidth="11"
          strokeDasharray="3 4"
          markerEnd="url(#bau-flow-head)"
        />
      ))}
    </Box>
  )
}
