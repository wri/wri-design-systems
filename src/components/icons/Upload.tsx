// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import { Icon, IconProps } from '@chakra-ui/react'

export const UploadIcon = (props: IconProps) => (
  <Icon {...props}>
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
    >
      <path d='M0 13.5H3V21H21V13.5H24V21V24H3H0V13.5Z' fill='currentColor' />
      <rect x='10.5' y='3' width='3' height='15' fill='currentColor' />
      <path
        d='M21 8.41498L18.77 10.5L12 4.17005L5.22998 10.5L3 8.41498L12 0L21 8.41498Z'
        fill='currentColor'
      />
    </svg>
  </Icon>
)
