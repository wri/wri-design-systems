import { css } from '@emotion/react'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedRadius,
  getThemedSpacing,
} from '../../../../lib/theme'
import { fieldFocusVisibleStyles } from '../FieldWrapper/styled'

/** Accent used for selection states in the calendar popup. */
const accentSolid = getThemedColor('secondary', 500)
const accentSolidHover = getThemedColor('secondary', 600)
const accentSubtle = getThemedColor('secondary', 200)
const accentFaint = getThemedColor('secondary', 100)

const getAccentOverlayColor = (percentage: number) =>
  `color-mix(in srgb, ${getThemedColor('secondary', 500)} ${percentage}%, transparent)`

export const datePickerRootStyles = css`
  width: 100%;
`

export const datePickerControlStyles = css`
  align-items: flex-end;
  gap: ${getThemedSpacing(200)};
`

export const datePickerContentStyles = css`
  width: 18.75rem;
  background-color: ${getThemedColor('neutral', 100)};
  border: ${getThemedBorderWidth(100)} solid ${getThemedColor('neutral', 300)};
  border-radius: ${getThemedRadius(400)};
  box-shadow:
    0 0.125rem 0.25rem -0.125rem #0000001a,
    0 0.25rem 0.375rem -0.0625rem #0000001a;
  padding: ${getThemedSpacing(400)};
  gap: ${getThemedSpacing(500)};
`

export const datePickerViewStyles = css`
  gap: ${getThemedSpacing(200)};
`

export const datePickerHeaderStyles = css`
  height: auto;
  gap: 0;

  .date-picker__prevTrigger,
  .date-picker__nextTrigger {
    height: 1rem !important;
    width: 1rem !important;
    min-width: 1rem !important;
  }
`

export const datePickerTableStyles = css`
  border-collapse: separate;
  border-spacing: 0;
  width: 100%;

  th {
    font-size: ${getThemedFontSize(300)};
    font-weight: 400;
    line-height: ${getThemedLineHeight(500)};
    color: ${getThemedColor('neutral', 700)};
    text-align: center;
  }

  td {
    position: relative;
    text-align: center;
  }

  /* Range band behind the day squares (inset 2px, per Figma). */
  td:has([data-part='table-cell-trigger'][data-in-range])::before {
    content: '';
    position: absolute;
    top: ${getThemedSpacing(50)};
    bottom: ${getThemedSpacing(50)};
    left: 0;
    right: 0;
    background-color: ${accentSubtle};
  }

  td:has(
      [data-part='table-cell-trigger'][data-range-start][data-in-range]
    )::before {
    left: 50%;
  }

  td:has(
      [data-part='table-cell-trigger'][data-range-end][data-in-range]
    )::before {
    right: 50%;
  }

  td > [data-part='table-cell-trigger'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: ${getThemedSpacing(800)};
    min-height: ${getThemedSpacing(800)};
    font-size: ${getThemedFontSize(400)};
    line-height: ${getThemedLineHeight(600)};
    color: ${getThemedColor('neutral', 900)};
    border-radius: ${getThemedRadius(300)};
    cursor: default;
    position: relative;
    z-index: 1;
    appearance: none;
    background: none;
    border: none;
    padding: 0;

    &:hover {
      background-color: ${getAccentOverlayColor(15)};
    }

    &:focus-visible {
      ${fieldFocusVisibleStyles}
      outline-offset: -${getThemedBorderWidth(200)};
    }

    &[data-today] {
      font-weight: 400;
      text-decoration: underline;
      text-decoration-line: underline;
      text-decoration-thickness: 16%;
      text-underline-offset: 20%;
      text-decoration-skip-ink: none;
    }

    &[data-outside-range] {
      color: ${getThemedColor('neutral', 600)};
    }

    &[data-selected] {
      background-color: ${accentSolid};
      color: ${getThemedColor('accessible', 'text-on-secondary-mids')};

      &:hover {
        background-color: ${accentSolidHover};
      }

      &[data-today] {
        text-decoration-color: ${getThemedColor('neutral', 100)};
      }
    }

    &[data-in-range] {
      &:hover {
        background-color: ${accentFaint};
      }
    }

    &[data-disabled] {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }
`

export const datePickerFooterStyles = css`
  width: 100%;
`

export const datePickerInputGroupStyles = css`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: ${getThemedSpacing(100)};
  min-width: 0;
`

export const datePickerInputRowStyles = css`
  position: relative;
`
