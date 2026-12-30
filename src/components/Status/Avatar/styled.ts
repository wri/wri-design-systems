import { css } from '@emotion/react'
import { resolveSizeValue, pxToRem } from '../../../lib/sizing'
import {
  getThemedBorderWidth,
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedRadius,
  getThemedSpacing,
} from '../../../lib/theme'
import { AvatarProps } from './types'

type AvatarSize = NonNullable<AvatarProps['size']>

export const AVATAR_SIZES: Record<
  AvatarSize,
  {
    boxSize: string
    borderWidth: string
    fontSize: string
    lineHeight: string
    paddingInline: string
  }
> = {
  small: {
    boxSize: pxToRem(32),
    borderWidth: getThemedBorderWidth(200),
    fontSize: getThemedFontSize(300),
    lineHeight: getThemedLineHeight(500),
    paddingInline: getThemedSpacing(100),
  },
  default: {
    boxSize: pxToRem(44),
    borderWidth: getThemedBorderWidth(200),
    fontSize: getThemedFontSize(400),
    lineHeight: getThemedLineHeight(600),
    paddingInline: getThemedSpacing(200),
  },
}

function getSizeConfig(size: AvatarProps['size']) {
  if (size && AVATAR_SIZES[size]) {
    return AVATAR_SIZES[size]
  }

  return AVATAR_SIZES.default
}

function getContainerSize(
  size: AvatarProps['size'],
  customSize?: AvatarProps['customSize'],
) {
  if (customSize != null && customSize !== '') {
    return resolveSizeValue(customSize)
  }

  return getSizeConfig(size).boxSize
}

export function avatarContainerStyles(
  size: AvatarProps['size'],
  customSize: AvatarProps['customSize'],
  customBackgroundColor: string,
  hasImage: boolean,
) {
  const sizeConfig = getSizeConfig(size)
  const containerSize = getContainerSize(size, customSize)
  const { borderWidth, paddingInline } = sizeConfig

  const backgroundColor =
    customBackgroundColor ||
    (hasImage ? 'transparent' : getThemedColor('primary', 300))
  const borderColor = getThemedColor('neutral', 100)
  const textColor = getThemedColor('primary', 800)

  return css`
    height: ${containerSize};
    width: ${containerSize};
    border-radius: ${getThemedRadius(900)};
    background-color: ${backgroundColor};
    border: ${borderWidth} solid ${borderColor};
    color: ${textColor};
    padding-inline: ${hasImage ? '0' : paddingInline};
    box-sizing: border-box;
  `
}

export function avatarFallbackStyles(size: AvatarProps['size']) {
  const { fontSize, lineHeight } = getSizeConfig(size)

  return css`
    font-size: ${fontSize};
    line-height: ${lineHeight};
    font-weight: 700;
    color: inherit;
  `
}
