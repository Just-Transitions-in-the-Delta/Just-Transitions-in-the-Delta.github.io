/** Where a longitude and latitude fall on the waterways image, a Mercator drawing 1400 wide. */
const mercator = (lat: number) =>
  (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI
const origin = { lng: -121.575, y: mercator(37.84) }
/** Image pixels per degree, fitted by laying the X2 river line over the drawn channels. */
const scale = 907

export const toDrawing = ([lng, lat]: number[]): [number, number] => [
  1007.5 + (lng - origin.lng) * scale,
  884.5 - (mercator(lat) - origin.y) * scale,
]
