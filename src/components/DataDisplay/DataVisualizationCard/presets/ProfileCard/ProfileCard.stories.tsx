import type { Meta, StoryObj } from '@storybook/react'
import ProfileCard from '.'

const meta = {
  title: 'Data Display/Data Visualization Card/Preset/Profile Card',
  component: ProfileCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Profile card preset matching the WRI Design System Profile Card: avatar, title, description, and contact details.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProfileCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
