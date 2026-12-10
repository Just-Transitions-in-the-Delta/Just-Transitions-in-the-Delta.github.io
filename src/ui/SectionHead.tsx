// Reusable section heading block: an H2 title, with an optional eyebrow label above it,
// and the standard scroll-reveal treatment.
import { Typography } from '@mui/material'
import type { SxProps, Theme } from '@mui/material'
import ScrollReveal from './animation/ScrollReveal'
import Eyebrow from './Eyebrow'

interface SectionHeadProps {
  /** Optional label above the title. */
  eyebrow?: string
  title: React.ReactNode
  eyebrowColor?: string
  titleColor?: string
  sx?: SxProps<Theme>
}

export default function SectionHead({
  eyebrow,
  title,
  eyebrowColor,
  titleColor,
  sx,
}: SectionHeadProps) {
  return (
    <ScrollReveal
      sx={[
        (theme) => ({ marginBottom: theme.jtSpacing.section.md }),
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {eyebrow && (
        <Eyebrow
          sx={(theme) => ({ marginBottom: theme.jtSpacing.component.sm, color: eyebrowColor })}
        >
          {eyebrow}
        </Eyebrow>
      )}
      <Typography
        variant="h2"
        component="h2"
        sx={titleColor ? { '&&': { color: titleColor } } : undefined}
      >
        {title}
      </Typography>
    </ScrollReveal>
  )
}
