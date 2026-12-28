// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import GradientSlider from '.'

const CONTINUOUS_COLORS = ['#8fd1bd', '#57b087', '#2f8f5b', '#14693e']

const DISCRETE_BANDS = [
  { color: '#d3ecdf', max: 10 },
  { color: '#8fd1bd', max: 20 },
  { color: '#57b087', max: 30 },
  { color: '#2f8f5b', max: 40 },
  { color: '#14693e' },
]

const BOUNDARY_MARKS = [0, 10, 20, 30, 40, 50].map((value) => ({
  value,
  label: value,
}))

// The slider fills its parent container; the decorator provides that
// container, overridable per story through `parameters.width`.
const meta = {
  title: 'Forms/Controls/GradientSlider',
  component: GradientSlider,
  decorators: [
    (Story, context) => (
      <div style={{ width: context.parameters.width ?? '15rem' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    width: '15rem',
    layout: 'centered',

    docs: {
      description: {
        component:
          'Data visualisation slider for filtering data against a colour scale. Supports a continuous gradient or discrete colour bands, single- or two-handle filtering, configurable value labels and ticks. Fills the width of its parent container.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    bands: {
      description: '`bands` for the discrete variant',
      control: 'object',
    },
    colors: {
      description: '`colors` for the continuous variant',
      control: 'object',
    },
    valueMarks: { description: '`valueMarks` content', control: 'object' },
  },
} satisfies Meta<typeof GradientSlider>

export default meta
type Story = StoryObj<typeof meta>

export const Continuous: Story = {
  args: {
    variant: 'continuous',
    min: 0,
    max: 50,
    filterMode: 'lowerThreshold',
    defaultValue: [20],
    colors: CONTINUOUS_COLORS,
    valueMarks: BOUNDARY_MARKS,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': ['Lower threshold'] as string[],
  },
}

export const Discrete: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'lowerThreshold',
    defaultValue: [20],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    step: 5,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': ['Lower threshold'] as string[],
  },
}

export const DiscreteRange: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'range',
    defaultValue: [15, 35],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    step: 5,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': [
      'Minimum selected value',
      'Maximum selected value',
    ] as string[],
  },
}

export const UpperThreshold: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'upperThreshold',
    defaultValue: [30],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': ['Upper threshold'] as string[],
  },
}

export const MinorTicks: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'lowerThreshold',
    defaultValue: [20],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    step: 2.5,
    showMinorTicks: true,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': ['Lower threshold'] as string[],
  },
}

export const MinMaxLabels: Story = {
  args: {
    variant: 'continuous',
    min: 0,
    max: 50000000,
    filterMode: 'range',
    defaultValue: [10000000, 40000000],
    colors: CONTINUOUS_COLORS,
    valueMarks: [
      { value: 0, label: '0' },
      { value: 25000000, label: '25M' },
      { value: 50000000, label: '50M' },
    ],
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': [
      'Minimum selected value',
      'Maximum selected value',
    ] as string[],
  },
}

export const NoValueLabels: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'lowerThreshold',
    defaultValue: [20],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    showValueLabels: false,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': ['Lower threshold'] as string[],
  },
}

export const NoMajorTicks: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'lowerThreshold',
    defaultValue: [20],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    showMajorTicks: false,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': ['Lower threshold'] as string[],
  },
}

export const Narrow: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'lowerThreshold',
    defaultValue: [20],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    showMinorTicks: true,
    step: 2.5,
    endpointDescriptions: { start: 'Low', end: 'High' },
    'aria-label': ['Lower threshold'] as string[],
  },
  parameters: {
    width: '13.75rem',
    docs: {
      description: {
        story:
          'Below 240px the intermediate value labels, their major ticks and any minor ticks are hidden; only the minimum, maximum and midpoint (when it fits) remain.',
      },
    },
  },
}

export const Disabled: Story = {
  args: {
    variant: 'discrete',
    min: 0,
    max: 50,
    filterMode: 'lowerThreshold',
    defaultValue: [20],
    bands: DISCRETE_BANDS,
    valueMarks: BOUNDARY_MARKS,
    endpointDescriptions: { start: 'Low', end: 'High' },
    disabled: true,
    'aria-label': ['Lower threshold'] as string[],
  },
}
