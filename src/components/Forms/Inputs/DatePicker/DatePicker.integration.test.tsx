import { deserialize, serialize } from 'v8'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import { parseDate, today } from '@internationalized/date'
import DatePicker from '.'
import {
  DayMonthYearFormat,
  YearMonthDayRangeFormat,
} from './DatePicker.stories'
import { DatePickerProps } from './types'

const view = (props: Partial<DatePickerProps>) => (
  <ChakraProvider value={defaultSystem}>
    <DatePicker label='Start date' {...props} />
  </ChakraProvider>
)
const renderDatePicker = (props: Partial<DatePickerProps> = {}) =>
  render(view(props))

// Ark schedules focus, positioning and grid navigation in animation frames.
// Flush those inside act so each interaction finishes before the next starts.
const interact = async (action: () => void) => {
  act(action)
  await act(async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 50)
    })
  })
}

const originalIntersectionObserver = window.IntersectionObserver
const originalResizeObserver = window.ResizeObserver
const originalClone = global.structuredClone
const originalScroll = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'scrollIntoView',
)
class MockObserver {
  observe = jest.fn()

  unobserve = jest.fn()

  disconnect = jest.fn()
}

beforeAll(() => {
  // JSDOM lacks these browser APIs; use Node's clone implementation for recipes.
  global.structuredClone = (value) => deserialize(serialize(value))
  window.IntersectionObserver =
    MockObserver as unknown as typeof IntersectionObserver
  window.ResizeObserver = MockObserver
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    value: jest.fn(),
  })
})
afterAll(() => {
  window.IntersectionObserver = originalIntersectionObserver
  window.ResizeObserver = originalResizeObserver
  global.structuredClone = originalClone
  if (originalScroll) {
    Object.defineProperty(
      HTMLElement.prototype,
      'scrollIntoView',
      originalScroll,
    )
  } else {
    delete (HTMLElement.prototype as Partial<HTMLElement>).scrollIntoView
  }
})

const openByClick = async () => {
  const input = screen.getByLabelText('Date')
  await interact(() => fireEvent.click(input))
  await waitFor(() =>
    expect(
      screen.getByRole('button', { name: 'Previous month' }),
    ).toBeInTheDocument(),
  )
}

const clickDay = async (day: number) => {
  const dayButton = screen
    .getAllByRole('button')
    .find(
      (button) =>
        button.textContent === String(day) &&
        !button.hasAttribute('data-outside-range'),
    )

  expect(dayButton).toBeTruthy()
  await interact(() => fireEvent.click(dayButton as HTMLElement))
}

it('opens the popup on input click and closes after selecting a date', async () => {
  const onChange = jest.fn()
  renderDatePicker({ placeholder: 'Select a date', onChange })
  await openByClick()

  expect(screen.getByLabelText('Month')).toBeInTheDocument()
  await clickDay(15)

  const input = screen.getByLabelText('Date') as HTMLInputElement
  await waitFor(() => expect(input.value).not.toBe(''))
  expect(onChange).toHaveBeenCalled()
  await waitFor(() =>
    expect(
      screen.queryByRole('button', { name: 'Previous month' }),
    ).not.toBeInTheDocument(),
  )
})

it('updates the input when typing a date', async () => {
  const onChange = jest.fn()
  renderDatePicker({ placeholder: 'Select a date', onChange })
  await openByClick()

  const input = screen.getByLabelText('Date') as HTMLInputElement
  await interact(() =>
    fireEvent.change(input, { target: { value: '01/15/2026' } }),
  )
  // Zag commits the parsed text on Enter (or blur).
  await interact(() => fireEvent.keyDown(input, { key: 'Enter' }))

  await waitFor(() => expect(onChange).toHaveBeenCalled())
  expect(onChange.mock.calls.at(-1)[0].valueAsString[0]).toContain('2026')
})

