import type { Meta, StoryObj } from '@storybook/react'
import BasicCard from '.'

const meta = {
  title: 'Data Display/Data Visualization Card/Preset/Basic Card',
  component: BasicCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Basic card preset matching the WRI Design System Basic Card: a title header with body content.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof BasicCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
