import { Layer, Source } from 'react-map-gl/mapbox'
import BaseMap from '@/map/BaseMap'
import { STORY_BOUNDS } from '@/map/cameras'
import { SALINITY_MAP_STYLE } from '@/map/mapStyles'
import { map } from '@/theme'
import { assetUrl } from '@/utils/baseUrl'

const contours = assetUrl(
  '/data/geospatial-assets/scenarios/business-as-usual/salinity-contours.geojson',
)

/** How far salty water reached each year of one era, one line a year. */
export default function IntrusionMap({ era }: { era: 'reclamation' | 'management' }) {
  return (
    <BaseMap
      initialViewState={{ bounds: STORY_BOUNDS.salinityIntrusion }}
      mapStyleUrl={SALINITY_MAP_STYLE}
      interactive={false}
    >
      <Source id="bau-intrusion" type="geojson" data={contours}>
        <Layer
          id="bau-intrusion-line"
          type="line"
          filter={['==', ['get', 'era'], era]}
          layout={{ 'line-cap': 'round', 'line-join': 'round' }}
          paint={{
            'line-color': map.scenarios.businessAsUsual[era],
            'line-width': 2,
            'line-opacity': 0.85,
          }}
        />
      </Source>
    </BaseMap>
  )
}
