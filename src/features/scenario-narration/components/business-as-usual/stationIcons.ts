import type { Map as MapboxMap } from 'mapbox-gl'

/** The water uses a station protects; each is drawn as a dark icon on a white disc. */
export type StationUse = 'wildlife' | 'agriculture' | 'municipal'

/** Icon shapes on a 24-unit box: a fish, a tractor, city buildings. */
export const STATION_ICON_PATHS: Record<StationUse, string> = {
  wildlife:
    'M1.5 12c2.6-4.2 6.2-6.4 10-6.4 3.1 0 5.7 1.6 7.7 4.2L22.5 7v10l-3.3-2.8c-2 2.6-4.6 4.2-7.7 4.2-3.8 0-7.4-2.2-10-6.4ZM7 9.6a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z',
  agriculture:
    'M19.5 11.97c.93 0 1.78.28 2.5.76V7.97c0-1.1-.9-2-2-2h-6.29l-1.06-1.06 1.06-1.06c.2-.2.2-.51 0-.71s-.51-.2-.71 0l-2.83 2.83c-.2.2-.2.51 0 .71s.51.2.71 0l1.06-1.06L13 6.68v2.29c0 1.1-.9 2-2 2h-.54c.95 1.06 1.54 2.46 1.54 4 0 .34-.04.67-.09 1h3.14c.25-2.24 2.14-4 4.45-4ZM19.5 12.97a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM4 8.97h5c0-1.1-.9-2-2-2H4a1 1 0 0 0 0 2ZM6 9.97a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 7.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z',
  municipal:
    'M15 11V5.83c0-.53-.21-1.04-.59-1.41L12.7 2.71a1 1 0 0 0-1.41 0l-1.7 1.7C9.21 4.79 9 5.3 9 5.83V7H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6c0-1.1-.9-2-2-2h-4Zm-8 8H5v-2h2v2Zm0-4H5v-2h2v2Zm0-4H5V9h2v2Zm6 8h-2v-2h2v2Zm0-4h-2v-2h2v2Zm0-4h-2V9h2v2Zm0-4h-2V5h2v2Zm6 12h-2v-2h2v2Zm0-4h-2v-2h2v2Z',
}

/** The disc's size on the map, in px, and how much of it the icon fills. */
export const STATION_DISC = 22
export const STATION_ICON_FILL = 0.66

export const stationImageId = (use: StationUse) => `bau-station-${use}`

/** Symbol layers draw images, so each disc and icon is painted once and handed to the map. */
export function registerStationIcons(
  map: MapboxMap,
  { disc, icon }: { disc: string; icon: string },
) {
  const pixelRatio = 3
  const size = STATION_DISC * pixelRatio
  const scale = (size * STATION_ICON_FILL) / 24
  const inset = (size * (1 - STATION_ICON_FILL)) / 2

  ;(Object.keys(STATION_ICON_PATHS) as StationUse[]).forEach((use) => {
    if (map.hasImage(stationImageId(use))) return
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Unable to create station icon')

    context.fillStyle = disc
    context.beginPath()
    context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    context.fill()
    context.translate(inset, inset)
    context.scale(scale, scale)
    context.fillStyle = icon
    context.fill(new Path2D(STATION_ICON_PATHS[use]), 'evenodd')

    map.addImage(stationImageId(use), context.getImageData(0, 0, size, size), { pixelRatio })
  })
}
