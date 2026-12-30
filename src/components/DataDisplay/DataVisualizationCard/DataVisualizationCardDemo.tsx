import { DataVisualizationCard } from '../..'
import DemoWrapper from '../../UI/DemoWrapper'
import BasicCard from './presets/BasicCard'
import ProfileCard from './presets/ProfileCard'
import ChartCard from './presets/ChartCard'
import EmptyCard from './presets/EmptyCard'
import ErrorCard from './presets/ErrorCard'

const header = (
  <div>
    <p>Header</p>
  </div>
)

const content = (
  <div>
    <p>Content</p>
  </div>
)

const footer = (
  <div>
    <p>Footer</p>
  </div>
)

const DataVisualizationCardDemo = () => (
  <DemoWrapper title='Data Visualization Card'>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        maxWidth: '40rem',
      }}
    >
      <DataVisualizationCard
        header={header}
        content={content}
        footer={footer}
      />
      <DataVisualizationCard
        header={header}
        content={content}
        footer={footer}
        noXPadding
      />
      <BasicCard />
      <ProfileCard />
      <ChartCard />
      <EmptyCard />
      <ErrorCard />
    </div>
  </DemoWrapper>
)

export default DataVisualizationCardDemo
