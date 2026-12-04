import { Blockquote as ChakraBlockquote } from '@chakra-ui/react'

export type BlockquoteProps = Omit<
  ChakraBlockquote.RootProps,
  'colorPalette' | 'variant'
> & {
  /** Quote content */
  children: React.ReactNode
  /** Optional citation source rendered below the quote */
  cite?: React.ReactNode
  /** Additional className applied to the blockquote root */
  className?: string
  /** Quote bar color */
  color?: string
  /** Renders an icon instead of the quote bar - true for the default icon, or pass a custom icon */
  icon?: boolean | React.ReactNode
  /** Aligns the blockquote content */
  justify?: 'start' | 'center' | 'end'
}
