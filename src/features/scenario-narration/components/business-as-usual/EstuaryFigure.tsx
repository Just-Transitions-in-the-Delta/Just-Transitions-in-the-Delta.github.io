import { BAU_SALINITY } from '@/content/businessAsUsual'
import { map } from '@/theme'
import WaterwaysMap, { MapLabel } from './WaterwaysMap'

const { figureLabel, key } = BAU_SALINITY.preColonial

/** Where the water moves, traced over the waterways drawing, each with its arrowhead. */
const flows = [
  // Saltwater, in through Carquinez Strait
  {
    line: 'M262 672 Q338 626 419 635 Q460 650 475 670 Q493 683 510 670',
    head: 'M500 657 L537 648 L522 683 Z',
  },
  // The Sacramento
  {
    line: 'M990 447 Q981 475 935 502 Q898 548 880 585 Q833 631 769 637 L735 645',
    head: 'M738 627 L702 652 L744 663 Z',
  },
  // The San Joaquin
  {
    line: 'M986 585 Q935 585 920 613 Q907 659 861 677 L826 679',
    head: 'M828 661 L788 680 L830 698 Z',
  },
]

/** The estuary before settlement: ocean and river water meeting in the low salinity zone. */
export default function EstuaryFigure() {
  const ink = map.labels.text
  return (
    <WaterwaysMap label={figureLabel}>
      <circle
        cx="649"
        cy="614"
        r="215"
        fill="none"
        stroke={ink}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      {flows.map(({ line, head }) => (
        <g key={line}>
          <path d={line} fill="none" stroke={ink} strokeWidth="16" strokeDasharray="5 7" />
          <path d={head} fill={ink} />
        </g>
      ))}
      <MapLabel x={270} y={735}>
        {key.saltwater}
      </MapLabel>
      <MapLabel x={1015} y={432}>
        {key.freshwater}
      </MapLabel>
    </WaterwaysMap>
  )
}
