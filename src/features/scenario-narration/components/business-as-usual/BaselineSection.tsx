import { Box, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import { useRef, useState } from 'react'
import { BAU_BASELINE, type BaselineTopic } from '@/content/businessAsUsual'
import { LegendPanel } from '@/map/scenarios/Legend'
import type { LegendItem } from '@/map/scenarios/config'
import { jtSpacing, navigation } from '@/theme'
import { highlightPhrases } from '@/utils/highlightText'
import MapLegendRow from '../story/MapLegendRow'
import BaselineMap from './BaselineMap'
import Chapter from './Chapter'
import MapMark from './MapMark'
import WhenNear from './WhenNear'

/** Where the map pins, as the stories' map does: under the navbar, and from lg to xl the section bar. */
const mapTop = {
  lg: navigation.barHeight.md + navigation.sectionBarHeight,
  xl: navigation.barHeight.md,
}

const legends = BAU_BASELINE.legend.map(({ title, items }) => ({
  title,
  items: items.map(({ label, mark, topic }): LegendItem => ({
    label,
    selectionKey: topic,
    mark: <MapMark mark={mark} size={18} />,
  })),
}))

/** A topic's chip shows every mark the map draws for it. */
const topicSymbol = (id: BaselineTopic, title: string): LegendItem => ({
  label: title,
  selectionKey: id,
  mark: (
    <Stack direction="row" spacing={0.25}>
      {BAU_BASELINE.legend
        .flatMap(({ items }) => items)
        .filter(({ topic }) => topic === id)
        .map(({ mark }) => (
          <MapMark key={mark} mark={mark} size={22} />
        ))}
    </Stack>
  ),
})

/** Sets a topic's key phrases in blue or bold, and keeps "D-1641" on one line. */
const renderText = (
  text: string,
  { highlights = [], bold = [] }: { highlights?: string[]; bold?: string[] } = {},
) =>
  highlightPhrases(text, [...highlights, ...bold, 'D-1641'], (phrase, key) =>
    phrase === 'D-1641' ? (
      <Box component="span" key={key} sx={{ whiteSpace: 'nowrap' }}>
        {phrase}
      </Box>
    ) : (
      <Box
        component="strong"
        key={key}
        sx={{ color: highlights.includes(phrase) ? 'secondary.main' : 'inherit' }}
      >
        {phrase}
      </Box>
    ),
  )

/**
 * How salinity is watched today, set like the habitats of New Green Watershed: each topic has
 * a chip that picks it out on the map beside the text, and the map carries the key.
 */
export default function BaselineSection({ id }: { id: string }) {
  const theme = useTheme()
  const isLgUp = useMediaQuery(theme.breakpoints.up('lg'), { noSsr: true })
  const [selected, setSelected] = useState<BaselineTopic | null>(null)
  const mapRef = useRef<HTMLDivElement>(null)

  const toggle = (topic: BaselineTopic) => {
    const next = selected === topic ? null : topic
    setSelected(next)
    // Below lg the map sits under the text, so bring it into view
    if (next && !isLgUp) mapRef.current?.scrollIntoView({ block: 'center' })
  }

  return (
    <Chapter
      id={id}
      title={BAU_BASELINE.title}
      aside={
        <Box ref={mapRef} sx={{ position: { lg: 'sticky' }, top: mapTop }}>
          <WhenNear
            label="Map of salinity and water quality stations in the Delta"
            sx={{
              height: {
                xs: 480,
                lg: `calc(100dvh - ${mapTop.lg}px)`,
                xl: `calc(100dvh - ${mapTop.xl}px)`,
              },
              borderRadius: 1,
              borderColor: 'base.400',
            }}
          >
            <BaselineMap selected={selected} />
            <LegendPanel legends={legends} selectedKey={selected} />
          </WhenNear>
        </Box>
      }
    >
      <Typography variant="body1" sx={{ color: 'base.100' }}>
        {renderText(BAU_BASELINE.intro)}
      </Typography>
      <Box sx={{ mt: jtSpacing.component.xl }}>
        {BAU_BASELINE.topics.map((topic) => (
          <MapLegendRow
            key={topic.id}
            stacked
            title={topic.title}
            summary={topic.summary}
            paragraphs={topic.details}
            renderText={(text) => renderText(text, topic)}
            symbol={topicSymbol(topic.id, topic.title)}
            selected={selected === topic.id}
            dimmed={selected !== null && selected !== topic.id}
            onSelect={() => toggle(topic.id)}
          />
        ))}
      </Box>
    </Chapter>
  )
}
