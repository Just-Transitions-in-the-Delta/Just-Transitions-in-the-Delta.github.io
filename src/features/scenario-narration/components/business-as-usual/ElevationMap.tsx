import { useState } from 'react'
import { Layer, NavigationControl, Source } from 'react-map-gl/mapbox'
import BaseMap from '@/map/BaseMap'
import { STORY_BOUNDS } from '@/map/cameras'
import { LAND_SUBSIDENCE_SOURCE, SALINITY_MAP_STYLE } from '@/map/mapStyles'
import { chart } from '@/theme'

/** The ramp's colors, spread evenly from the lowest land up to sea level. */
const lowest = -25
const ramp = chart.subsidence.flatMap((color, index) => [
  lowest * (1 - index / (chart.subsidence.length - 1)),
  color,
])

/** How far the Delta's land lies below sea level: New Green Watershed's subsidence layer. */
export default function ElevationMap() {
  // The basemap's place names, which the land's color draws under
  const [labels, setLabels] = useState<string>()
  return (
    <BaseMap
      initialViewState={{ bounds: STORY_BOUNDS.landElevation }}
      mapStyleUrl={SALINITY_MAP_STYLE}
      // The page scrolls past the map; zooming takes ctrl + scroll or two fingers
      cooperativeGestures
      dragRotate={false}
      onMapReady={(map) =>
        setLabels(map.getStyle()?.layers.find(({ type }) => type === 'symbol')?.id)
      }
    >
      <Source id="bau-elevation" {...LAND_SUBSIDENCE_SOURCE}>
        <Layer
          id="bau-elevation-raster"
          type="raster"
          source-layer="masked_values"
          beforeId={labels}
          paint={{
            'raster-color-range': [lowest, 0],
            'raster-color': ['interpolate', ['linear'], ['raster-value'], ...ramp],
            'raster-emissive-strength': 1,
            'raster-fade-duration': 0,
            'raster-resampling': 'nearest',
          }}
        />
      </Source>
      <NavigationControl position="bottom-right" showCompass={false} />
    </BaseMap>
  )
}
