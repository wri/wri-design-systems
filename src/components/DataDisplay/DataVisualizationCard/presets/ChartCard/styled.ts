import { css } from '@emotion/react'
import {
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
} from '../../../../../lib/theme'

export const chartCardWrapperStyles = css`
  width: 25rem;
  max-width: 100%;
`

export const chartCardTitleStyles = css`
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 700;
  color: ${getThemedColor('neutral', 900)};
`
