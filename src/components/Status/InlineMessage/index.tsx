/* eslint-disable react/no-unknown-property */
/** @jsxImportSource @emotion/react */

import { InfoIcon } from '../../icons'
import {
  defaultInlineMessageStyles,
  errorInlineMessageStyles,
  infoGreyInlineMessageStyles,
  infoWhiteInlineMessageStyles,
  inlineMessageCaptionContainerStyles,
  inlineMessageCaptionStyles,
  inlineMessageChildrenStyles,
  inlineMessageHeaderStyles,
  inlineMessageTitleStyles,
  successInlineMessageStyles,
  warningInlineMessageStyles,
} from './styled'
import { InlineMessageProps } from './types'
import { useLabels } from '../../../lib/i18n/useLabels'

const InlineMessage = ({
  label,
  caption,
  variant,
  size = 'large',
  icon = <InfoIcon height='1rem' width='1rem' />,
  children,
  isContentRight,
  labels,
}: InlineMessageProps) => {
  const l = useLabels('InlineMessage', labels)
  const contentRight = isContentRight ?? false

  let variantInlineMessageStyles = infoWhiteInlineMessageStyles
  if (variant === 'info-grey') {
    variantInlineMessageStyles = infoGreyInlineMessageStyles
  } else if (variant === 'success') {
    variantInlineMessageStyles = successInlineMessageStyles
  } else if (variant === 'warning') {
    variantInlineMessageStyles = warningInlineMessageStyles
  } else if (variant === 'error') {
    variantInlineMessageStyles = errorInlineMessageStyles
  }
  const liveRole =
    variant === 'error' || variant === 'warning' ? 'alert' : 'status'
  const livePoliteness = liveRole === 'alert' ? 'assertive' : 'polite'

  let captionContent: React.ReactNode = null
  if (typeof caption === 'string') {
    captionContent = (
      <p css={inlineMessageCaptionStyles(size, !!icon)}>{caption}</p>
    )
  } else if (caption) {
    captionContent = (
      <div css={inlineMessageCaptionContainerStyles(size, !!icon)}>
        {caption}
      </div>
    )
  }

  return (
    <div
      css={[
        defaultInlineMessageStyles(size, contentRight),
        variantInlineMessageStyles,
      ]}
      role={liveRole}
      aria-live={livePoliteness}
      aria-roledescription={l.roleDescription}
    >
      <div>
        <div css={inlineMessageHeaderStyles}>
          {icon}
          {typeof label === 'string' ? (
            <p css={inlineMessageTitleStyles(size)}>{label}</p>
          ) : (
            <div css={inlineMessageTitleStyles(size)}>{label}</div>
          )}
        </div>
        {captionContent}
      </div>
      {children ? (
        <div css={inlineMessageChildrenStyles(contentRight, !!icon)}>
          {children}
        </div>
      ) : null}
    </div>
  )
}

export default InlineMessage
