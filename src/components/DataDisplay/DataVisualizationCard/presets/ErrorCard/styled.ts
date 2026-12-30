import { css } from '@emotion/react'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedSpacing,
} from '../../../../../lib/theme'

export const errorCardWrapperStyles = css`
  width: 25rem;
  max-width: 100%;
`

export const errorCardStateStyles = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${getThemedSpacing(200)};
  width: 100%;
  text-align: center;
`

export const errorCardIconStyles = css`
  color: ${getThemedColor('error', 500)};
`

export const errorCardTitleStyles = css`
  font-size: ${getThemedFontSize(900)};
  line-height: ${getThemedLineHeight(1000)};
  font-weight: 700;
  color: ${getThemedColor('neutral', 900)};
`

export const errorCardReloadStyles = css`
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font-family: inherit;
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 400;
  color: ${getThemedColor('accessible', 'text-on-primary-mids')};
  text-align: center;
  text-decoration: underline;
  text-decoration-skip-ink: none;
  text-underline-position: from-font;

  &:focus-visible {
    outline: ${getThemedBorderWidth(200)} solid
      ${getThemedColor('primary', 700)};
    outline-offset: ${getThemedSpacing(50)};
  }
`
