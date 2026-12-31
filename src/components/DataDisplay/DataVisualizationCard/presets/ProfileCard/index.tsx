/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import DataVisualizationCard from '../..'
import { InfoIcon, LaunchIcon } from '../../../../icons'
import Avatar from '../../../../Status/Avatar'
import {
  profileCardFooterItemStyles,
  profileCardFooterContainerStyles,
  profileCardContentStyles,
  profileCardDescriptionStyles,
  profileCardJobRoleStyles,
  profileCardNameStyles,
  profileCardTitleStyles,
  profileCardWrapperStyles,
  profileCardFooterItemIconStyles,
} from './styled'

const ProfileCard = () => (
  <div css={profileCardWrapperStyles}>
    <DataVisualizationCard
      content={
        <div css={profileCardContentStyles}>
          <Avatar name='P N' />
          <div css={profileCardTitleStyles}>
            <h3 css={profileCardNameStyles}>Placeholder Name</h3>
            <p css={profileCardJobRoleStyles}>Job Role</p>
          </div>
          <p css={profileCardDescriptionStyles}>
            Lorem ipsum dolor sit amet consectetur. Mauris urna nisl quis cras
            amet vestibulum. Commodo mi quis augue sollicitudin pharetra euismod
            vitae massa. Nunc ullamcorper elementum vulputate semper.
          </p>
        </div>
      }
      footer={
        <div css={profileCardFooterContainerStyles}>
          <div css={profileCardFooterItemStyles}>
            <LaunchIcon css={profileCardFooterItemIconStyles} />
            <span>placeholder@company.com</span>
          </div>
          <div css={profileCardFooterItemStyles}>
            <InfoIcon css={profileCardFooterItemIconStyles} />
            <span>+44 (0) 751-235-6789</span>
          </div>
        </div>
      }
    />
  </div>
)

export default ProfileCard
