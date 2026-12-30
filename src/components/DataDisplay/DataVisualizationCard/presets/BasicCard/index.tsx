/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import DataVisualizationCard from '../..'
import {
  basicCardContentDescriptionStyles,
  basicCardContentHeadingStyles,
  basicCardContentListStyles,
  basicCardTitleStyles,
  basicCardWrapperStyles,
} from './styled'

const BasicCard = () => (
  <div css={basicCardWrapperStyles}>
    <DataVisualizationCard
      header={<h3 css={basicCardTitleStyles}>Title</h3>}
      content={
        <div>
          <h4 css={basicCardContentHeadingStyles}>Card content</h4>
          <p css={basicCardContentDescriptionStyles}>
            Change the “Content” property to:
          </p>
          <ul css={basicCardContentListStyles}>
            <li>Text</li>
            <li>List</li>
            <li>Table</li>
            <li>Chart</li>
          </ul>
        </div>
      }
    />
  </div>
)

export default BasicCard
