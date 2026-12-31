import { css } from '@emotion/react'
import {
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedSpacing,
} from '../../../../../lib/theme'

export const basicCardWrapperStyles = css`
  width: 25rem;
  max-width: 100%;
`

export const basicCardTitleStyles = css`
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 700;
  color: ${getThemedColor('neutral', 900)};
`

export const basicCardContentHeadingStyles = css`
  font-size: ${getThemedFontSize(700)};
  line-height: ${getThemedLineHeight(800)};
  font-weight: 700;
  color: ${getThemedColor('neutral', 800)};
`

export const basicCardContentDescriptionStyles = css`
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 400;
  color: ${getThemedColor('neutral', 700)};
`

export const basicCardContentListStyles = css`
  padding-left: ${getThemedSpacing(600)};
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 400;
  color: ${getThemedColor('neutral', 700)};
  list-style-type: disc;
`