it('populates both inputs when a range is selected and restarts on reselect', async () => {
  const onChange = jest.fn()
  render(
    <ChakraProvider value={defaultSystem}>
      <DatePicker
        label='Date range'
        variant='range'
        placeholder='Select a date'
        onChange={onChange}
      />
    </ChakraProvider>,
  )

  const startInput = screen.getByLabelText('Start') as HTMLInputElement
  await interact(() => fireEvent.click(startInput))
  await waitFor(() =>
    expect(
      screen.getByRole('button', { name: 'Previous month' }),
    ).toBeInTheDocument(),
  )

  // First click sets the start, second click completes the range.
  await clickDay(10)
  await waitFor(() => expect(onChange).toHaveBeenCalled())
  await clickDay(20)
  await waitFor(() => {
    const lastCall = onChange.mock.calls.at(-1)[0]
    expect(lastCall.valueAsString).toHaveLength(2)
  })

  const endInput = screen.getByLabelText('End') as HTMLInputElement
  await waitFor(() => expect(startInput.value).not.toBe(''))
  await waitFor(() => expect(endInput.value).not.toBe(''))

  // Selecting again after a complete range restarts from a new start date.
  await interact(() => fireEvent.click(startInput))
  await waitFor(() =>
    expect(
      screen.getByRole('button', { name: 'Previous month' }),
    ).toBeInTheDocument(),
  )
  const callsBefore = onChange.mock.calls.length
  await clickDay(5)
  await waitFor(() => expect(onChange.mock.calls.length).toBe(callsBefore + 1))
  expect(onChange.mock.calls.at(-1)[0].valueAsString).toHaveLength(1)
})

it('navigates to the previous month with the arrow', async () => {
  renderDatePicker({ defaultValue: [parseDate('2026-01-15')] })
  await openByClick()

  const monthTrigger = screen.getByRole('button', { name: 'Month' })
  expect(monthTrigger).toHaveTextContent('January')
  await interact(() =>
    fireEvent.click(screen.getByRole('button', { name: 'Previous month' })),
  )
  expect(monthTrigger).toHaveTextContent('December')
})

it('respects the controlled value and reports changes via onChange', async () => {
  const onChange = jest.fn()
  renderDatePicker({ value: [parseDate('2026-01-15')], onChange })

  const input = screen.getByLabelText('Date') as HTMLInputElement
  await waitFor(() => expect(input.value).toContain('2026'))

  await openByClick()
  await clickDay(20)

  expect(onChange.mock.lastCall[0].value[0].toString()).toBe('2026-01-20')
  await waitFor(() => expect(input.value).toContain('01/15/2026'))
})

it('opens the popup from the calendar trigger when the input is empty', async () => {
  renderDatePicker({ placeholder: 'Select a date' })

  await interact(() =>
    fireEvent.click(screen.getByRole('button', { name: 'Toggle calendar' })),
  )
  await waitFor(() =>
    expect(
      screen.getByRole('button', { name: 'Previous month' }),
    ).toBeInTheDocument(),
  )
})

it('disables the input and keeps the popup closed when disabled', async () => {
  const onChange = jest.fn()
  renderDatePicker({ disabled: true, onChange })
  const input = screen.getByLabelText('Date')

  expect(input).toBeDisabled()
  await interact(() => fireEvent.click(input))
  expect(
    screen.queryByRole('button', { name: 'Previous month' }),
  ).not.toBeInTheDocument()
  expect(onChange).not.toHaveBeenCalled()
})

it('selects a day from the previous month shown in the grid', async () => {
  const onChange = jest.fn()
  renderDatePicker({
    defaultValue: [parseDate('2026-01-15')],
    onChange,
  })
  await openByClick()

  const previousMonthDay = screen.getByRole('button', {
    name: /December 31, 2025/,
  })
  expect(previousMonthDay).toHaveAttribute('data-outside-range')
  await interact(() => fireEvent.click(previousMonthDay))

  expect(onChange.mock.lastCall[0].value[0].toString()).toBe('2025-12-31')
})

it('disables days outside min and max', async () => {
  const onChange = jest.fn()
  const current = today('UTC')
  renderDatePicker({
    min: current.subtract({ days: 2 }),
    max: current.add({ days: 2 }),
    onChange,
  })
  await openByClick()

  const unavailableDays = document.querySelectorAll(
    "[data-part='table-cell-trigger'][data-disabled]",
  )
  expect(unavailableDays.length).toBeGreaterThan(0)

  const callsBefore = onChange.mock.calls.length
  await interact(() => fireEvent.click(unavailableDays[0] as HTMLElement))
  expect(onChange.mock.calls.length).toBe(callsBefore)
})

it('disables the Today button when today is outside min and max', async () => {
  const current = today('UTC')
  renderDatePicker({
    min: current.add({ days: 3 }),
    max: current.add({ days: 10 }),
  })
  await openByClick()

  expect(screen.getByRole('button', { name: 'Today' })).toBeDisabled()
})

