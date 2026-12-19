// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import RadioListStory from '.'
import type { RadioListProps } from './types'

const meta = {
  title: 'Forms/Inputs/Radio List',
  component: RadioListStory,
  parameters: {
    layout: 'centered',

    docs: {
      description: {
        component:
          'Pre-composed list of radio options. Use `items` to define options.',
      },
    },
  },
  tags: ['autodocs'],
  args: { onCheckedChange: fn() },
  decorators: [
    (Story: any) => (
      <div style={{ width: '22.875rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { description: '`label` text', control: 'text' },
    caption: { description: '`caption` text', control: 'text' },
    name: { description: '`name` text', control: 'text' },
    radios: { description: '`radios` value', control: false },
    value: { description: '`value` text (controlled)', control: 'text' },
    onCheckedChange: {
      description: '`onCheckedChange` handler',
      control: false,
    },
    errorMessage: { description: '`errorMessage` text', control: 'text' },
    horizontal: { description: '`horizontal` flag', control: 'boolean' },
    required: { description: '`required` flag', control: 'boolean' },
    showOptionalLabel: {
      description:
        'Shows the "(optional)" suffix for non-required fields — Default: false',
      control: 'boolean',
    },
    variant: {
      description: '`variant` variant',
      control: { type: 'select' },
      options: ['default', 'card'],
    },
    labels: { description: '`labels` value', control: false },
  },
} satisfies Meta<typeof RadioListStory>

export default meta
type Story = StoryObj<typeof meta>

const InteractiveRadioList = ({
  value: initialValue,
  ...props
}: RadioListProps) => {
  const [value, setValue] = useState(initialValue)

  return (
    <RadioListStory
      {...props}
      value={value}
      onCheckedChange={(_, selectedValue) => setValue(selectedValue)}
    />
  )
}

const renderInteractive = (args: RadioListProps) => (
  <InteractiveRadioList key={args.value} {...args} />
)

export const RadioList: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    name: 'radio-list-1',
    radios: [
      {
        children: 'Radio 1',
        value: 'radio-1',
      },
      {
        children: 'Radio 2',
        value: 'radio-2',
      },
      {
        children: 'Radio 3',
        value: 'radio-3',
      },
    ],
    required: true,
  },
}

export const Optional: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    name: 'radio-list-optional',
    radios: [
      {
        children: 'Radio 1',
        value: 'radio-1',
      },
      {
        children: 'Radio 2',
        value: 'radio-2',
      },
      {
        children: 'Radio 3',
        value: 'radio-3',
      },
    ],
    showOptionalLabel: true,
  },
}

export const WithValue: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    name: 'radio-list-2',
    value: 'radio-2',
    radios: [
      {
        children: 'Radio 1',
        value: 'radio-1',
      },
      {
        children: 'Radio 2',
        value: 'radio-2',
      },
      {
        children: 'Radio 3',
        value: 'radio-3',
      },
    ],
    required: true,
  },
  render: renderInteractive,
}

export const Horizontal: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    name: 'radio-list-3',
    value: 'radio-2',
    radios: [
      {
        children: 'Radio 1',
        value: 'radio-1',
      },
      {
        children: 'Radio 2',
        value: 'radio-2',
      },
      {
        children: 'Radio 3',
        value: 'radio-3',
      },
    ],
    required: true,
    horizontal: true,
  },
  render: renderInteractive,
}

export const WithErrorMessage: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    name: 'radio-list-2',
    value: 'radio-2',
    errorMessage: 'Error Message',
    radios: [
      {
        children: 'Radio 1',
        value: 'radio-1',
      },
      {
        children: 'Radio 2',
        value: 'radio-2',
      },
      {
        children: 'Radio 3',
        value: 'radio-3',
      },
    ],
    required: true,
  },
  render: renderInteractive,
}

export const CardVariant: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    name: 'radio-list-2',
    value: 'radio-2',
    radios: [
      {
        children: 'Radio 1',
        value: 'radio-1',
      },
      {
        children: 'Radio 2',
        value: 'radio-2',
      },
      {
        children: 'Radio 3',
        value: 'radio-3',
      },
    ],
    variant: 'card',
    required: true,
  },
  render: (args) => (
    <div style={{ width: '22.875rem' }}>
      <InteractiveRadioList key={args.value} {...args} />
    </div>
  ),
}

export const CardVariantWithErrorMessage: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    name: 'radio-list-2',
    value: 'radio-2',
    errorMessage: 'Error Message',
    radios: [
      {
        children: 'Radio 1',
        value: 'radio-1',
      },
      {
        children: 'Radio 2',
        value: 'radio-2',
      },
      {
        children: 'Radio 3',
        value: 'radio-3',
      },
    ],
    variant: 'card',
    required: true,
  },
  render: (args) => (
    <div style={{ width: '22.875rem' }}>
      <InteractiveRadioList key={args.value} {...args} />
    </div>
  ),
}
