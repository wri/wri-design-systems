import type { Meta, StoryObj } from '@storybook/react'
import ErrorCard from '.'

const meta = {
  title: 'Data Display/Data Visualization Card/Preset/Error Card',
  component: ErrorCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Error card preset matching the WRI Design System Error state: an error icon with a message and a reload action.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ErrorCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
