import { css } from '@emotion/react'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedRadius,
  getThemedSpacing,
} from '../../../../lib/theme'

export const uploadRootStyles = css`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${getThemedSpacing(500)};
  width: 100%;
  min-width: 0;
`

export const uploadDropzoneStyles = (disabled?: boolean) => css`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${getThemedSpacing(300)};
  width: 100%;
  min-height: auto;
  padding: ${getThemedSpacing(800)} ${getThemedSpacing(1200)};
  background-color: ${getThemedColor('neutral', 100)};
  border: ${getThemedBorderWidth(100)} solid ${getThemedColor('neutral', 400)};
  border-radius: ${getThemedRadius(500)};
  box-shadow: 0 0.0625rem 0.125rem 0 #0000000d;
  cursor: ${disabled ? 'not-allowed' : 'pointer'};
  outline: none;

  &:hover {
    background-color: ${disabled
      ? getThemedColor('neutral', 200)
      : getThemedColor('primary', 100)};
  }

  &[data-dragging] {
    border: ${getThemedBorderWidth(100)} solid
      ${getThemedColor('accessible', 'controls-on-neutral-lights')};
    background-color: ${getThemedColor('primary', 100)};
  }

  &:focus-visible {
    background-color: ${getThemedColor('primary', 100)};
    outline: ${getThemedBorderWidth(200)} solid
      ${getThemedColor('primary', 700)};
    outline-offset: ${getThemedSpacing(50)};
  }

  &[data-disabled] {
    background-color: ${getThemedColor('neutral', 200)};
    border: ${getThemedBorderWidth(100)} solid ${getThemedColor('neutral', 300)};
    cursor: not-allowed;

    &:hover {
      background-color: ${getThemedColor('neutral', 200)};
    }
  }
`

export const uploadDropzoneIconStyles = (disabled?: boolean) => css`
  font-size: 1.5rem;
  height: 1.5rem;
  width: 1.5rem;
  color: ${getThemedColor('neutral', disabled ? 600 : 800)};
`

export const uploadHelperTextStyles = (disabled?: boolean) => css`
  color: ${getThemedColor('neutral', disabled ? 600 : 800)};
  font-size: ${getThemedFontSize(400)};
  font-weight: 700;
  line-height: ${getThemedLineHeight(600)};
  text-align: center;
  margin: 0;
`

export const uploadSingleFileRowStyles = (disabled?: boolean) => css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${getThemedSpacing(400)};
  width: 100%;
  min-height: ${getThemedSpacing(1000)};
  padding: ${getThemedSpacing(300)} ${getThemedSpacing(400)};
  background-color: ${getThemedColor('neutral', disabled ? 200 : 100)};
  border: ${getThemedBorderWidth(100)} solid
    ${getThemedColor('neutral', disabled ? 300 : 400)};
  border-radius: ${getThemedRadius(300)};
  box-shadow: 0 0.0625rem 0.125rem 0 #0000000d;
`

export const uploadFileListWrapperStyles = css`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  gap: ${getThemedSpacing(400)};
`

export const uploadFilesHeadingStyles = css`
  color: ${getThemedColor('neutral', 900)};
  font-size: ${getThemedFontSize(400)};
  font-weight: 700;
  line-height: ${getThemedLineHeight(600)};
`

export const uploadFileListStyles = css`
  display: flex;
  flex-direction: column;
  width: 100%;
  margin: 0;
  padding: 0;
`

export const uploadFileItemStyles = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${getThemedSpacing(300)};
  width: 100%;
  padding: ${getThemedSpacing(300)} ${getThemedSpacing(400)};
  border-bottom: ${getThemedBorderWidth(100)} solid
    ${getThemedColor('neutral', 300)};
  list-style: none;
  margin: 0;

  &:first-of-type {
    border-top: ${getThemedBorderWidth(100)} solid
      ${getThemedColor('neutral', 300)};
  }
`

export const uploadSingleFileNameStyles = (disabled?: boolean) => css`
  color: ${getThemedColor('neutral', disabled ? 600 : 800)};
  font-size: ${getThemedFontSize(400)};
  font-weight: 400;
  line-height: ${getThemedLineHeight(600)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const uploadFileNameStyles = (disabled?: boolean) => css`
  color: ${getThemedColor('neutral', disabled ? 600 : 800)};
  font-size: ${getThemedFontSize(400)};
  font-weight: 400;
  line-height: ${getThemedLineHeight(600)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`
