/* eslint-disable react/no-unknown-property */
/** @jsxImportSource @emotion/react */

import React, { useEffect, useMemo, useRef, useState } from 'react'

import { Slider as ChakraSlider, For } from '@chakra-ui/react'
import { GradientSliderProps } from './types'
import {
  bandFillStyles,
  bandSeparatorStyles,
  belowTrackStyles,
  endpointRowStyles,
  gradientFillStyles,
  labelsRowStyles,
  majorTickStyles,
  markLabelStyles,
  minorTickStyles,
  rootStyles,
  selectionMaskStyles,
  sliderRangeStyles,
  thumbLabelStyles,
  thumbStyles,
  ticksRowStyles,
  trackStyles,
} from './styled'
import {
  EPSILON,
  getBandSeparators,
  getDefaultAriaLabel,
  getDefaultSelection,
  getMarkAlignment,
  getMarkTransform,
  getMinorTickValues,
  getThumbValues,
  isValueAtEdge,
  normalizeMarks,
  resolveBandSegments,
  resolveSelection,
  valueToPercent,
} from './utils'
import { useResponsiveLabels } from './hooks/useResponsiveLabels'

const NARROW_WIDTH = 240

const SelectionMasks = (props: {
  selection: [number, number]
  filterMode: NonNullable<GradientSliderProps['filterMode']>
  min: number
  max: number
}) => {
  const { selection, filterMode, min, max } = props
  const [lower, upper] = selection

  const startWidth = ((lower - min) / (max - min || 1)) * 100
  const endWidth = (1 - (upper - min) / (max - min || 1)) * 100

  return (
    <>
      {(filterMode === 'lowerThreshold' || filterMode === 'range') &&
        startWidth > 0 && (
          <div
            className='ds-gradient-slider-mask'
            css={selectionMaskStyles('start')}
            style={{ width: `${startWidth}%` }}
          />
        )}
      {(filterMode === 'upperThreshold' || filterMode === 'range') &&
        endWidth > 0 && (
          <div
            className='ds-gradient-slider-mask'
            css={selectionMaskStyles('end')}
            style={{ width: `${endWidth}%` }}
          />
        )}
    </>
  )
}

