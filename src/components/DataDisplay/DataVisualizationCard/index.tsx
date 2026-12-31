/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import { useId } from 'react'
import {
  dataVisualizationCardContainerStyles,
  dataVisualizationCardContentStyles,
  dataVisualizationCardFooterStyles,
  dataVisualizationCardHeaderStyles,
} from './styled'
import { DataVisualizationCardProps } from './types'

const DataVisualizationCard = ({
  header,
  content,
  footer,
  noXPadding = false,
}: DataVisualizationCardProps) => {
  const headerId = useId()

  return (
    <div
      role={header ? 'region' : undefined}
      aria-labelledby={header ? headerId : undefined}
      css={dataVisualizationCardContainerStyles}
    >
      {header ? (
        <div id={headerId} css={dataVisualizationCardHeaderStyles}>
          {header}
        </div>
      ) : null}
      <div css={dataVisualizationCardContentStyles(noXPadding)}>{content}</div>
      {footer ? (
        <div css={dataVisualizationCardFooterStyles}>{footer}</div>
      ) : null}
    </div>
  )
}

export default DataVisualizationCard
