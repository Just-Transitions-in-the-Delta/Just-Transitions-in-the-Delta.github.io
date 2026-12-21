import { Box, Typography } from '@mui/material'
import { BAU_STRATEGIES } from '@/content/businessAsUsual'
import { jtSpacing } from '@/theme'
import { ScrollReveal } from '@/ui'
import { assetUrl } from '@/utils/baseUrl'
import Chapter from './Chapter'

/** The four ways salinity is held back today, each a photo with its text. */
export default function StrategiesSection({ id }: { id: string }) {
  return (
    <Chapter
      id={id}
      title={BAU_STRATEGIES.title}
      wide={
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              sm: 'repeat(2, minmax(0, 1fr))',
              lg: 'repeat(4, minmax(0, 1fr))',
            },
            gap: jtSpacing.gap.xl,
          }}
        >
          {BAU_STRATEGIES.items.map((item, index) => (
            <ScrollReveal key={item.title} component="article" delay={index * 0.06}>
              <Box
                component="img"
                src={assetUrl(item.image)}
                alt=""
                loading="lazy"
                sx={{
                  display: 'block',
                  width: 1,
                  aspectRatio: '4 / 3',
                  objectFit: 'cover',
                  borderRadius: 2,
                }}
              />
              <Typography variant="cardTitle" component="h3" sx={{ mt: jtSpacing.component.md }}>
                {item.title}
              </Typography>
              <Typography variant="body1" sx={{ mt: jtSpacing.gap.sm, color: 'base.100' }}>
                {item.text}
              </Typography>
            </ScrollReveal>
          ))}
        </Box>
      }
    >
      <Typography variant="body1" sx={{ color: 'base.100' }}>
        {BAU_STRATEGIES.intro}
      </Typography>
    </Chapter>
  )
}
