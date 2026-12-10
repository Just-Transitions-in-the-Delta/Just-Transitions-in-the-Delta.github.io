/** Keyboard focus for custom controls and clickable cells: a primary ring outside the edge. */
export const focusRing = {
  outline: 2,
  outlineStyle: 'solid',
  outlineColor: 'primary.main',
  outlineOffset: 2,
} as const

/** The same ring drawn just inside the edge, for controls inside a parent that clips overflow. */
export const focusRingInset = {
  ...focusRing,
  outlineOffset: -2,
} as const
