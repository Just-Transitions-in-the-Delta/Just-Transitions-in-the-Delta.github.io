import { Box } from '@mui/material'
import type { BaselineMark } from '@/content/businessAsUsual'
import { map } from '@/theme'
import { STATION_DISC, STATION_ICON_FILL, STATION_ICON_PATHS } from './stationIcons'

const colors = map.scenarios.businessAsUsual

function markShape(mark: BaselineMark) {
  switch (mark) {
    case 'x2':
      return (
        <>
          <path d="M0 12h24" stroke={colors.x2Line} strokeWidth={2} />
          <circle cx={12} cy={12} r={4.5} fill={colors.x2} />
        </>
      )
    case 'salinity':
      return <circle cx={12} cy={12} r={8.5} fill="none" stroke={colors.salinity} strokeWidth={3} />
    case 'monitoring':
      return <circle cx={12} cy={12} r={3.5} fill={colors.monitoring} />
    default: {
      const inset = (24 - STATION_DISC * STATION_ICON_FILL) / 2
      return (
        <>
          <circle cx={12} cy={12} r={STATION_DISC / 2} fill={colors.useDisc} />
          <path
            d={STATION_ICON_PATHS[mark]}
            fill={colors.useIcon}
            fillRule="evenodd"
            transform={`translate(${inset} ${inset}) scale(${(STATION_DISC * STATION_ICON_FILL) / 24})`}
          />
        </>
      )
    }
  }
}

/** A mark from the baseline map, for its key and the chips beside the text. */
export default function MapMark({ mark, size = 24 }: { mark: BaselineMark; size?: number }) {
  return (
    <Box
      component="svg"
      viewBox="0 0 24 24"
      aria-hidden
      sx={{ width: size, height: size, flex: 'none', display: 'block' }}
    >
      {markShape(mark)}
    </Box>
  )
}
