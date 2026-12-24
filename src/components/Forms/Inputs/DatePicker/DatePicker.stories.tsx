// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { parseDate } from '@internationalized/date'
import DatePicker from '.'
import { DesignSystemLocaleProvider } from '../../..'
import { DatePickerValue, DatePickerValueChangeDetails } from './types'

const meta = {
  title: 'Forms/Inputs/Date Picker',
  component: DatePicker,
  parameters: {
    layout: 'centered',

    docs: {
      description: {
        component:
          'Calendar input for selecting a single date or a start/end range. Clicking the inline input(s) opens the calendar popup. Use for picking dates from a visual calendar instead of typing them.',
      },
    },
  },
  decorators: [
    (Story: any) => (
      <div style={{ width: '22rem' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  argTypes: {
    variant: {
      description:
        "Selects one date ('single') or a start/end range ('range') — Default: 'single'",
      control: { type: 'select' },
      options: ['single', 'range'],
    },
    label: { description: '`label` text', control: 'text' },
    required: { description: '`required` flag', control: 'boolean' },
    showOptionalLabel: {
      description:
        'Shows the "(optional)" suffix for non-required fields — Default: false',
      control: 'boolean',
    },
    caption: { description: '`caption` text', control: 'text' },
    errorMessage: { description: '`errorMessage` text', control: 'text' },
    size: {
      description: '`size` variant',
      control: { type: 'select' },
      options: ['small', 'default'],
    },
    disabled: { description: '`disabled` flag', control: 'boolean' },
    placeholder: {
      description:
        'Placeholder for the inline input(s) — string applies to every input; { start, end } sets distinct range placeholders. Defaults to a locale-aware format hint (e.g. "mm/dd/yyyy")',
      control: 'text',
    },
    locale: {
      description:
        "BCP 47 locale for calendar content, formatting and parsing — Default: 'en-US'",
      control: 'text',
    },
    timeZone: {
      description: "IANA time zone for the calendar — Default: 'UTC'",
      control: 'text',
    },
    labels: { description: '`labels` value', control: false },
    value: {
      description: '`value` (controlled) — DateValue[]',
      control: false,
    },
    defaultValue: {
      description: '`defaultValue` (uncontrolled initial selection)',
      control: false,
    },
    onChange: {
      description:
        '`onChange` callback — (details: ValueChangeDetails) => void',
      control: false,
    },
    min: {
      description: 'Minimum selectable date (DateValue)',
      control: false,
    },
    max: {
      description: 'Maximum selectable date (DateValue)',
      control: false,
    },
    openOnClick: {
      description:
        'Opens the calendar popup when an inline input is clicked. Set to `false` to open it only via the calendar icon button — Default: true',
      control: 'boolean',
    },
  },
} satisfies Meta<typeof DatePicker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Label',
    placeholder: 'Select a date',
  },
}

export const Range: Story = {
  args: {
    label: 'Label',
    variant: 'range',
    placeholder: { start: 'Start date', end: 'End date' },
  },
}

export const DefaultValue: Story = {
  args: {
    label: 'Label',
    placeholder: 'Select a date',
    defaultValue: [parseDate('2026-01-15')],
  },
}

export const Controlled: Story = {
  args: {
    label: 'Label',
    placeholder: 'Select a date',
  },
  render: (args) => {
    const [value, setValue] = useState<DatePickerValue>([
      parseDate('2026-01-15'),
    ])

    return (
      <>
        <DatePicker
          {...args}
          value={value}
          onChange={(details: DatePickerValueChangeDetails) =>
            setValue(details.value)
          }
        />
        <p style={{ marginTop: 12, fontSize: 14 }}>
          Selected:{' '}
          {value.length > 0
            ? value.map((d) => d.toString()).join(' → ')
            : 'none'}
        </p>
      </>
    )
  },
}

export const MinMax: Story = {
  args: {
    label: 'Label',
    placeholder: 'Select a date',
    min: parseDate('2027-06-10'),
    max: parseDate('2027-06-20'),
  },
}

export const Disabled: Story = {
  args: {
    label: 'Label',
    placeholder: 'Select a date',
    disabled: true,
  },
}

export const Invalid: Story = {
  args: {
    label: 'Label',
    placeholder: 'Select a date',
    errorMessage: 'Please select a valid date',
  },
}

export const LocaleSpanish: Story = {
  args: {
    label: 'Fecha de inicio',
    placeholder: 'Selecciona una fecha',
    locale: 'es-CO',
  },
}

export const Small: Story = {
  args: {
    label: 'Label',
    placeholder: 'Select a date',
    size: 'small',
  },
}

export const Required: Story = {
  args: {
    label: 'Start date',
    placeholder: 'Select a date',
    required: true,
  },
}

export const OptionalLabel: Story = {
  args: {
    label: 'Start date',
    placeholder: 'Select a date',
    showOptionalLabel: true,
  },
}
