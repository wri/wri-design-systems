import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import DatePicker from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../testUtils').createChakraMock(),
)

describe('DatePicker — accessibility', () => {
  it('renders single variant with label and caption and has no violations', async () => {
    const { container } = render(
      <DatePicker
        label='Start date'
        caption='Pick one date'
        placeholder='Select a date'
      />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders range variant with no violations', async () => {
    const { container } = render(
      <DatePicker label='Date range' variant='range' />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders the small size with no violations', async () => {
    const { container } = render(
      <DatePicker
        label='Start date'
        size='small'
        placeholder='Select a date'
      />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('hides optional label by default for non-required fields', () => {
    const { container } = render(<DatePicker label='Start date' />)

    expect(container.textContent).not.toContain('(optional)')
  })

  it('shows the lowercase optional label when showOptionalLabel is true', () => {
    const { container } = render(
      <DatePicker label='Start date' showOptionalLabel />,
    )

    expect(container.textContent).toContain('(optional)')
  })

  it('shows the required symbol for required fields', () => {
    render(<DatePicker label='Start date' required />)

    expect(screen.getByLabelText('required')).toBeInTheDocument()
  })

  it('renders the error message when provided', () => {
    render(
      <DatePicker label='Start date' errorMessage='Please select a date' />,
    )

    expect(screen.getByText('Please select a date')).toBeInTheDocument()
  })
})

describe('DatePicker — structure', () => {
  it('renders one input labelled "Date" in single variant', () => {
    render(<DatePicker label='Field' />)

    expect(screen.getByLabelText('Date')).toBeInTheDocument()
    expect(screen.queryByLabelText('Start date')).not.toBeInTheDocument()
    expect(screen.queryByLabelText('End date')).not.toBeInTheDocument()
  })

  it('renders both inputs in range variant', () => {
    render(<DatePicker label='Date range' variant='range' />)

    expect(screen.getByLabelText('Start date')).toBeInTheDocument()
    expect(screen.getByLabelText('End date')).toBeInTheDocument()
  })

  it('applies string placeholder to every input', () => {
    render(
      <DatePicker label='Date range' variant='range' placeholder='mm/yyyy' />,
    )

    expect(screen.getByLabelText('Start date')).toHaveAttribute(
      'placeholder',
      'mm/yyyy',
    )
    expect(screen.getByLabelText('End date')).toHaveAttribute(
      'placeholder',
      'mm/yyyy',
    )
  })

  it('applies distinct placeholders per range input', () => {
    render(
      <DatePicker
        label='Date range'
        variant='range'
        placeholder={{ start: 'From', end: 'To' }}
      />,
    )

    expect(screen.getByLabelText('Start date')).toHaveAttribute(
      'placeholder',
      'From',
    )
    expect(screen.getByLabelText('End date')).toHaveAttribute(
      'placeholder',
      'To',
    )
  })
})

describe('DatePicker — popup', () => {
  it('renders calendar navigation with accessible names', () => {
    render(<DatePicker label='Start date' />)

    expect(
      screen.getByRole('button', { name: 'Previous month' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Next month' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Month')).toBeInTheDocument()
    expect(screen.getByLabelText('Year')).toBeInTheDocument()
  })

  it('renders the Today button', () => {
    render(<DatePicker label='Start date' />)

    expect(screen.getByText('Today')).toBeInTheDocument()
  })

  it('renders month options from the machine api', () => {
    render(<DatePicker label='Start date' />)

    expect(
      screen.getByRole('menuitem', { name: 'January' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('menuitem', { name: 'December' }),
    ).toBeInTheDocument()
  })
})

describe('DatePicker — labels override', () => {
  it('uses custom labels for inputs and popup controls', () => {
    render(
      <DatePicker
        label='Date range'
        variant='range'
        labels={{
          startDate: 'Desde',
          endDate: 'Hasta',
          todayLabel: 'Hoy',
          prevMonthLabel: 'Mes anterior',
          nextMonthLabel: 'Mes siguiente',
          monthSelectLabel: 'Mes',
          yearSelectLabel: 'Año',
        }}
      />,
    )

    expect(screen.getByLabelText('Desde')).toBeInTheDocument()
    expect(screen.getByLabelText('Hasta')).toBeInTheDocument()
    expect(screen.getByText('Hoy')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Mes anterior' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Mes')).toBeInTheDocument()
  })
})
