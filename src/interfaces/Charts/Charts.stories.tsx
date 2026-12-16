// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import Header from './Header'
import TabsHandler from './Tabs/TabsHandler'

const ChartsComposition = () => {
  const [section, setSection] = useState('overview')

  return (
    <div className='min-h-[calc(100vh-220px)] w-full max-w-360 flex-1 flex flex-col mx-auto py-5'>
      <Header
        metadata={{ total: 63, active: 38, finished: 25 }}
        section={section}
        onSectionChange={setSection}
      />
      <TabsHandler section={section} />
    </div>
  )
}

const meta = {
  title: 'Interfaces/Charts/Portfolio Overview',
  component: ChartsComposition,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Portfolio analytics dashboard with a sticky TabBar, a sidebar nav panel per section (Summary, About the business, Investments, Revenues, Social impact), and recharts-powered cards. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ChartsComposition>

export default meta
type Story = StoryObj<typeof meta>

export const PortfolioOverview: Story = {
  render: () => <ChartsComposition />,
}
