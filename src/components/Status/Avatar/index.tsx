/* eslint-disable react/no-unknown-property */
/** @jsxImportSource @emotion/react */

import { forwardRef } from 'react'
import { Avatar as ChakraAvatar } from '@chakra-ui/react'
import { AvatarProps } from './types'
import { UserIcon } from '../../icons'
import { getThemedColor } from '../../../lib/theme'
import { avatarContainerStyles, avatarFallbackStyles } from './styled'
import { useLabels } from '../../../lib/i18n/useLabels'
import Badge from '../Badge'

const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      name,
      ariaLabel,
      size = 'default',
      customSize,
      src,
      notificationCount,
      badgeSize = 'large',
      customBackgroundColor = '',
      labels,
    },
    ref,
  ) => {
    const l = useLabels('Avatar', labels)

    const hasImage = !!src
    const hasNotification = !!notificationCount && notificationCount > 0

    const avatar = (
      <ChakraAvatar.Root
        aria-label={ariaLabel || name}
        ref={ref}
        css={avatarContainerStyles(
          size,
          customSize,
          customBackgroundColor,
          hasImage,
        )}
        role='img'
      >
        {hasImage && (
          <ChakraAvatar.Image
            src={src}
            alt={ariaLabel || name || 'Avatar image'}
          />
        )}
        {!hasImage && name && (
          <ChakraAvatar.Fallback name={name} css={avatarFallbackStyles(size)} />
        )}

        {!hasImage && !name && (
          <UserIcon
            size='100%'
            style={{
              padding: '15%',
              color: getThemedColor('primary', 800),
            }}
          />
        )}
      </ChakraAvatar.Root>
    )

    if (!hasNotification) {
      return avatar
    }

    return (
      <Badge
        notificationCount={notificationCount}
        size={badgeSize}
        labels={{ unreadMessagesLabel: l.unreadMessagesLabel }}
      >
        {avatar}
      </Badge>
    )
  },
)

export default Avatar
