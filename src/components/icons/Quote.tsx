// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import { Icon, IconProps } from '@chakra-ui/react'

export const QuoteIcon = (props: IconProps) => (
  <Icon {...props}>
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width='16'
      height='16'
      viewBox='0 0 16 16'
      fill='none'
    >
      <path
        d='M0 8.84375H4.1875V10.0653C4.1875 10.7632 3.61975 11.3309 2.92188 11.3309H1.3125V14.4559H2.92188C5.3429 14.4559 7.3125 12.4863 7.3125 10.0653V1.53125H0V8.84375Z'
        fill='currentColor'
      />
      <path
        d='M8.6875 1.53125V8.84375H12.875V10.0653C12.875 10.7632 12.3073 11.3309 11.6094 11.3309H10V14.4559H11.6094C14.0304 14.4559 16 12.4863 16 10.0653V1.53125L8.6875 1.53125Z'
        fill='currentColor'
      />
    </svg>
  </Icon>
)
