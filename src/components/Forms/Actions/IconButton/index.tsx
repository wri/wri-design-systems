/** @jsxImportSource @emotion/react */

import { forwardRef } from 'react'
import { Button as ChakraButton } from '@chakra-ui/react'

import { iconButtonStyles } from './styled'
import { IconButtonProps } from './types'

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, disabled, ...rest }, ref) => (
    <ChakraButton
      ref={ref}
      css={iconButtonStyles}
      aria-label={rest['aria-label']}
      disabled={disabled}
      {...rest}
    >
      {icon}
    </ChakraButton>
  ),
)

export default IconButton
