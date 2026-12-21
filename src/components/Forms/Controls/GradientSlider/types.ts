import * as React from 'react'
import { SliderRootProps as ChakraSliderRootProps } from '@chakra-ui/react'

export type GradientSliderVariant = 'continuous' | 'discrete'

/**
 * Which end(s) of the scale are selected:
 * - `lowerThreshold`: a single handle sets the lower bound; the area below it is filtered out
 * - `upperThreshold`: a single handle sets the upper bound; the area above it is filtered out
 * - `range`: two handles select a range; both outer areas are filtered out
 */
export type GradientSliderFilterMode =
  | 'lowerThreshold'
  | 'upperThreshold'
  | 'range'

export type GradientSliderBand = {
  /** Band colour, e.g. a hex from the dataset palette being visualised */
  color: string
  /** Inclusive upper value boundary of the band. The final band defaults to `max` */
  max?: number
}

export type GradientSliderValueMark = {
  value: number
  /** Rendered label; omit to render a major tick without a label */
  label?: React.ReactNode
}

export type GradientSliderEndpointDescriptions = {
  /** Optional text aligned to the start of the scale, e.g. Low */
  start?: string
  /** Optional text aligned to the end of the scale, e.g. High */
  end?: string
}

type ValueChangeDetails = {
  value: number[]
}

export type GradientSliderProps = Omit<
  ChakraSliderRootProps,
  | 'size'
  | 'variant'
  | 'colorPalette'
  | 'thumbAlignment'
  | 'thumbSize'
  | 'label'
  | 'defaultChecked'
  | 'origin'
  | 'defaultValue'
  | 'orientation'
> & {
  /** `continuous` renders a smooth gradient; `discrete` renders colour bands. Defaults to `continuous` */
  variant?: GradientSliderVariant
  /** Lower/upper threshold (single handle) or range (two handles). Defaults to `range` */
  filterMode?: GradientSliderFilterMode
  /** Continuous variant: gradient colour stops, rendered left → right */
  colors?: string[]
  /** Discrete variant: colour bands with optional value boundaries */
  bands?: GradientSliderBand[]
  /** Minimum slider value. Defaults to `0` */
  min?: number
  /** Maximum slider value. Defaults to `100` */
  max?: number
  /** Controlled value: `[value]` for single-handle modes or `[lower, upper]` for `range` */
  value?: number[]
  /** Uncontrolled initial value, shaped like `value` */
  defaultValue?: number[]
  /** Selection increment — configurable independently of tick and label visibility */
  step?: number
  /** Major tick + value label positions along the scale. Numbers render ticks only; objects also render a label below the tick */
  valueMarks?: Array<number | GradientSliderValueMark>
  /** Shows the major ticks beneath the scale. Defaults to `true` */
  showMajorTicks?: boolean
  /** Shows the value labels beneath the scale. Defaults to `true`. Explicitly hidden labels stay hidden at any width */
  showValueLabels?: boolean
  /** Shows minor ticks (at `step` increments) beneath the scale. Defaults to `false` */
  showMinorTicks?: boolean
  /** Optional text descriptions aligned with the scale edges, e.g. Low / High */
  endpointDescriptions?: GradientSliderEndpointDescriptions
  /** Disables interaction only — the scale, labels, ticks and filtered range stay rendered so the slider still works as a legend */
  disabled?: boolean
  /** Called with the current value(s) while the value changes */
  onValueChange?: (details: ValueChangeDetails) => void
  /** Called with the final value(s) when the change interaction ends */
  onValueChangeEnd?: (details: ValueChangeDetails) => void
}
