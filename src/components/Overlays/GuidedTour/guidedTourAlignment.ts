import type { Middleware } from '@floating-ui/react'
import type { GuidedTourArrowAlignment } from './types'

/**
 * When the arrow is aligned towards an edge of the container (`left` /
 * `right`), the container aligns that edge with the anchor's corresponding
 * edge along the cross axis, so the arrow — 20px from the shared edge —
 * points just inside the anchor's edge. With `center` the container stays
 * centered on the anchor, as floating-ui does by default.
 */
export const createArrowAlignmentMiddleware = (
  alignment: GuidedTourArrowAlignment,
): Middleware => ({
  name: 'arrowAlignment',
  fn({ placement, rects, x, y }) {
    if (alignment === 'center') return {}

    const base = placement.split('-')[0]
    const isVerticalSide = base === 'top' || base === 'bottom'
    const crossSize = isVerticalSide
      ? rects.floating.width
      : rects.floating.height
    const anchorCrossSize = isVerticalSide
      ? rects.reference.width
      : rects.reference.height
    const delta = (crossSize - anchorCrossSize) / 2

    if (alignment === 'left') {
      return isVerticalSide ? { x: x + delta, y } : { x, y: y + delta }
    }

    return isVerticalSide ? { x: x - delta, y } : { x, y: y - delta }
  },
})
