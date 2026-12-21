import { useEffect, useState } from 'react'
import type { SpotlightRect } from './types'
import { GUIDED_TOUR_BACKDROP_COLOR } from './styled'

/** Outer rect far larger than any viewport; the SVG clips it visually. */
const OUTER_BOUNDS = 100000

const roundedRectPath = (
  { x, y, width, height }: SpotlightRect,
  radius: number,
) => {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2))

  return [
    `M${x + r},${y}`,
    `H${x + width - r}`,
    `A${r},${r} 0 0 1 ${x + width},${y + r}`,
    `V${y + height - r}`,
    `A${r},${r} 0 0 1 ${x + width - r},${y + height}`,
    `H${x + r}`,
    `A${r},${r} 0 0 1 ${x},${y + height - r}`,
    `V${y + r}`,
    `A${r},${r} 0 0 1 ${x + r},${y}`,
    'Z',
  ].join(' ')
}

type GuidedTourSpotlightProps = {
  /** Anchor to cut out, or null for a full-screen dim (unattached steps). */
  anchorElement: HTMLElement | null
  /** Padding between the anchor and the cutout, px. */
  offset: number
  /** Corner radius of the cutout, px. */
  radius: number
}

/**
 * Full-viewport SVG dimming the interface with a rounded cutout around the
 * anchor. A single path with `fill-rule: evenodd` paints the overlay minus
 * the cutout. An SVG root is hit-tested across its whole box, so pointer
 * events are disabled on the svg and re-enabled on the path: only the painted
 * dim area captures presses and the cutout is click-through to the
 * highlighted element underneath. Dismissal is handled by the tour's own
 * outside-press interaction.
 */
const GuidedTourSpotlight = ({
  anchorElement,
  offset,
  radius,
}: GuidedTourSpotlightProps) => {
  const [rect, setRect] = useState<SpotlightRect | null>(null)

  useEffect(() => {
    if (!anchorElement) {
      setRect(null)
      return undefined
    }

    const update = () => {
      const bounds = anchorElement.getBoundingClientRect()
      setRect({
        x: bounds.x - offset,
        y: bounds.y - offset,
        width: bounds.width + offset * 2,
        height: bounds.height + offset * 2,
      })
    }

    update()
    window.addEventListener('resize', update)
    window.addEventListener('scroll', update, true)

    return () => {
      window.removeEventListener('resize', update)
      window.removeEventListener('scroll', update, true)
    }
  }, [anchorElement, offset])

  const path = [
    `M${-OUTER_BOUNDS},${-OUTER_BOUNDS}`,
    `H${OUTER_BOUNDS}`,
    `V${OUTER_BOUNDS}`,
    `H${-OUTER_BOUNDS}`,
    'Z',
    rect ? roundedRectPath(rect, radius) : '',
  ].join(' ')

  return (
    <svg
      width='100%'
      height='100%'
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        pointerEvents: 'none',
      }}
      aria-hidden='true'
    >
      <path
        d={path}
        fill={GUIDED_TOUR_BACKDROP_COLOR}
        fillRule='evenodd'
        style={{ pointerEvents: 'auto' }}
      />
    </svg>
  )
}

export default GuidedTourSpotlight
