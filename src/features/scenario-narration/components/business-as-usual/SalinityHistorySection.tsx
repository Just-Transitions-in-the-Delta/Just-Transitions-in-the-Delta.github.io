import { Box, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { BAU_SALINITY } from '@/content/businessAsUsual'
import { jtSpacing, map } from '@/theme'
import { highlightPhrases } from '@/utils/highlightText'
import { storySectionColumns } from '../story/storyLayout'
import Chapter from './Chapter'
import EstuaryFigure from './EstuaryFigure'
import IntrusionMap from './IntrusionMap'

const { preColonial, eras } = BAU_SALINITY

const zoneMark = (
  <Box
    sx={{ width: 20, height: 20, border: 1.5, borderColor: 'common.white', borderRadius: '50%' }}
  />
)

const lineMark = (
  <Box sx={{ width: 26, height: 3, bgcolor: map.scenarios.businessAsUsual.x2Line }} />
)

/** One period: its text beside its map, with the map's key under it. */
function Period({
  title,
  text,
  highlights = [],
  figure,
  mark,
  caption,
}: {
  title: string
  text: string
  /** Phrases set in blue where they appear in the text. */
  highlights?: readonly string[]
  figure: ReactNode
  mark: ReactNode
  caption: string
}) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: storySectionColumns,
        columnGap: jtSpacing.section.md,
        rowGap: jtSpacing.component.lg,
        alignItems: 'start',
      }}
    >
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
      <Box component="figure" sx={{ m: 0, minWidth: 0 }}>
        {figure}
        <Stack
          component="figcaption"
          direction="row"
          spacing={jtSpacing.gap.sm}
          sx={{ mt: jtSpacing.component.md, alignItems: 'center', justifyContent: 'center' }}
        >
          <Box aria-hidden sx={{ flex: 'none' }}>
            {mark}
          </Box>
          <Typography
            variant="body2"
            component="span"
            sx={{ color: 'base.50', textWrap: 'balance' }}
          >
            {caption}
          </Typography>
        </Stack>
      </Box>
    </Box>
  )
}

/** The estuary before settlement, then how far salt reached in the two eras since. */
export default function SalinityHistorySection({ id }: { id: string }) {
  return (
    <Chapter
      id={id}
      title={BAU_SALINITY.title}
      wide={
        <Stack spacing={jtSpacing.section.md}>
          <Period
            title={preColonial.title}
            text={preColonial.text}
            figure={<EstuaryFigure />}
            mark={zoneMark}
            caption={preColonial.key.zone}
          />
          {eras.map(({ era, title, key, text, highlights }) => (
            <Period
              key={era}
              title={title}
              text={text}
              highlights={highlights}
              figure={<IntrusionMap era={era} label={`Map of the Delta: ${key}`} />}
              mark={lineMark}
              caption={key}
            />
          ))}
        </Stack>
      }
    />
  )
}
