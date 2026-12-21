import * as React from 'react'

const EPSILON = 1e-6

type UseResponsiveLabelsArgs = {
  /** Slider root element observed for container width */
  rootRef: React.RefObject<HTMLElement | null>
  /** Width below which intermediate marks are hidden. Defaults to `240` */
  narrowWidth?: number
  /** Mark values whose labels may be hidden when they would overlap the endpoint labels */
  collisionMarkValues?: number[]
  /** Changes to this key re-measure label collisions (e.g. when label content changes) */
  measureKey?: string
}

type UseResponsiveLabelsResult = {
  /** True when the container is narrower than `narrowWidth` */
  isNarrow: boolean
  /** Mark values whose labels must stay hidden to avoid overlapping the endpoint labels */
  hiddenByCollision: number[]
}

/**
 * Implements the DS-430 responsive rules:
 * - below `narrowWidth`, intermediate value labels/ticks and minor ticks hide
 * - a midpoint label hides when it cannot fit without overlapping the endpoint labels
 * - labels hidden explicitly by the consumer are never shown by this hook
 */
export const useResponsiveLabels = ({
  rootRef,
  narrowWidth = 240,
  collisionMarkValues = [],
  measureKey = '',
}: UseResponsiveLabelsArgs): UseResponsiveLabelsResult => {
  const [isNarrow, setIsNarrow] = React.useState(false)
  const [containerWidth, setContainerWidth] = React.useState(0)
  const [hiddenKey, setHiddenKey] = React.useState('')

  const collisionKey = collisionMarkValues.join(',')

  React.useEffect(() => {
    const element = rootRef.current
    if (!element || typeof ResizeObserver === 'undefined') return undefined

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect?.width ?? 0
      setContainerWidth(width)
      setIsNarrow(width > 0 && width < narrowWidth - EPSILON)
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [rootRef, narrowWidth])

  React.useLayoutEffect(() => {
    const element = rootRef.current
    if (!element || collisionKey.length === 0) {
      setHiddenKey((previous) => (previous === '' ? previous : ''))
      return
    }

    // Endpoints are checked independently: a valueMarks list may provide only
    // one endpoint label (e.g. a label at min but none at max).
    const startElement = element.querySelector('[data-mark-position="start"]')
    const endElement = element.querySelector('[data-mark-position="end"]')
    const startRect = startElement?.getBoundingClientRect()
    const endRect = endElement?.getBoundingClientRect()

    const hidden = collisionMarkValues
      .filter((value) => {
        const markElement = element.querySelector(
          `[data-mark-value="${value}"]`,
        )
        if (!markElement) return false
        const rect = markElement.getBoundingClientRect()
        return (
          (startRect ? rect.left < startRect.right - 1 : false) ||
          (endRect ? rect.right > endRect.left + 1 : false)
        )
      })
      .join(',')

    setHiddenKey((previous) => (previous === hidden ? previous : hidden))
  }, [rootRef, collisionKey, containerWidth, isNarrow, measureKey])

  return {
    isNarrow,
    hiddenByCollision: hiddenKey
      ? hiddenKey.split(',').map((value) => Number(value))
      : [],
  }
}
