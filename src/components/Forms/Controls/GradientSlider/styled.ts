import { css } from '@emotion/react'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedRadius,
  getThemedSpacing,
} from '../../../../lib/theme'
import { fieldFocusVisibleStyles } from '../../Inputs/FieldWrapper/styled'
import { getMarkTransform } from './utils'
import { pxToRem } from '../../../../lib/sizing'

export const rootStyles = css`
  width: 100%;
  height: fit-content;
`

export const trackStyles = css`
  position: relative;
  height: ${pxToRem(16)};
  background-color: ${getThemedColor('neutral', 300)};
  border: ${getThemedBorderWidth(100)} solid ${getThemedColor('neutral', 700)};
  border-radius: ${getThemedRadius(300)};
  box-shadow: none;
  overflow: hidden;
`

export const gradientFillStyles = (colors: string[]) => css`
  position: absolute;
  inset: 0;
  background: linear-gradient(to right, ${colors.join(', ')});
  pointer-events: none;
`

export const bandFillStyles = (color: string) => css`
  position: absolute;
  top: 0;
  bottom: 0;
  background-color: ${color};
  pointer-events: none;
`

export const bandSeparatorStyles = css`
  position: absolute;
  top: 0;
  bottom: 0;
  width: ${pxToRem(1)};
  background-color: ${getThemedColor('neutral', 100)};
  transform: translateX(-50%);
  pointer-events: none;
`

export const selectionMaskStyles = (position: 'start' | 'end') => css`
  position: absolute;
  top: 0;
  bottom: 0;
  ${position === 'start' ? 'left' : 'right'}: 0;
  background-color: ${getThemedColor('neutral', 300)};
  pointer-events: none;
`

export const sliderRangeStyles = css`
  background-color: transparent;
  border: none;

  &:disabled,
  &[disabled],
  &[data-disabled],
  &[aria-disabled='true'] {
    --chakra-colors-border-emphasized: ${getThemedColor('neutral', 300)};
  }
`

export const thumbStyles = css`
  height: ${pxToRem(20)};
  width: ${pxToRem(20)};
  background-color: ${getThemedColor('neutral', 100)};
  border: ${getThemedBorderWidth(200)} solid ${getThemedColor('secondary', 900)};
  box-shadow: 0 0.0625rem 0.125rem 0 #0000000d;
  cursor: pointer;
  z-index: 1;

  &:hover,
  &[data-hover] {
    z-index: 2;
    outline: ${getThemedSpacing(100)} solid
      color-mix(
        in srgb,
        ${getThemedColor('accessible', 'text-on-primary-mids')} 20%,
        transparent
      );
  }

  &[data-dragging] {
    z-index: 2;
    outline: ${getThemedSpacing(100)} solid
      color-mix(
        in srgb,
        ${getThemedColor('accessible', 'text-on-primary-mids')} 40%,
        transparent
      );

    .ds-gradient-slider-value-preview {
      display: flex;
    }
  }

  &:focus-visible,
  &[data-focus-visible] {
    z-index: 2;
    ${fieldFocusVisibleStyles}

    .ds-gradient-slider-value-preview {
      display: flex;
    }
  }

  &[data-disabled] {
    border: ${getThemedBorderWidth(200)} solid ${getThemedColor('neutral', 400)};
    background-color: ${getThemedColor('neutral', 300)};
    box-shadow: none;
    outline: none;
    cursor: not-allowed;
  }
`

export const thumbLabelStyles = css`
  font-size: ${getThemedFontSize(300)};
  line-height: ${getThemedLineHeight(500)};
  color: ${getThemedColor('neutral', 800)};
  height: ${pxToRem(16)};
  background-color: ${getThemedColor('neutral', 100)};
  border: ${getThemedBorderWidth(100)} solid ${getThemedColor('neutral', 300)};
  border-radius: ${getThemedRadius(500)};
  padding: ${getThemedSpacing(100)} ${getThemedSpacing(200)};
  display: none;
  justify-content: center;
  align-items: center;
  position: absolute;
  bottom: calc(100% + ${getThemedSpacing(200)});
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
  pointer-events: none;
  white-space: nowrap;
`

export const belowTrackStyles = css`
  display: flex;
  flex-direction: column;
  gap: ${getThemedSpacing(100)};
`

export const ticksRowStyles = css`
  position: relative;
`

export const majorTickStyles = (alignment: 'start' | 'center' | 'end') => css`
  position: absolute;
  top: 0;
  width: ${pxToRem(1)};
  height: ${pxToRem(4)};
  background-color: ${getThemedColor('neutral', 800)};
  transform: ${getMarkTransform(alignment)};
`

export const minorTickStyles = css`
  position: absolute;
  top: 0;
  width: ${pxToRem(1)};
  height: ${pxToRem(2)};
  background-color: ${getThemedColor('neutral', 600)};
  transform: translateX(-50%);
`

export const labelsRowStyles = css`
  position: relative;
  height: ${pxToRem(16)};
`

export const markLabelStyles = css`
  position: absolute;
  top: ${getThemedSpacing(100)};
  font-size: ${getThemedFontSize(300)};
  line-height: ${getThemedLineHeight(400)};
  color: ${getThemedColor('neutral', 800)};
  white-space: nowrap;
`

export const endpointRowStyles = css`
  display: flex;
  justify-content: space-between;
  margin-top: ${getThemedSpacing(100)};
  font-size: ${getThemedFontSize(200)};
  line-height: ${getThemedLineHeight(400)};
  color: ${getThemedColor('neutral', 700)};
`
