import { Box, Typography } from '@mui/material'
import type { ExpressionSpecification, Map as MapboxMap } from 'mapbox-gl'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Layer, NavigationControl, Source } from 'react-map-gl/mapbox'
import { BAU_DRIVERS } from '@/content/businessAsUsual'
import BaseMap from '@/map/BaseMap'
import { STORY_BOUNDS } from '@/map/cameras'
import { BAU_LANDSCAPES_SOURCE, SALINITY_MAP_STYLE } from '@/map/mapStyles'
import { chart } from '@/theme'

export type LandscapeSide = 'early1800s' | 'in2015'

/** Each year's layer in the landscapes tileset, and the field its colors key off. */
const tilesetLayers: Record<LandscapeSide, { sourceLayer: string; field: string }> = {
  early1800s: { sourceLayer: 'landscape_1800', field: 'habitat' },
  in2015: { sourceLayer: 'landscape_2015', field: 'land_use' },
}

const otherSide = (side: LandscapeSide): LandscapeSide =>
  side === 'early1800s' ? 'in2015' : 'early1800s'

/** Each class in its land cover's color; a class not listed draws in no color. */
const fillColor = (side: LandscapeSide) =>
  [
    'match',
    ['get', tilesetLayers[side].field],
    ...BAU_DRIVERS.reclamation.landscapes[side].classes.flatMap(({ value, cover }) => [
      value,
      chart.landCover[cover],
    ]),
    'rgba(0, 0, 0, 0)',
  ] as ExpressionSpecification

/** How far one arrow key press moves the handle, in percent of the map's width. */
const keyStep = 5

const clamp = (value: number) => Math.min(100, Math.max(0, value))

function LandscapeMap({
  side,
  onReady,
  onMove,
}: {
  side: LandscapeSide
  onReady: (map: MapboxMap) => void
  onMove: () => void
}) {
  // The basemap's place names, which the land's color draws under
  const [labels, setLabels] = useState<string>()
  return (
    <BaseMap
      initialViewState={{ bounds: STORY_BOUNDS.landscapes }}
      mapStyleUrl={SALINITY_MAP_STYLE}
      // The page scrolls past the map; zooming takes ctrl + scroll or two fingers
      cooperativeGestures
      dragRotate={false}
      onMapReady={(map) => {
        setLabels(map.getStyle()?.layers.find(({ type }) => type === 'symbol')?.id)
        onReady(map)
      }}
      onMove={onMove}
    >
      <Source id={`bau-landscape-${side}`} {...BAU_LANDSCAPES_SOURCE}>
        <Layer
          id={`bau-landscape-${side}-fill`}
          type="fill"
          source-layer={tilesetLayers[side].sourceLayer}
          beforeId={labels}
          paint={{ 'fill-color': fillColor(side), 'fill-emissive-strength': 1 }}
        />
      </Source>
      {side === 'in2015' && <NavigationControl position="bottom-right" showCompass={false} />}
    </BaseMap>
  )
}

function YearLabel({ side }: { side: LandscapeSide }) {
  const { title } = BAU_DRIVERS.reclamation.landscapes[side]
  return (
    <Typography
      variant="chartTitleCompact"
      component="p"
      sx={{
        position: 'absolute',
        top: 12,
        [side === 'early1800s' ? 'left' : 'right']: 12,
        m: 0,
        px: 1,
        py: 0.5,
        borderRadius: 1,
        bgcolor: 'base.700',
        pointerEvents: 'none',
      }}
    >
      {title}
    </Typography>
  )
}

/**
 * The Delta in the early 1800s and in 2015 as two maps, locked together and stacked: the
 * 2015 map lies on top, cut away left of the handle. Drag the handle, or move it with the
 * arrow keys, to swipe from one to the other.
 */
export default function LandscapeSwipeMap() {
  const frame = useRef<HTMLDivElement>(null)
  const maps = useRef<Partial<Record<LandscapeSide, MapboxMap>>>({})
  // Set while one map follows the other, so the follower's move doesn't echo back
  const following = useRef(false)
  const [split, setSplit] = useState(50)

  const follow = (leader: LandscapeSide) => {
    const from = maps.current[leader]
    const to = maps.current[otherSide(leader)]
    if (following.current || !from || !to) return
    following.current = true
    to.jumpTo({
      center: from.getCenter(),
      zoom: from.getZoom(),
      bearing: from.getBearing(),
      pitch: from.getPitch(),
    })
    following.current = false
  }

  const splitAt = (clientX: number) => {
    const box = frame.current?.getBoundingClientRect()
    if (box && box.width > 0) setSplit(clamp(((clientX - box.left) / box.width) * 100))
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    splitAt(event.clientX)
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) splitAt(event.clientX)
  }
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowLeft: split - keyStep,
      ArrowDown: split - keyStep,
      ArrowRight: split + keyStep,
      ArrowUp: split + keyStep,
      Home: 0,
      End: 100,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setSplit(clamp(next))
  }

  const sides: LandscapeSide[] = ['early1800s', 'in2015']
  return (
    <Box ref={frame} sx={{ position: 'absolute', inset: 0 }}>
      {sides.map((side) => (
        <Box
          key={side}
          sx={{
            position: 'absolute',
            inset: 0,
            // The 2015 map shows only right of the handle; the clip also passes the pointer
            // through to the early 1800s map on the left
            clipPath: side === 'in2015' ? `inset(0 0 0 ${split}%)` : undefined,
          }}
        >
          <LandscapeMap
            side={side}
            onReady={(map) => {
              maps.current[side] = map
            }}
            onMove={() => follow(side)}
          />
        </Box>
      ))}
      <YearLabel side="early1800s" />
      <YearLabel side="in2015" />
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${split}%`,
          width: 2,
          ml: '-1px',
          bgcolor: 'common.white',
          pointerEvents: 'none',
        }}
      />
      <Box
        role="slider"
        tabIndex={0}
        aria-label="Swipe between the early 1800s and 2015 maps"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(split)}
        aria-valuetext={`${Math.round(split)}% of the map shows the early 1800s`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
        sx={{
          position: 'absolute',
          top: '50%',
          left: `${split}%`,
          width: 40,
          height: 40,
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          border: 2,
          borderColor: 'common.white',
          bgcolor: 'base.700',
          cursor: 'ew-resize',
          touchAction: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'common.white',
          typography: 'body2',
          userSelect: 'none',
          '&:focus-visible': { outline: 2, outlineColor: 'secondary.main', outlineOffset: 2 },
        }}
      >
        <span aria-hidden>↔</span>
      </Box>
    </Box>
  )
}