const GERMAN_MONTHS = [
  'Januar',
  'Februar',
  'März',
  'April',
  'Mai',
  'Juni',
  'Juli',
  'August',
  'September',
  'Oktober',
  'November',
  'Dezember',
]

it('navigates to the next month with the arrow', async () => {
  renderDatePicker({ defaultValue: [parseDate('2026-12-15')] })
  await openByClick()

  const monthTrigger = screen.getByRole('button', { name: 'Month' })
  expect(monthTrigger).toHaveTextContent('December')
  await interact(() =>
    fireEvent.click(screen.getByRole('button', { name: 'Next month' })),
  )
  expect(monthTrigger).toHaveTextContent('January')
})

it('shows localized month options and changes the visible month', async () => {
  renderDatePicker({
    locale: 'de-DE',
    defaultValue: [parseDate('2026-01-15')],
  })
  await openByClick()

  const monthTrigger = screen.getByRole('button', { name: 'Month' })
  expect(monthTrigger).toHaveTextContent('Januar')

  await interact(() => fireEvent.click(monthTrigger))
  const options = screen.getAllByRole('menuitem')
  expect(options.map((option) => option.textContent)).toEqual(GERMAN_MONTHS)
  await interact(() =>
    fireEvent.click(screen.getByRole('menuitem', { name: 'April' })),
  )
  expect(monthTrigger).toHaveTextContent('April')
  expect(monthTrigger).toHaveAttribute('aria-expanded', 'false')
})

it('opens the year menu with the keyboard and changes the visible year', async () => {
  renderDatePicker({
    defaultValue: [parseDate('2026-04-15')],
    min: parseDate('2025-01-01'),
    max: parseDate('2027-12-31'),
  })
  await openByClick()

  const yearTrigger = screen.getByRole('button', { name: 'Year' })
  expect(yearTrigger).toHaveTextContent('2026')
  await interact(() => yearTrigger.focus())
  await interact(() => fireEvent.keyDown(yearTrigger, { key: 'ArrowDown' }))
  await interact(() =>
    fireEvent.click(screen.getByRole('menuitem', { name: '2027' })),
  )
  expect(yearTrigger).toHaveTextContent('2027')
  expect(screen.getByRole('button', { name: 'Month' })).toHaveTextContent(
    'April',
  )
})

it('selects today and updates the input when Today is clicked', async () => {
  const onChange = jest.fn()
  const timeZone = 'America/Bogota'
  const currentDate = today(timeZone)
  renderDatePicker({
    defaultValue: [currentDate.subtract({ months: 4 })],
    timeZone,
    onChange,
  })
  await openByClick()

  await interact(() =>
    fireEvent.click(screen.getByRole('button', { name: 'Today' })),
  )

  expect(onChange.mock.lastCall[0].value[0].toString()).toBe(
    currentDate.toString(),
  )
  expect(screen.getByLabelText('Date')).toHaveValue(
    currentDate.toDate(timeZone).toLocaleDateString('en-US', { timeZone }),
  )
  expect(screen.getByRole('button', { name: 'Month' })).toHaveTextContent(
    currentDate
      .toDate(timeZone)
      .toLocaleString('en-US', { month: 'long', timeZone }),
  )
  expect(
    document.querySelector('[data-today][data-selected]'),
  ).toBeInTheDocument()
})

it('returns to the current month without replacing a range', async () => {
  const currentDate = today('UTC')
  const onChange = jest.fn()
  renderDatePicker({
    variant: 'range',
    defaultValue: [
      currentDate.subtract({ months: 2 }),
      currentDate.subtract({ months: 1 }),
    ],
    onChange,
  })

  await interact(() =>
    fireEvent.click(screen.getByLabelText('Start', { selector: 'input' })),
  )
  await interact(() =>
    fireEvent.click(screen.getByRole('button', { name: 'Today' })),
  )

  expect(screen.getByRole('button', { name: 'Month' })).toHaveTextContent(
    currentDate
      .toDate('UTC')
      .toLocaleString('en-US', { month: 'long', timeZone: 'UTC' }),
  )
  expect(onChange).not.toHaveBeenCalled()
})

it('closes the popup on Escape', async () => {
  renderDatePicker({ placeholder: 'Select a date' })
  await openByClick()

  await interact(() =>
    fireEvent.keyDown(screen.getByLabelText('Date'), { key: 'Escape' }),
  )

  await waitFor(() =>
    expect(
      screen.queryByRole('button', { name: 'Previous month' }),
    ).not.toBeInTheDocument(),
  )
})

