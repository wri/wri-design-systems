import { createArrowAlignmentMiddleware } from './guidedTourAlignment'

const runMiddleware = (
  alignment: 'left' | 'center' | 'right',
  placement: string,
  rects: {
    floating: { width: number; height: number }
    reference: { width: number; height: number }
  },
  coords: { x: number; y: number },
) => {
  const middleware = createArrowAlignmentMiddleware(alignment)

  return middleware.fn({
    x: coords.x,
    y: coords.y,
    placement,
    rects: {
      reference: { x: 0, y: 0, ...rects.reference },
      floating: { x: 0, y: 0, ...rects.floating },
    },
  } as any)
}

describe('createArrowAlignmentMiddleware', () => {
  const coords = { x: 100, y: 200 }
  const rects = {
    floating: { width: 320, height: 120 },
    reference: { width: 100, height: 40 },
  }
  const horizontalDelta = (rects.floating.width - rects.reference.width) / 2
  const verticalDelta = (rects.floating.height - rects.reference.height) / 2

  it('keeps the container centered for center alignment', () => {
    expect(runMiddleware('center', 'bottom', rects, coords)).toEqual({})
  })

  it('aligns the container edge with the anchor edge for left-aligned arrows', () => {
    expect(runMiddleware('left', 'bottom', rects, coords)).toEqual({
      x: coords.x + horizontalDelta,
      y: coords.y,
    })
  })

  it('aligns the container edge with the anchor edge for right-aligned arrows', () => {
    expect(runMiddleware('right', 'bottom', rects, coords)).toEqual({
      x: coords.x - horizontalDelta,
      y: coords.y,
    })
  })

  it('aligns along the vertical cross axis for side placements', () => {
    expect(runMiddleware('left', 'right', rects, coords)).toEqual({
      x: coords.x,
      y: coords.y + verticalDelta,
    })
    expect(runMiddleware('right', 'right', rects, coords)).toEqual({
      x: coords.x,
      y: coords.y - verticalDelta,
    })
  })

  it('uses the flipped placement when it re-runs after a flip', () => {
    expect(runMiddleware('left', 'top', rects, coords)).toEqual({
      x: coords.x + horizontalDelta,
      y: coords.y,
    })
  })

  it('treats an oversized anchor as already aligned', () => {
    const wideAnchor = {
      ...rects,
      reference: { width: 500, height: 40 },
    }

    expect(runMiddleware('left', 'bottom', wideAnchor, coords)).toEqual({
      x: coords.x - 90,
      y: coords.y,
    })
  })
})
