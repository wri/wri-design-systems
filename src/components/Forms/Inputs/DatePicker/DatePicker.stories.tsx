// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { parseDate, toCalendarDate } from '@internationalized/date'
import { format, isValid, parse, parseISO } from 'date-fns'
import DatePicker from '.'
import { DatePickerValue, DatePickerValueChangeDetails } from './types'

const meta = {
  title: 'Forms/Inputs/Date Picker',
  component: DatePicker,
  parameters: {
    layout: 'centered',

    docs: {
      description: {
        component:
          'Calendar input for selecting a single date or a start/end range. Clicking the inline input(s) opens the calendar popup. Dates can also be entered using the locale format or a supplied formatter and parser.',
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
    rangeLabels: { control: 'object' },
    format: { control: false },
    parse: { control: false },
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
    label: 'Select date range',
    variant: 'range',
    rangeLabels: { start: 'Start', end: 'End' },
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

const formatStorySource = (pattern: string, props: string) => ({
  type: 'code' as const,
  code: `import { DatePicker } from '@worldresources/wri-design-systems'
import { parseDate, toCalendarDate } from '@internationalized/date'
import { format, isValid, parse, parseISO } from 'date-fns'

const pattern = '${pattern}'

export default function Example() {
  return (
    <DatePicker
${props}
      format={(date) =>
        format(parseISO(toCalendarDate(date).toString()), pattern)
      }
      parse={(text) => {
        const date = parse(text, pattern, new Date(2026, 0, 1))
        if (!isValid(date) || format(date, pattern) !== text) return undefined
        return parseDate(format(date, 'yyyy-MM-dd'))
      }}
    />
  )
}`,
})

const dayMonthYear = 'dd/MM/yy'
const yearMonthDay = 'yyyy/MM/dd'

export const DayMonthYearFormat: Story = {
  args: {
    label: 'Appointment date',
    locale: 'en-GB',
    placeholder: 'DD/MM/YY',
    defaultValue: [parseDate('2026-04-03')],
    format: (date) =>
      format(parseISO(toCalendarDate(date).toString()), dayMonthYear),
    parse: (text) => {
      const date = parse(text, dayMonthYear, new Date(2026, 0, 1))
      if (!isValid(date) || format(date, dayMonthYear) !== text)
        return undefined
      return parseDate(format(date, 'yyyy-MM-dd'))
    },
  },
  parameters: {
    docs: {
      source: formatStorySource(
        dayMonthYear,
        `      label='Appointment date'
      locale='en-GB'
      placeholder='DD/MM/YY'
      defaultValue={[parseDate('2026-04-03')]}`,
      ),
    },
  },
}

export const YearMonthDayRangeFormat: Story = {
  args: {
    label: 'Travel dates',
    variant: 'range',
    rangeLabels: { start: 'Depart', end: 'Return' },
    placeholder: { start: 'Departure date', end: 'Return date' },
    caption: 'Enter dates as YYYY/MM/DD',
    defaultValue: [parseDate('2026-04-03'), parseDate('2026-04-10')],
    format: (date) =>
      format(parseISO(toCalendarDate(date).toString()), yearMonthDay),
    parse: (text) => {
      const date = parse(text, yearMonthDay, new Date(2026, 0, 1))
      if (!isValid(date) || format(date, yearMonthDay) !== text)
        return undefined
      return parseDate(format(date, 'yyyy-MM-dd'))
    },
  },
  parameters: {
    docs: {
      source: formatStorySource(
        yearMonthDay,
        `      label='Travel dates'
      variant='range'
      rangeLabels={{ start: 'Depart', end: 'Return' }}
      placeholder={{ start: 'Departure date', end: 'Return date' }}
      caption='Enter dates as YYYY/MM/DD'
      defaultValue={[parseDate('2026-04-03'), parseDate('2026-04-10')]}`,
      ),
    },
  },
}
