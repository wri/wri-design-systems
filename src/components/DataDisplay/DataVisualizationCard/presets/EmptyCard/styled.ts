import { css } from '@emotion/react'
import {
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedSpacing,
} from '../../../../../lib/theme'

export const emptyCardWrapperStyles = css`
  width: 25rem;
  max-width: 100%;
`

export const emptyCardStateStyles = css`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${getThemedSpacing(200)};
  width: 100%;
  text-align: center;
`

export const emptyCardIconStyles = css`
  color: ${getThemedColor('accessible', 'controls-on-neutral-lights')};
`

export const emptyCardTitleStyles = css`
  font-size: ${getThemedFontSize(900)};
  line-height: ${getThemedLineHeight(1000)};
  font-weight: 700;
  color: ${getThemedColor('neutral', 900)};
`

export const emptyCardDescriptionStyles = css`
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 400;
  color: ${getThemedColor('neutral', 800)};
`
