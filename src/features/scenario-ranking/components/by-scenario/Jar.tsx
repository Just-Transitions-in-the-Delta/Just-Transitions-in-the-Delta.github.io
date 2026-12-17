import { Box } from '@mui/material'
import { useReducedMotion } from 'framer-motion'
import { useId } from 'react'
import { ranking } from '@/theme'
import { VOTE_POINTS } from '../../model/votes'

const { vote } = ranking

// Drawn in a 200 × 264 box: an open mouth with a rolled lip, a plain neck, then shoulders
// widening into the body.
const BODY =
  'M54 34 V58 C54 74 20 76 20 106 V226 Q20 254 50 254 H150 Q180 254 180 226 V106 C180 76 146 74 146 58 V34'
/** The space inside the glass, which the water fills. */
const INSIDE =
  'M27 106 C27 82 60 80 60 58 H140 C140 80 173 82 173 106 V225 Q173 247 149 247 H51 Q27 247 27 225 Z'

/** A full jar's water line, just under the shoulders, and the floor: ten even parts between. */
const FULL_LINE = 108
const FLOOR = 247

/** The jar of fresh water, seen from slightly above, holding the parts not yet poured. */
export default function Jar({ left, small = false }: { left: number; small?: boolean }) {
  const inside = useId()
  const reduceMotion = useReducedMotion()
  const waterLine = FLOOR - (FLOOR - FULL_LINE) * (left / VOTE_POINTS)

  return (
    <Box
      component="svg"
      aria-hidden
      viewBox="0 0 200 264"
      sx={{
        display: 'block',
        flexShrink: 0,
        width: small ? vote.jar.smallWidth : vote.jar.width,
        aspectRatio: vote.jar.ratio,
        fill: 'none',
        strokeLinecap: 'round',
        '& .glass': { stroke: vote.jar.glass, strokeWidth: small ? 6 : 2.5 },
        '& .dark': { fill: (theme) => theme.palette.base[900] },
        '& .shine': { stroke: vote.jar.shine, strokeWidth: 5 },
      }}
    >
      <clipPath id={inside}>
        <path d={INSIDE} />
      </clipPath>
      <path className="dark" d={BODY} />
      <g clipPath={`url(#${inside})`}>
        <Box
          component="g"
          sx={{
            color: 'salinity.teal',
            transition: reduceMotion
              ? 'none'
              : `transform ${vote.motion.drainSeconds}s ease-out, opacity ${vote.motion.drainSeconds}s`,
          }}
          style={{ transform: `translateY(${waterLine}px)`, opacity: left > 0 ? 1 : 0 }}
        >
          <rect x="20" width="160" height="160" fill="currentColor" />
          <ellipse cx="100" rx="73" ry="9" fill="currentColor" />
          <ellipse cx="100" rx="73" ry="9" fill={vote.jar.surface} />
        </Box>
      </g>
      <path className="glass" d={BODY} />
      <path className="glass dark" d="M48 18 V28 C48 42 152 42 152 28 V18" />
      <ellipse className="glass dark" cx="100" cy="18" rx="52" ry="10" />
      {!small && <path className="shine" d="M38 122 V196 M38 212 V218" />}
    </Box>
  )
}
