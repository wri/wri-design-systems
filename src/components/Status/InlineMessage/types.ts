import type { InlineMessageLabels } from '../../../lib/i18n/types'

export type { InlineMessageLabels }

export type InlineMessageSize =
  | 'small'
  | 'large'
  | 'full-width'
  | 'small-full-width'

export type InlineMessageProps = {
  /** Primary message text */
  label: string | React.ReactNode
  /** Secondary message text rendered under the label */
  caption?: string | React.ReactNode
  /** Color scheme of the message */
  variant: 'info-white' | 'info-grey' | 'success' | 'warning' | 'error'
  /** Message size and width. Defaults to `'large'` */
  size?: InlineMessageSize
  /** Icon rendered before the label. Defaults to `<InfoIcon height='1rem' width='1rem' />` */
  icon?: React.ReactNode
  /**
   * Arbitrary content rendered inside the message (e.g. actions, links, custom markup).
   */
  children?: React.ReactNode
  /**
   * Whether the message content is aligned to the right of the message.
   */
  isContentRight?: boolean
  /** Override internal UI labels for internationalization support. */
  labels?: Partial<InlineMessageLabels>
}
