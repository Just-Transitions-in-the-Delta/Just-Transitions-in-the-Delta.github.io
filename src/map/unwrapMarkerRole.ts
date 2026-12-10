/**
 * Mapbox wraps each marker in role="img" named "Map marker", which a screen reader reads as
 * just that and which hides any button inside (WCAG 4.1.2). Pass this as a Marker's ref to
 * drop the wrapper's role and name, so the marker's own content is read instead.
 */
export const unwrapMarkerRole = (marker: { getElement: () => HTMLElement } | null) => {
  const element = marker?.getElement()
  element?.removeAttribute('role')
  element?.removeAttribute('aria-label')
}
