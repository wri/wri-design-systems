// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import PageHeaderWithImage from './PageHeaderWithImage'
import PageHeaderWithImageFullWidth from './PageHeaderWithImageFullWidth'
import PageHeaderWithImageAndTabsFullWidth from './PageHeaderWithImageAndTabsFullWidth'

const meta = {
  title: 'Interfaces/Page Header',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Page header compositions: with image slot, full-width variants (icon, no image), and a full-width header with a sticky TabBar. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Option1: Story = {
  render: () => <PageHeaderWithImageAndTabsFullWidth />,
}

export const Option2: Story = {
  render: () => <PageHeaderWithImage />,
}

export const Option3: Story = {
  render: () => <PageHeaderWithImageFullWidth />,
}

export const Option4: Story = {
  render: () => <PageHeaderWithImageFullWidth withIcon />,
}

export const Option5: Story = {
  render: () => <PageHeaderWithImageFullWidth noImage />,
}
