import { css } from '@emotion/react'
import {
  getThemedColor,
  getThemedRadius,
  getThemedSpacing,
} from '../../../../lib/theme'

export const iconButtonStyles = css`
  width: ${getThemedSpacing(500)} !important;
  padding: 0 !important;
  min-width: ${getThemedSpacing(500)} !important;
  height: ${getThemedSpacing(500)};
  border-radius: ${getThemedRadius(200)};
  background-color: ${getThemedColor('neutral', 100)};

  svg {
    width: 0.9375rem;
    height: 0.9375rem;

    path {
      fill: ${getThemedColor('neutral', 800)};
    }
  }

  p {
    color: ${getThemedColor('neutral', 800)};
  }

  &:hover:not(:disabled):not([data-disabled]) {
    background-color: color-mix(
      in srgb,
      ${getThemedColor('primary', 500)} 20%,
      transparent
    );
  }

  &:active:not(:disabled):not([data-disabled]),
  &[aria-pressed='true']:not(:disabled):not([data-disabled]) {
    background-color: color-mix(
      in srgb,
      ${getThemedColor('primary', 500)} 40%,
      transparent
    );
  }

  &:focus-visible {
    outline-color: ${getThemedColor('primary', 700)};
    box-shadow:
      0 0 0 0.125rem ${getThemedColor('neutral', 100)},
      rgba(0, 0, 0, 0.05) 0 0.125rem 0.125rem 0.25rem;
  }

  &:disabled,
  &[data-disabled] {
    background-color: ${getThemedColor('neutral', 200)};
    cursor: not-allowed;
    opacity: 1;

    svg {
      path {
        fill: ${getThemedColor('neutral', 500)};
      }
    }

    p {
      color: ${getThemedColor('neutral', 500)};
    }
  }
`
