/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import DataVisualizationCard from '../..'
import { ErrorIcon } from '../../../../icons'
import {
  errorCardIconStyles,
  errorCardReloadStyles,
  errorCardStateStyles,
  errorCardTitleStyles,
  errorCardWrapperStyles,
} from './styled'

const ErrorCard = () => (
  <div css={errorCardWrapperStyles}>
    <DataVisualizationCard
      content={
        <div css={errorCardStateStyles}>
          <ErrorIcon width='2.5rem' height='2.5rem' css={errorCardIconStyles} />
          <h3 css={errorCardTitleStyles}>Unable to load chart</h3>
          <button type='button' css={errorCardReloadStyles}>
            Reload
          </button>
        </div>
      }
    />
  </div>
)

export default ErrorCard
