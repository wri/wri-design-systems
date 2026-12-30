import type { AvatarLabels } from '../../../lib/i18n/types'
import type { SizeValue } from '../../../lib/sizing'
import type { BadgeSize } from '../Badge/types'

export type { AvatarLabels }

export type AvatarProps = {
  /** Name used for the initials fallback and the default aria-label */
  name: string
  /** Accessible name for the avatar; defaults to the name */
  ariaLabel?: string
  /** Avatar size preset (`small` 32px or `default` 44px); defaults to `'default'` */
  size?: 'small' | 'default'
  /** Image source of the avatar */
  src?: string
  /** Custom background color of the avatar circle; defaults to `''` */
  customBackgroundColor?: string
  /** Override internal UI labels for internationalization support */
  labels?: Partial<AvatarLabels>
  /**
   * Custom size overriding the size preset
   *
   * @deprecated Favour the predefined sizes from the designs instead of arbitrary custom sizing
   */
  customSize?: SizeValue
  /**
   * Notification count rendered as a Badge overlay
   *
   * @deprecated Use the `NotificationIndicator` component to attach a badge to the Avatar instead
   */
  notificationCount?: number
  /**
   * Size of the notification Badge
   *
   * @deprecated Use the `NotificationIndicator` component to attach a badge to the Avatar instead
   */
  badgeSize?: BadgeSize
}
