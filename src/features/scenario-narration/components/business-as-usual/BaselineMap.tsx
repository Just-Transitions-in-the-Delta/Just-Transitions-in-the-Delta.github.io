import type { Map as MapboxMap } from 'mapbox-gl'
import { Layer, NavigationControl, Source, type LayerProps } from 'react-map-gl/mapbox'
import BaseMap from '@/map/BaseMap'
import type { BaselineTopic } from '@/content/businessAsUsual'
import { STORY_BOUNDS } from '@/map/cameras'
import { SALINITY_MAP_STYLE } from '@/map/mapStyles'
import { map } from '@/theme'
import { assetUrl } from '@/utils/baseUrl'
import { registerStationIcons, STATION_DISC } from './stationIcons'

const colors = map.scenarios.businessAsUsual
const dataUrl = (file: string) =>
  assetUrl(`/data/geospatial-assets/scenarios/business-as-usual/${file}`)

const labelPaint = { 'text-halo-color': map.labels.halo, 'text-halo-width': 1.5 }

const x2Layers: LayerProps[] = [
  {
    id: 'bau-x2-line',
    type: 'line',
    filter: ['==', ['geometry-type'], 'LineString'],
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': colors.x2Line, 'line-width': 2 },
  },
  {
    id: 'bau-x2-point',
    type: 'circle',
    filter: ['==', ['geometry-type'], 'Point'],
    paint: { 'circle-radius': 3.5, 'circle-color': colors.x2 },
  },
  {
    id: 'bau-x2-label',
    type: 'symbol',
    filter: ['==', ['geometry-type'], 'Point'],
    layout: {
      'text-field': ['to-string', ['get', 'km']],
      'text-size': 12,
      'text-offset': [0, 0.9],
    },
    paint: { ...labelPaint, 'text-color': colors.x2Label },
  },
]

const isUse = ['in', ['get', 'use'], ['literal', ['agriculture', 'wildlife', 'municipal']]]

const stationLayers: LayerProps[] = [
  {
    id: 'bau-monitoring',
    type: 'circle',
    filter: ['==', ['get', 'use'], 'monitoring'],
    paint: {
      'circle-radius': 2.5,
      'circle-color': colors.monitoring,
      'circle-stroke-color': map.labels.halo,
      'circle-stroke-width': 1,
    },
  },
  {
    id: 'bau-salinity',
    type: 'circle',
    filter: ['==', ['get', 'use'], 'salinity'],
    paint: {
      // Where a compliance station also protects a water use, its ring goes around that icon
      'circle-radius': ['case', ['get', 'ring'], STATION_DISC / 2 + 1, 7],
      'circle-color': map.labels.halo,
      'circle-stroke-color': colors.salinity,
      'circle-stroke-width': 3,
    },
  },
  {
    id: 'bau-uses',
    type: 'symbol',
    filter: isUse,
    layout: {
      'icon-image': ['concat', 'bau-station-', ['get', 'use']],
      // A station that serves two uses shows its second icon beside the first
      'icon-offset': [
        'case',
        ['==', ['get', 'slot'], 1],
        ['literal', [STATION_DISC + 4, 0]],
        ['literal', [0, 0]],
      ],
      'icon-allow-overlap': true,
      'icon-ignore-placement': true,
    },
  },
  {
    id: 'bau-salinity-label',
    type: 'symbol',
    // The names crowd the marks until the reader zooms in
    minzoom: 9.75,
    filter: ['==', ['get', 'use'], 'salinity'],
    layout: {
      'text-field': ['get', 'name'],
      'text-size': 12,
      'text-max-width': 9,
      'text-variable-anchor': ['top', 'bottom', 'left', 'right'],
      'text-radial-offset': 1.6,
      'text-justify': 'auto',
    },
    paint: { ...labelPaint, 'text-color': map.labels.text },
  },
]

const addStationIcons = (target: MapboxMap) =>
  registerStationIcons(target, { disc: colors.useDisc, icon: colors.useIcon })

/** Every opacity a layer type draws with, so a dimmed layer fades whole, strokes and halos too. */
const opacityProps: Record<string, string[]> = {
  line: ['line-opacity'],
  circle: ['circle-opacity', 'circle-stroke-opacity'],
  symbol: ['icon-opacity', 'text-opacity'],
}

/** The layer at full strength, or faded back while another topic is picked out. */
const withFocus = (layer: LayerProps, dimmed: boolean) => {
  const strength = dimmed ? 0.15 : 1
  // Mapbox keeps drawing icons at the last plain number it had, but follows a per-feature one
  const opacity =
    layer.type === 'symbol' ? ['case', ['==', ['geometry-type'], 'Point'], strength, 1] : strength
  return {
    ...layer,
    paint: {
      ...('paint' in layer ? layer.paint : {}),
      ...Object.fromEntries((opacityProps[layer.type] ?? []).map((name) => [name, opacity])),
    },
  } as LayerProps
}

const stationTopic = (layer: LayerProps): BaselineTopic =>
  layer.id === 'bau-uses' ? 'waterQuality' : 'salinity'

/** The Delta today: every salinity and water quality station, and X2's distance up the rivers. */
export default function BaselineMap({ selected }: { selected: BaselineTopic | null }) {
  const isDimmed = (topic: BaselineTopic) => selected !== null && selected !== topic
  return (
    <BaseMap
      initialViewState={{ bounds: STORY_BOUNDS.businessAsUsual }}
      mapStyleUrl={SALINITY_MAP_STYLE}
      // The page scrolls past the map; zooming takes ctrl + scroll or two fingers
      cooperativeGestures
      onMapReady={addStationIcons}
      dragRotate={false}
    >
      <Source id="bau-x2" type="geojson" data={dataUrl('x2-index.geojson')}>
        {x2Layers.map((layer) => (
          <Layer key={layer.id} {...withFocus(layer, isDimmed('x2'))} />
        ))}
      </Source>
      <Source id="bau-stations" type="geojson" data={dataUrl('stations.geojson')}>
        {stationLayers.map((layer) => (
          <Layer key={layer.id} {...withFocus(layer, isDimmed(stationTopic(layer)))} />
        ))}
      </Source>
      <NavigationControl position="bottom-right" showCompass={false} />
    </BaseMap>
  )
}
