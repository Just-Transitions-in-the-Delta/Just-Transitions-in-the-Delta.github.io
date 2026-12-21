import type { FeatureCollection, MultiLineString } from 'geojson'
import { useEffect, useState } from 'react'
import { map } from '@/theme'
import { assetUrl } from '@/utils/baseUrl'
import WaterwaysMap from './WaterwaysMap'
import { toDrawing } from './waterwaysProjection'

type Era = 'reclamation' | 'management'
type Contours = FeatureCollection<MultiLineString, { year: number; era: Era }>

/** Both eras' maps draw from one file, so they share one request. */
let contours: Promise<Contours> | undefined
const loadContours = () =>
  (contours ??= fetch(
    assetUrl('/data/geospatial-assets/scenarios/business-as-usual/salinity-contours.geojson'),
  )
    .then((response) => {
      if (!response.ok) throw new Error(`Salinity contours: ${response.status}`)
      return response.json() as Promise<Contours>
    })
    .catch((error) => {
      contours = undefined
      throw error
    }))

const toPath = (lines: number[][][]) =>
  lines
    .map(
      (line) =>
        `M${line.map((point) => toDrawing(point).map((value) => value.toFixed(1))).join('L')}`,
    )
    .join('')

/** How far salty water reached each year of one era, one line a year. */
export default function IntrusionMap({ era, label }: { era: Era; label: string }) {
  const [paths, setPaths] = useState<{ year: number; d: string }[]>([])

  useEffect(() => {
    let current = true
    loadContours()
      .then(({ features }) => {
        if (!current) return
        setPaths(
          features
            .filter(({ properties }) => properties.era === era)
            .map(({ properties, geometry }) => ({
              year: properties.year,
              d: toPath(geometry.coordinates),
            })),
        )
      })
      .catch((error) => console.error(error))
    return () => {
      current = false
    }
  }, [era])

  return (
    <WaterwaysMap label={label}>
      <g
        fill="none"
        stroke={map.scenarios.businessAsUsual.x2Line}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      >
        {paths.map(({ year, d }) => (
          <path key={year} d={d} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
    </WaterwaysMap>
  )
}