const GradientSlider = React.forwardRef<HTMLDivElement, GradientSliderProps>(
  (props, ref) => {
    const {
      variant = 'continuous',
      filterMode = 'range',
      colors,
      bands,
      min: minProp,
      max: maxProp,
      value: valueProp,
      defaultValue: defaultValueProp,
      step,
      valueMarks,
      showMajorTicks = true,
      showValueLabels = true,
      showMinorTicks = false,
      endpointDescriptions,
      disabled,
      onValueChange,
      onValueChangeEnd,
      ...rest
    } = props

    const min = minProp ?? 0
    const max = maxProp ?? 100

    const [internalValue, setInternalValue] = useState<number[]>(
      () =>
        valueProp ??
        defaultValueProp ??
        getDefaultSelection(filterMode, min, max),
    )

    useEffect(() => {
      if (valueProp) setInternalValue(valueProp)
    }, [valueProp])

    const selection = useMemo(
      () => resolveSelection(internalValue, filterMode, min, max),
      [internalValue, filterMode, min, max],
    )

    const thumbValues = useMemo(
      () => getThumbValues(selection, filterMode),
      [selection, filterMode],
    )

    const marks = useMemo(() => normalizeMarks(valueMarks), [valueMarks])

    const midpointValue = (min + max) / 2

    const rootRef = useRef<HTMLDivElement | null>(null)
    const setRootRef = (node: HTMLDivElement | null) => {
      rootRef.current = node
      const forwardedRef = ref
      if (typeof forwardedRef === 'function') {
        forwardedRef(node)
      } else if (forwardedRef) {
        ;(
          forwardedRef as React.MutableRefObject<HTMLDivElement | null>
        ).current = node
      }
    }

    const collisionCandidates = useMemo(
      () =>
        marks
          .filter(
            (mark) =>
              mark.label != null &&
              Math.abs(mark.value - midpointValue) < EPSILON &&
              !isValueAtEdge(mark.value, min) &&
              !isValueAtEdge(mark.value, max),
          )
          .map((mark) => mark.value),
      [marks, midpointValue, min, max],
    )

    const measureKey = useMemo(
      () =>
        marks
          .map(
            (mark) =>
              `${mark.value}:${mark.label == null ? '' : String(mark.label)}`,
          )
          .join('|'),
      [marks],
    )

    const { isNarrow, hiddenByCollision } = useResponsiveLabels({
      rootRef,
      narrowWidth: NARROW_WIDTH,
      collisionMarkValues: collisionCandidates,
      measureKey,
    })

    const visibleMarks = useMemo(() => {
      if (!isNarrow) return marks
      return marks.filter(
        (mark) =>
          isValueAtEdge(mark.value, min) ||
          isValueAtEdge(mark.value, max) ||
          Math.abs(mark.value - midpointValue) < EPSILON,
      )
    }, [marks, isNarrow, min, max, midpointValue])

    const labelledVisibleMarks = useMemo(
      () => visibleMarks.filter((mark) => mark.label != null),
      [visibleMarks],
    )

    const majorTickValues = useMemo(
      () => marks.map((mark) => mark.value),
      [marks],
    )

    const minorTickValues = useMemo(
      () =>
        showMinorTicks && !isNarrow
          ? getMinorTickValues(min, max, step, majorTickValues)
          : [],
      [showMinorTicks, isNarrow, min, max, step, majorTickValues],
    )

    const segments = useMemo(
      () =>
        variant === 'discrete'
          ? resolveBandSegments(bands ?? [], min, max)
          : [],
      [variant, bands, min, max],
    )

    const separators = useMemo(
      () => getBandSeparators(segments, min, max),
      [segments, min, max],
    )

    const handleValueChange = (details: { value: number[] }) => {
      // In controlled mode the parent owns the value; updating internal state
      // here would let the thumb drift from the controlled prop.
      if (valueProp === undefined) {
        setInternalValue(details.value)
      }
      onValueChange?.(details)
    }

    const handleValueChangeEnd = (details: { value: number[] }) => {
      onValueChangeEnd?.(details)
    }

    const hasGradientColors = variant === 'continuous' && !!colors?.length
    const hasEndpointDescriptions = !!(
      endpointDescriptions?.start || endpointDescriptions?.end
    )
    const hasTicks =
      minorTickValues.length > 0 || (showMajorTicks && visibleMarks.length > 0)

    const ariaLabel =
      (props as { 'aria-label'?: string[] })['aria-label'] ??
      getDefaultAriaLabel(filterMode)

    const isHiddenByCollision = (value: number) =>
      hiddenByCollision.some((hidden) => Math.abs(hidden - value) < EPSILON)

    return (
      <ChakraSlider.Root
        ref={setRootRef}
        css={rootStyles}
        thumbAlignment='center'
        onValueChange={handleValueChange}
        onValueChangeEnd={handleValueChangeEnd}
        value={thumbValues}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        data-narrow={isNarrow || undefined}
        {...rest}
        aria-label={ariaLabel}
      >
        <ChakraSlider.Control>
          <ChakraSlider.Track css={trackStyles} data-variant={variant}>
            {hasGradientColors && (
              <div
                className='ds-gradient-slider-fill'
                css={gradientFillStyles(colors as string[])}
              />
            )}
            {variant === 'discrete' &&
              segments.map((segment) => (
                <div
                  key={`${segment.start}-${segment.end}`}
                  className='ds-gradient-slider-band'
                  css={bandFillStyles(segment.color)}
                  style={{
                    left: `${valueToPercent(segment.start, min, max)}%`,
                    width: `${
                      valueToPercent(segment.end, min, max) -
                      valueToPercent(segment.start, min, max)
                    }%`,
                  }}
                />
              ))}
            <SelectionMasks
              selection={selection}
              filterMode={filterMode}
              min={min}
              max={max}
            />
            {variant === 'discrete' &&
              separators.map((separator) => (
                <div
                  key={separator}
                  className='ds-gradient-slider-separator'
                  css={bandSeparatorStyles}
                  style={{
                    left: `${valueToPercent(separator, min, max)}%`,
                  }}
                />
              ))}
            <ChakraSlider.Range css={sliderRangeStyles} />
          </ChakraSlider.Track>
          <For each={thumbValues}>
            {(thumbValue, index) => (
              <ChakraSlider.Thumb key={index} css={thumbStyles} index={index}>
                <div
                  css={thumbLabelStyles}
                  className='ds-gradient-slider-value-preview'
                >
                  {thumbValue}
                </div>
                <ChakraSlider.HiddenInput />
              </ChakraSlider.Thumb>
            )}
          </For>
        </ChakraSlider.Control>
        <div css={belowTrackStyles}>
          {hasTicks && (
            <div css={ticksRowStyles} aria-hidden='true'>
              {minorTickValues.map((minorTickValue) => (
                <span
                  key={`minor-${minorTickValue}`}
                  className='ds-gradient-slider-minor-tick'
                  css={minorTickStyles}
                  style={{
                    left: `${valueToPercent(minorTickValue, min, max)}%`,
                  }}
                />
              ))}
              {showMajorTicks &&
                visibleMarks.map((mark) => (
                  <span
                    key={`major-${mark.value}`}
                    className='ds-gradient-slider-major-tick'
                    css={majorTickStyles(
                      getMarkAlignment(mark.value, min, max),
                    )}
                    style={{
                      left: `${valueToPercent(mark.value, min, max)}%`,
                    }}
                  />
                ))}
            </div>
          )}
          {showValueLabels && labelledVisibleMarks.length > 0 && (
            <div css={labelsRowStyles}>
              {labelledVisibleMarks.map((mark) => {
                const alignment = getMarkAlignment(mark.value, min, max)
                const position =
                  alignment === 'center' &&
                  Math.abs(mark.value - midpointValue) < EPSILON
                    ? 'mid'
                    : alignment

                return (
                  <span
                    key={mark.value}
                    className='ds-gradient-slider-value-label'
                    css={markLabelStyles}
                    data-mark-value={mark.value}
                    data-mark-position={position}
                    style={{
                      left: `${valueToPercent(mark.value, min, max)}%`,
                      transform: getMarkTransform(alignment),
                      visibility: isHiddenByCollision(mark.value)
                        ? 'hidden'
                        : 'visible',
                    }}
                  >
                    {mark.label}
                  </span>
                )
              })}
            </div>
          )}
          {hasEndpointDescriptions && (
            <div css={endpointRowStyles}>
              <span>{endpointDescriptions?.start}</span>
              <span>{endpointDescriptions?.end}</span>
            </div>
          )}
        </div>
      </ChakraSlider.Root>
    )
  },
)

export default GradientSlider
