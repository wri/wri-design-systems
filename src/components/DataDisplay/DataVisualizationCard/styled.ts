import { css } from '@emotion/react'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedRadius,
  getThemedSpacing,
} from '../../../lib/theme'

export const dataVisualizationCardContainerStyles = css`
  display: flex;
  flex-direction: column;
  gap: ${getThemedSpacing(400)};
  width: 100%;
  padding-top: ${getThemedSpacing(400)};
  padding-bottom: ${getThemedSpacing(400)};
  overflow: hidden;
  box-sizing: border-box;
  background-color: ${getThemedColor('neutral', 100)};
  border: ${getThemedBorderWidth(100)} solid ${getThemedColor('neutral', 300)};
  border-radius: ${getThemedRadius(500)};
  box-shadow: 0 0.0625rem 0.125rem 0 #0000000d;
`

export const dataVisualizationCardHeaderStyles = css`
  padding-left: ${getThemedSpacing(400)};
  padding-right: ${getThemedSpacing(400)};
`

export const dataVisualizationCardContentStyles = (noXPadding: boolean) => css`
  flex: 1;
  min-height: 0;
  padding-right: ${noXPadding ? 0 : getThemedSpacing(400)};
  padding-left: ${noXPadding ? 0 : getThemedSpacing(400)};
  overflow-y: auto;
`

export const dataVisualizationCardFooterStyles = css`
  padding-left: ${getThemedSpacing(400)};
  padding-right: ${getThemedSpacing(400)};
`
