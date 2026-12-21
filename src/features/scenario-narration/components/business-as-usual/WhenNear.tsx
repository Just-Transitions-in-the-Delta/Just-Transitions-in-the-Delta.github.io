import { Box } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'
import { useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

/** A framed box whose map loads only once the reader is near it. */
export default function WhenNear({
  label,
  sx,
  children,
}: {
  /** What the map shows, for screen readers. */
  label: string
  sx?: SxProps<Theme>
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useInView(ref, { once: true, margin: '600px 0px' })
  return (
    <Box
      ref={ref}
      role="region"
      aria-label={label}
      sx={[
        {
          position: 'relative',
          overflow: 'hidden',
          border: 1,
          borderColor: 'border.default',
          borderRadius: 2,
          bgcolor: 'base.700',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {near && children}
    </Box>
  )
}
