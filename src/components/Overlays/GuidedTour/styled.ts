import { css } from '@emotion/react'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedRadius,
  getThemedSpacing,
} from '../../../lib/theme'
import { pxToRem } from '../../../lib/sizing'
import type { GuidedTourArrowAlignment } from './types'

/** Light surface from the designs; `variant: 'dark'` is deprecated and no longer styled. */
const surfaceColor = getThemedColor('neutral', 100)

const borderColor = getThemedColor('neutral', 600)

/** Dimming color from the designs: #000000 at 32% opacity. */
export const GUIDED_TOUR_BACKDROP_COLOR = 'rgba(0, 0, 0, 0.32)'

/** Arrow inset from the container edge, per Figma */
const ARROW_EDGE_OFFSET = getThemedSpacing(500)

/**
 * Figma arrow is 18px wide × 9px tall. It is drawn as a square of
 * side 18 / √2 rotated 45°, whose visible flat base measures side × √2.
 * The apex (top-left corner before rotation) is rounded 2px and the two
 * junction corners 1px, matching the Popover arrow built from the same
 * Figma asset (src/components/Overlays/Popover/styled.ts).
 */
export const ARROW_BASE_WIDTH_PX = 18
export const ARROW_SIDE = pxToRem(ARROW_BASE_WIDTH_PX / Math.SQRT2)

/**
 * The square's top-left corner always points outward (the apex): the visible
 * outer edges are the square's original top and left edges, so only those
 * carry the border.
 */
const guidedTourArrowBorderStyles = css`
  border-top: ${getThemedBorderWidth(100)} solid currentColor;
  border-left: ${getThemedBorderWidth(100)} solid currentColor;
  border-top-left-radius: ${pxToRem(2)};
  border-top-right-radius: ${pxToRem(1)};
  border-bottom-left-radius: ${pxToRem(1)};
`

/**
 * Floating-ui centers the arrow along the container edge via inline
 * `left`/`top` styles, so non-center alignments must override the inline
 * style with `!important`. `left`/`right` map to the cross-axis start/end of
 * the edge: horizontal for `top`/`bottom` placements, vertical for
 * `left`/`right`.
 */
const arrowAlignmentStyles = (
  alignment: GuidedTourArrowAlignment,
  placement: string,
): string => {
  if (alignment === 'center') return ''

  const isVertical =
    placement.startsWith('top') || placement.startsWith('bottom')
  const startProperty = isVertical ? 'left' : 'top'
  const endProperty = isVertical ? 'right' : 'bottom'

  if (alignment === 'left') {
    return `${startProperty}: ${ARROW_EDGE_OFFSET} !important;`
  }

  return `${startProperty}: auto !important; ${endProperty}: ${ARROW_EDGE_OFFSET} !important;`
}

/**
 * IconButton hardcodes `svg path { fill: neutral/800 }`, which outranks an
 * inherited `color` on the button. Setting `fill` directly on `svg path`
 * gives us the same specificity but a later position in the sheet, so
 * `currentColor` resolves to the button's own `color`.
 */
export const guidedTourContainerStyles = css`
  box-sizing: border-box;
  height: auto;
  max-height: 32rem;
  width: 100%;
  max-width: 22.875rem;
  z-index: 1000;
  background-color: ${surfaceColor};
  border: ${getThemedBorderWidth(100)} solid ${borderColor};
  border-radius: ${getThemedRadius(300)};
  box-shadow:
    0 0.25rem 0.375rem -0.25rem #0000001a,
    0 0.625rem 0.9375rem -0.1875rem #0000001a;
  outline: 0;
  padding: ${getThemedSpacing(400)};
  color: ${getThemedColor('neutral', 800)};

  &:focus-visible {
    outline-color: ${getThemedColor('primary', 700)};
  }
`

/** Unattached steps float centered on the screen, without an arrow. */
export const guidedTourCenteredStyles = css`
  position: fixed !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) !important;
`

export const guidedTourHeaderStyles = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${getThemedSpacing(200)};
  margin-bottom: ${getThemedSpacing(100)};
`

export const guidedTourProgressStyles = css`
  font-size: ${getThemedFontSize(300)};
  line-height: ${getThemedLineHeight(500)};
  color: ${getThemedColor('neutral', 700)};
`

export const guidedTourTitleStyles = css`
  display: flex;
  align-items: center;
  gap: ${getThemedSpacing(100)};
  margin: 0 0 ${getThemedSpacing(100)};
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: bold;
  color: ${getThemedColor('neutral', 900)};
`

export const guidedTourContentStyles = css`
  font-size: ${getThemedFontSize(300)};
  line-height: ${getThemedLineHeight(500)};

  &:focus-visible {
    outline-color: ${getThemedColor('primary', 700)};
  }
`

export const guidedTourActionsStyles = css`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: ${getThemedSpacing(300)};
  margin-top: ${getThemedSpacing(300)};
`

/**
 * The square's apex (its top-left corner) must point outward, towards the
 * anchor. `rotate(45deg)` points it up (placement `bottom`), and each
 * additional 90° moves the apex one side counter-clockwise around the
 * container: `left` → right, `top` → down, `right` → left.
 */
const arrowRotationByPlacement: Record<string, number> = {
  bottom: 45,
  left: 135,
  top: 225,
  right: 315,
}

export const guidedTourArrowStyles = (
  placement: string,
  alignment: GuidedTourArrowAlignment,
) => css`
  position: absolute;
  width: ${ARROW_SIDE};
  height: ${ARROW_SIDE};
  background-color: ${surfaceColor};
  color: ${borderColor};
  transform: rotate(${arrowRotationByPlacement[placement] ?? 45}deg);
  z-index: -1;
  ${guidedTourArrowBorderStyles}
  ${arrowAlignmentStyles(alignment, placement)}
`
