import type { Meta, StoryObj } from '@storybook/react'
import ChartCard from '.'

const meta = {
  title: 'Data Display/Data Visualization Card/Preset/Chart Card',
  component: ChartCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Chart card preset matching the WRI Design System Chart card: a titled card with a pie chart and legend.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ChartCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
