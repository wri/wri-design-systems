// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import Slider from '.'

const meta = {
  title: 'Forms/Controls/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',

    docs: {
      description: {
        component: 'Range slider for selecting a value within a range.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    marks: { description: '`marks` content', control: false },
    isCentred: { description: '`isCentred` flag', control: 'boolean' },
    colors: {
      description:
        'Deprecated. Use the `GradientSlider` component for gradient tracks',
      control: false,
    },
  },
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Continuous: Story = {
  args: {
    width: '15.625rem',
    min: 0,
    max: 100,
    value: [50],
  },
}

export const Discrete: Story = {
  args: {
    width: '15.625rem',
    min: 0,
    max: 100,
    value: [50],
    marks: [
      { value: 0, label: 0 },
      { value: 25, label: 25 },
      { value: 50, label: 50 },
      { value: 75, label: 75 },
      { value: 100, label: 100 },
    ],
  },
}

export const DiscreteWithSteps: Story = {
  args: {
    width: '15.625rem',
    min: 0,
    max: 100,
    value: [50],
    marks: [
      { value: 0, label: 0 },
      { value: 25, label: 25 },
      { value: 50, label: 50 },
      { value: 75, label: 75 },
      { value: 100, label: 100 },
    ],
    step: 25,
  },
}

export const Range: Story = {
  args: {
    width: '15.625rem',
    min: 0,
    max: 100,
    value: [20, 80],
  },
}

export const Centred: Story = {
  args: {
    width: '15.625rem',
    min: 0,
    max: 100,
    value: [50],
    isCentred: true,
  },
}

export const Disabled: Story = {
  args: {
    width: '15.625rem',
    min: 0,
    max: 100,
    value: [50],
    disabled: true,
  },
}

export const Gradient: Story = {
  args: {
    width: '15.625rem',
    min: 0,
    max: 100,
    value: [23, 81],
    colors: ['#fffbc2', '#fd893b', '#a40026'],
  },
}
