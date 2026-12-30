/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import DataVisualizationCard from '../..'
import { AnalysisIcon } from '../../../../icons'
import {
  emptyCardDescriptionStyles,
  emptyCardIconStyles,
  emptyCardStateStyles,
  emptyCardTitleStyles,
  emptyCardWrapperStyles,
} from './styled'

const EmptyCard = () => (
  <div css={emptyCardWrapperStyles}>
    <DataVisualizationCard
      content={
        <div css={emptyCardStateStyles}>
          <AnalysisIcon
            width='2.5rem'
            height='2.5rem'
            css={emptyCardIconStyles}
          />
          <h3 css={emptyCardTitleStyles}>No data</h3>
          <p css={emptyCardDescriptionStyles}>
            There is no data available for the selected filters.
          </p>
        </div>
      }
    />
  </div>
)

export default EmptyCard
