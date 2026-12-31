/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import DataVisualizationCard from '../..'
import PieChart from '../../../../../interfaces/Charts/PieChart'
import { chartCardTitleStyles, chartCardWrapperStyles } from './styled'

const chartData = [
  { name: 'Label', value: 10, color: '#7485F7' },
  { name: 'Label', value: 10, color: '#18CD49' },
  { name: 'Label', value: 10, color: '#FFC506' },
  { name: 'Label', value: 10, color: '#E72828' },
  { name: 'Label', value: 10, color: '#C9C9C9' },
]

const ChartCard = () => (
  <div css={chartCardWrapperStyles}>
    <DataVisualizationCard
      header={<h3 css={chartCardTitleStyles}>Card title</h3>}
      content={<PieChart data={chartData} title='Title' />}
    />
  </div>
)

export default ChartCard
