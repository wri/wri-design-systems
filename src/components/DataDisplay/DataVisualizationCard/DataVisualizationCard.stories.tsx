import type { Meta, StoryObj } from '@storybook/react'
import DataVisualizationCard from '.'

const meta = {
  title: 'Data Display/Data Visualization Card',
  component: DataVisualizationCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Card container for data visualizations with optional header and footer slots and configurable content padding.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '40rem' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  argTypes: {
    header: {
      description: 'Optional header content rendered above the card body',
      control: false,
    },
    content: {
      description: 'Main card body content',
      control: false,
    },
    footer: {
      description: 'Optional footer content rendered below the card body',
      control: false,
    },
    noXPadding: {
      description: 'Removes the 1rem left/right content padding',
      control: 'boolean',
    },
  },
} satisfies Meta<typeof DataVisualizationCard>

export default meta
type Story = StoryObj<typeof meta>

const header = (
  <div>
    <p>Header</p>
  </div>
)

const content = (
  <div>
    <p>Content</p>
  </div>
)

const footer = (
  <div>
    <p>Footer</p>
  </div>
)

export const Default: Story = {
  args: {
    header,
    content,
    footer,
  },
}

export const WithoutHeader: Story = {
  args: {
    content,
    footer,
  },
}

export const ContentOnly: Story = {
  args: {
    content,
  },
}

export const NoXPadding: Story = {
  args: {
    header,
    content,
    footer,
    noXPadding: true,
  },
}
