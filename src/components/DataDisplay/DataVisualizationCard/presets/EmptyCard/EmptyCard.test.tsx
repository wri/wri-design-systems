import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import EmptyCard from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../../testUtils').createChakraMock(),
)

describe('EmptyCard preset', () => {
  it('renders the centered empty state message with no a11y violations', async () => {
    const { container } = render(<EmptyCard />)

    const heading = screen.getByRole('heading', { name: 'No data' })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveStyle({
      fontSize: '2.25rem',
      lineHeight: '2.75rem',
      fontWeight: '700',
    })

    expect(
      screen.getByText('There is no data available for the selected filters.'),
    ).toBeInTheDocument()

    const state = heading.parentElement
    expect(state).toHaveStyle({
      alignItems: 'center',
      textAlign: 'center',
    })

    expect(container.querySelector('svg')).not.toBeNull()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
