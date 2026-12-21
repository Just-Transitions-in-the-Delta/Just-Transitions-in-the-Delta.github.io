// The Mapbox styles the site draws on. Camera positions live in cameras.ts.

export const DELTA_MAP_STYLE = 'mapbox://styles/justtransition/cmo0kote1006j01st023g37ga'
/** The salinity results basemap: scenario explorer, regional summary, modeling and narration. */
export const SALINITY_MAP_STYLE = 'mapbox://styles/justtransition/cmreic454000z01sle8uh6v7n'

/** Delta land elevation below sea level in 2017, in feet. */
export const LAND_SUBSIDENCE_SOURCE = {
  type: 'raster-array',
  url: 'mapbox://justtransition.delta_land_subsidence_2017_res10',
  tileSize: 512,
} as const
/** Business as Usual's landscapes: SFEI's early 1800s habitats and Land IQ's 2015 land use. */
export const BAU_LANDSCAPES_SOURCE = {
  type: 'vector',
  url: 'mapbox://justtransition.bau_landscapes',
} as const
export const HERO_MAP_STYLE = 'mapbox://styles/justtransition/cmtncuva000dx01sl6l106n20'

export const fillParentStyle = {
  width: '100%',
  height: '100%',
} as const
