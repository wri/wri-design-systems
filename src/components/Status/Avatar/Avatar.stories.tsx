// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import AvatarStory from '.'
import Tooltip from '../../Overlays/Tooltip'

const meta = {
  title: 'Status/Avatar',
  component: AvatarStory,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    ariaLabel: {
      control: 'text',
    },
    customBackgroundColor: {
      control: 'color',
    },
    labels: {
      control: false,
    },
    name: {
      control: 'text',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'default'],
    },
    src: {
      control: 'text',
    },
    badgeSize: {
      table: { disable: true },
    },
    customSize: {
      table: { disable: true },
    },
    notificationCount: {
      table: { disable: true },
    },
  },
} satisfies Meta<typeof AvatarStory>

export default meta
type Story = StoryObj<typeof meta>

export const Avatar: Story = {
  args: {
    size: 'default',
    name: 'John Doe',
    src: 'https://bit.ly/sage-adebayo',
  },
}

export const Sizes: Story = {
  args: { name: 'John Doe', src: 'https://bit.ly/sage-adebayo' },
  render: (args) => (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <AvatarStory {...args} size='small' />
      <AvatarStory {...args} size='default' />
    </div>
  ),
}

export const NoImage: Story = {
  args: {
    name: 'Heather Perkins',
  },
}

export const WithTooltip: Story = {
  args: {
    name: 'Fenny Delphine',
    src: 'https://i.pravatar.cc/150?u=fenny-delphine',
  },
  render: (args) => (
    <Tooltip content='Fenny Delphine'>
      <AvatarStory {...args} />
    </Tooltip>
  ),
}