it('renders the default value in the input', async () => {
  renderDatePicker({
    defaultValue: [parseDate('2026-01-15')],
    placeholder: 'Select a date',
  })

  const input = screen.getByLabelText('Date') as HTMLInputElement
  await waitFor(() => expect(input.value).toContain('2026'))
})

it.each(['single', 'range'] as const)(
  'clears the %s selection with the X',
  async (variant) => {
    const onChange = jest.fn()
    const defaultValue = [parseDate('2026-01-15')]
    if (variant === 'range') defaultValue.push(parseDate('2026-01-20'))

    renderDatePicker({ variant, defaultValue, onChange })
    const inputs = screen.getAllByRole('textbox')
    inputs.forEach((input) => expect(input).not.toHaveValue(''))
    expect(
      screen.queryByRole('button', { name: 'Toggle calendar' }),
    ).not.toBeInTheDocument()

    await interact(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Clear selection' })),
    )

    expect(onChange.mock.lastCall[0].value).toEqual([])
    await waitFor(() =>
      inputs.forEach((input) => expect(input).toHaveValue('')),
    )
    expect(inputs[0]).toHaveFocus()
    expect(
      screen.queryByRole('button', { name: 'Clear selection' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Toggle calendar' }),
    ).toBeInTheDocument()
  },
)

it('uses visible range labels independently of custom placeholders', () => {
  renderDatePicker({
    variant: 'range',
    label: 'Travel dates',
    rangeLabels: { start: 'Depart', end: 'Return' },
    placeholder: { start: 'Add departure date', end: 'Add return date' },
  })
  expect(screen.getByRole('textbox', { name: 'Depart' })).toHaveAttribute(
    'placeholder',
    'Add departure date',
  )
  expect(screen.getByRole('textbox', { name: 'Return' })).toHaveAttribute(
    'placeholder',
    'Add return date',
  )
})

it('displays and parses the DD/MM/YY story format on Enter', async () => {
  const onChange = jest.fn()
  renderDatePicker({ ...DayMonthYearFormat.args, onChange })

  const input = screen.getByRole('textbox')
  expect(input).toHaveAttribute('placeholder', 'DD/MM/YY')
  expect(input).toHaveValue('03/04/26')

  await interact(() => fireEvent.focus(input))
  await interact(() =>
    fireEvent.input(input, { target: { value: '04/05/26' } }),
  )
  expect(input).toHaveValue('04/05/26')
  await interact(() => fireEvent.keyDown(input, { key: 'Enter' }))

  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({
      value: [parseDate('2026-05-04')],
      valueAsString: ['04/05/26'],
    }),
  )
})

it('formats a date selected from the calendar using the DD/MM/YY story', async () => {
  const onChange = jest.fn()
  renderDatePicker({ ...DayMonthYearFormat.args, onChange })

  await openByClick()
  await clickDay(15)

  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({
      value: [parseDate('2026-04-15')],
      valueAsString: ['15/04/26'],
    }),
  )
  expect(screen.getByRole('textbox')).toHaveValue('15/04/26')
})

it('parses an edited YYYY/MM/DD return date on blur and preserves the departure', async () => {
  const onChange = jest.fn()
  renderDatePicker({ ...YearMonthDayRangeFormat.args, onChange })

  const depart = screen.getByRole('textbox', { name: 'Depart' })
  const returnDate = screen.getByRole('textbox', { name: 'Return' })
  expect(depart).toHaveAttribute('placeholder', 'Departure date')
  expect(returnDate).toHaveAttribute('placeholder', 'Return date')
  expect(depart).toHaveValue('2026/04/03')
  expect(returnDate).toHaveValue('2026/04/10')

  await interact(() => fireEvent.focus(returnDate))
  await interact(() =>
    fireEvent.input(returnDate, { target: { value: '2026/04/12' } }),
  )
  await interact(() => fireEvent.blur(returnDate))

  expect(onChange).toHaveBeenLastCalledWith(
    expect.objectContaining({
      value: [parseDate('2026-04-03'), parseDate('2026-04-12')],
      valueAsString: ['2026/04/03', '2026/04/12'],
    }),
  )
  expect(depart).toHaveValue('2026/04/03')
  expect(returnDate).toHaveValue('2026/04/12')
})
