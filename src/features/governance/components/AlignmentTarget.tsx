// The five alignment levels as a target: Core is the bullseye, the next three are rings
// out from it, and Unrelated falls outside. The list beside it says the same in words, so
// the drawing is hidden from screen readers.
import { Box, Typography, useTheme } from '@mui/material'
import { alpha } from '@mui/material/styles'
import { jtSpacing } from '@/theme'
import { ALIGNMENT_SECTION } from '../content'

/** Drawn at this size in px, so its labels keep chipLabel's real size. */
const SIZE = 400
const C = SIZE / 2
/** Outer edge of each ring, bullseye first, then the dashed edge of the target. */
const RADII = [36, 78, 120, 162]
const EDGE = 194
/** Fill strength of each ring, bullseye first: the closer to the centre, the stronger. 0.44
 * keeps the white Intermediate label at 5.1:1 over base.800. */
const FILL = [1, 0.44, 0.26, 0.12]
/** Where each ring's name sits: centred in its band, above the bullseye. */
const LABEL_Y = [C + 6, C - 51, C - 93, C - 135]
/** Unrelated sits in the band between the last ring and the dashed edge. */
const OUTSIDE_Y = C + 184

function Target() {
  const theme = useTheme()
  const green = theme.palette.primary.main
  const [core, ...rings] = ALIGNMENT_SECTION.levels
  const unrelated = rings.pop()
  return (
    <Box
      component="svg"
      aria-hidden="true"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      sx={{
        // Full size from sm up; on a phone it shrinks to the column.
        width: { xs: 1, sm: SIZE },
        maxWidth: SIZE,
        height: 'auto',
        flex: 'none',
        '& text': { typography: 'chipLabel', textAnchor: 'middle' },
      }}
    >
      <circle
        cx={C}
        cy={C}
        r={EDGE}
        fill="none"
        stroke={theme.palette.border.strong}
        strokeWidth={1.5}
        strokeDasharray="4 6"
      />
      {[...RADII].reverse().map((r, index) => {
        const level = RADII.length - 1 - index
        return <circle key={r} cx={C} cy={C} r={r} fill={alpha(green, FILL[level])} />
      })}
      <text x={C} y={LABEL_Y[0]} fill={theme.palette.base[800]}>
        {core.name}
      </text>
      {rings.map((level, index) => (
        <text key={level.name} x={C} y={LABEL_Y[index + 1]} fill={theme.palette.common.white}>
          {level.name}
        </text>
      ))}
      {unrelated && (
        <text x={C} y={OUTSIDE_Y} fill={theme.palette.base[100]}>
          {unrelated.name}
        </text>
      )}
    </Box>
  )
}

export default function AlignmentTarget() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        columnGap: jtSpacing.section.md,
        rowGap: jtSpacing.component.xl,
      }}
    >
      <Target />
      <Box
        component="dl"
        aria-labelledby="governance-levels"
        sx={{
          flex: '1 1 380px',
          minWidth: 0,
          m: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: jtSpacing.component.md,
        }}
      >
        {ALIGNMENT_SECTION.levels.map((level) => (
          <div key={level.name}>
            <Typography variant="body1Strong" component="dt" sx={{ color: 'common.white' }}>
              {level.name}
              {level.where && (
                <Typography variant="body1" component="span" sx={{ color: 'base.100' }}>
                  {' '}
                  · {level.where}
                </Typography>
              )}
            </Typography>
            <Typography variant="body1" component="dd" sx={{ m: 0, color: 'base.100' }}>
              {level.text}
            </Typography>
          </div>
        ))}
      </Box>
    </Box>
  )
}
