import { css } from '@emotion/react'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedRadius,
  getThemedSpacing,
} from '../../../../../lib/theme'

export const profileCardWrapperStyles = css`
  width: 22.5rem;
  max-width: 100%;
`

export const profileCardContentStyles = css`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${getThemedSpacing(200)};
  width: 100%;
`

export const profileCardTitleStyles = css`
  display: flex;
  flex-direction: column;
  gap: ${getThemedSpacing(100)};
  width: 100%;
`

export const profileCardNameStyles = css`
  font-size: ${getThemedFontSize(600)};
  line-height: ${getThemedLineHeight(700)};
  font-weight: 700;
  color: ${getThemedColor('primary', 900)};
`

export const profileCardJobRoleStyles = css`
  font-size: ${getThemedFontSize(500)};
  line-height: ${getThemedLineHeight(700)};
  font-weight: 400;
  color: ${getThemedColor('neutral', 800)};
`

export const profileCardDescriptionStyles = css`
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 400;
  color: ${getThemedColor('neutral', 700)};
`

export const profileCardFooterContainerStyles = css`
  display: flex;
  flex-direction: column;
  gap: ${getThemedSpacing(300)};
`

export const profileCardFooterItemStyles = css`
  display: flex;
  align-items: center;
  gap: ${getThemedSpacing(200)};
  font-size: ${getThemedFontSize(400)};
  line-height: ${getThemedLineHeight(600)};
  font-weight: 400;
  color: ${getThemedColor('neutral', 700)};
`

export const profileCardFooterItemIconStyles = css`
  height: 1rem;
  width: 1rem;
  color: ${getThemedColor('neutral', 800)};
`
