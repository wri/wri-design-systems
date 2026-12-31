import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import ErrorCard from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../../testUtils').createChakraMock(),
)

describe('ErrorCard preset', () => {
  it('renders the error state message and reload action with no a11y violations', async () => {
    const { container } = render(<ErrorCard />)

    const heading = screen.getByRole('heading', {
      name: 'Unable to load chart',
    })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveStyle({
      fontSize: '2.25rem',
      lineHeight: '2.75rem',
      fontWeight: '700',
    })

    const reloadButton = screen.getByRole('button', { name: 'Reload' })
    expect(reloadButton).toHaveStyle({
      textDecoration: 'underline',
    })

    const state = heading.parentElement
    expect(state).toHaveStyle({
      alignItems: 'center',
    })

    expect(container.querySelector('svg')).not.toBeNull()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
