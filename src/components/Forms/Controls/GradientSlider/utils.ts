import type { ReactNode } from 'react'
import type {
  GradientSliderBand,
  GradientSliderFilterMode,
  GradientSliderValueMark,
} from './types'

export const EPSILON = 1e-6

const round = (value: number) => Math.round(value / EPSILON) * EPSILON

export type ResolvedBandSegment = {
  color: string
  start: number
  end: number
}

export const valueToPercent = (value: number, min: number, max: number) =>
  ((value - min) / (max - min || 1)) * 100

export const clampValue = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

/** Neutral (nothing filtered out) selection for each handle mode */
export const getDefaultSelection = (
  filterMode: GradientSliderFilterMode,
  min: number,
  max: number,
): number[] => {
  if (filterMode === 'lowerThreshold') return [min]
  if (filterMode === 'upperThreshold') return [max]
  return [min, max]
}

/** Normalises any provided value array into the `[selectedLower, selectedUpper]` pair */
export const resolveSelection = (
  value: number[],
  filterMode: GradientSliderFilterMode,
  min: number,
  max: number,
): [number, number] => {
  const source =
    Array.isArray(value) && value.length > 0
      ? value
      : getDefaultSelection(filterMode, min, max)

  if (filterMode === 'lowerThreshold') {
    return [clampValue(source[0] ?? min, min, max), max]
  }

  if (filterMode === 'upperThreshold') {
    return [min, clampValue(source[source.length - 1] ?? max, min, max)]
  }

  const first = clampValue(source[0] ?? min, min, max)
  const second = clampValue(source[source.length - 1] ?? first, min, max)

  return [Math.min(first, second), Math.max(first, second)]
}

/** Values handed to the slider machine — one entry per rendered thumb */
export const getThumbValues = (
  selection: [number, number],
  filterMode: GradientSliderFilterMode,
): number[] => {
  if (filterMode === 'lowerThreshold') return [selection[0]]
  if (filterMode === 'upperThreshold') return [selection[1]]
  return [selection[0], selection[1]]
}

export const getDefaultAriaLabel = (
  filterMode: GradientSliderFilterMode,
): string[] => {
  if (filterMode === 'lowerThreshold') return ['Lower threshold']
  if (filterMode === 'upperThreshold') return ['Upper threshold']
  return ['Minimum selected value', 'Maximum selected value']
}

export const normalizeMarks = (
  valueMarks?: Array<number | GradientSliderValueMark>,
): Array<{ value: number; label?: ReactNode }> => {
  const byValue = new Map<number, { value: number; label?: ReactNode }>()

  ;(valueMarks ?? []).forEach((mark) => {
    const normalized = typeof mark === 'number' ? { value: mark } : { ...mark }
    if (!byValue.has(normalized.value)) {
      byValue.set(normalized.value, normalized)
    }
  })

  return [...byValue.values()]
}

/** Resolves the discrete band list into contiguous segments between `min` and `max`.
 * Bands without an explicit `max` split the remaining span evenly; the final band
 * always ends at `max`. */
export const resolveBandSegments = (
  bands: GradientSliderBand[],
  min: number,
  max: number,
): ResolvedBandSegment[] => {
  if (!bands?.length) return []

  const segments: ResolvedBandSegment[] = []
  let cursor = min

  bands.forEach((band, index) => {
    const isLast = index === bands.length - 1
    let end: number

    if (band.max != null) {
      end = clampValue(band.max, cursor, max)
    } else if (isLast) {
      end = max
    } else {
      const remainingBands = bands.length - index
      end = clampValue(cursor + (max - cursor) / remainingBands, cursor, max)
    }

    if (end > cursor + EPSILON) {
      segments.push({ color: band.color, start: cursor, end })
    }
    cursor = end
  })

  return segments
}

/** Internal band boundaries that get white separators, excluding the scale edges */
export const getBandSeparators = (
  segments: ResolvedBandSegment[],
  min: number,
  max: number,
): number[] => {
  const boundaries = new Set<number>()

  segments.slice(0, -1).forEach((segment) => {
    if (segment.end > min + EPSILON && segment.end < max - EPSILON) {
      boundaries.add(round(segment.end))
    }
  })

  return [...boundaries]
}

/** Values for minor ticks at `step` increments, skipping positions already
 * occupied by major ticks. Returns nothing for pathological step values. */
export const getMinorTickValues = (
  min: number,
  max: number,
  step: number | undefined,
  exclude: number[],
): number[] => {
  if (!step || step <= 0) return []

  const count = Math.floor((max - min) / step + EPSILON)
  if (count > 200) return []

  const excluded = new Set(exclude.map((value) => round(value)))
  const values: number[] = []

  for (let index = 0; index <= count; index += 1) {
    const value = round(min + index * step)
    const withinScale = value <= max + EPSILON && value >= min - EPSILON
    const isNew = !excluded.has(value) && !values.includes(value)
    if (withinScale && isNew) values.push(value)
  }

  return values
}

export type MarkAlignment = 'start' | 'center' | 'end'

export const getMarkAlignment = (
  value: number,
  min: number,
  max: number,
): MarkAlignment => {
  if (value <= min + EPSILON) return 'start'
  if (value >= max - EPSILON) return 'end'
  return 'center'
}

export const getMarkTransform = (alignment: MarkAlignment) => {
  if (alignment === 'start') return 'none'
  if (alignment === 'end') return 'translateX(-100%)'
  return 'translateX(-50%)'
}

export const isValueAtEdge = (value: number, edge: number): boolean =>
  Math.abs(value - edge) < EPSILON
