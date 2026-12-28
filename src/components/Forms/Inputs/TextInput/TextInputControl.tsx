/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import { forwardRef } from 'react'
import { Input } from '@chakra-ui/react'
import { textInputStyles } from './styled'
import { TextInputProps } from './types'
import { useTabFocus } from '../FieldWrapper/useTabFocus'

// The field controls share styling and focus behavior. Composed inputs can
// let their parent manage the native input value and field wrapper.
const TextInputControl = forwardRef<
  HTMLInputElement,
  Omit<TextInputProps, 'label'> & {
    isFilled?: boolean
    hasEndAdornment?: boolean
  }
>(
  (
    { size = 'default', isFilled, hasEndAdornment, onFocus, onBlur, ...props },
    ref,
  ) => {
    const tabFocus = useTabFocus<HTMLInputElement>(onFocus, onBlur)

    return (
      <Input
        ref={ref}
        focusVisibleRing='none'
        css={textInputStyles(size, isFilled, hasEndAdornment)}
        _placeholder={{ color: 'var(--chakra-colors-neutral-700)' }}
        {...props}
        data-focus-visible={tabFocus.isTabFocused || undefined}
        onFocus={tabFocus.onFocus}
        onBlur={tabFocus.onBlur}
      />
    )
  },
)

export default TextInputControl
