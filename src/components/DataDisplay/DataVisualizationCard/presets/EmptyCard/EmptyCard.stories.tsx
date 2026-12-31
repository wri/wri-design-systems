import type { Meta, StoryObj } from '@storybook/react'
import EmptyCard from '.'

const meta = {
  title: 'Data Display/Data Visualization Card/Preset/Empty Card',
  component: EmptyCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Empty card preset matching the WRI Design System No Data state: an analysis icon with a message explaining that no data is available.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof EmptyCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
