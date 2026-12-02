/** @jsxImportSource @emotion/react */

import { Box, Spinner, Button as ChakraButton } from '@chakra-ui/react'
import { forwardRef } from 'react'
import { ButtonProps } from './types'
import {
  baseButtonStyles,
  primaryButtonStyles,
  secondaryButtonStyles,
  borderlessButtonStyles,
  outlineButtonStyles,
  negativeButtonStyles,
} from './styled'
import { useLabels } from '../../../../lib/i18n/useLabels'

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      label,
      loading,
      variant = 'primary',
      size = 'default',
      disabled,
      leftIcon,
      rightIcon,
      children,
      labels,
      ...rest
    },
    ref,
  ) => {
    const l = useLabels('Button', labels)
    let variantButtonStyles = primaryButtonStyles
    if (variant === 'secondary') {
      variantButtonStyles = secondaryButtonStyles
    } else if (variant === 'borderless') {
      variantButtonStyles = borderlessButtonStyles(size)
    } else if (variant === 'outline') {
      variantButtonStyles = outlineButtonStyles
    } else if (variant === 'negative') {
      variantButtonStyles = negativeButtonStyles
    }

    /**
     * `label` may be any ReactNode, but `aria-label` only accepts a string.
     * Only use it as the accessible name when it is plain text; otherwise
     * fall back to an explicit `aria-label`.
     */
    const getAriaLabel = (): string | undefined => {
      if (loading) {
        return l.loadingLabel
      }

      if (rest['aria-label']) {
        return rest['aria-label']
      }

      return typeof label === 'string' ? label : undefined
    }

    const hasContent = label || children

    const iconGap = 2

    const { css: externalCss, ...restWithoutCss } = rest

    return (
      <ChakraButton
        aria-label={getAriaLabel()}
        css={[
          baseButtonStyles(size),
          variantButtonStyles,
          ...(externalCss ? [externalCss].flat() : []),
        ]}
        disabled={disabled || loading}
        aria-disabled={disabled || loading}
        ref={ref}
        {...restWithoutCss}
      >
        {leftIcon && !loading ? (
          <Box
            marginRight={hasContent ? iconGap : 0}
            display='flex'
            alignItems='center'
          >
            {leftIcon}
          </Box>
        ) : null}
        {!rightIcon && loading ? (
          <Spinner size='sm' marginRight={hasContent ? iconGap : 0} />
        ) : null}
        {children || label}
        {rightIcon && !loading ? (
          <Box
            marginLeft={hasContent ? iconGap : 0}
            display='flex'
            alignItems='center'
          >
            {rightIcon}
          </Box>
        ) : null}
        {!!rightIcon && loading ? (
          <Spinner size='sm' marginLeft={hasContent ? iconGap : 0} />
        ) : null}
      </ChakraButton>
    )
  },
)

export default Button
