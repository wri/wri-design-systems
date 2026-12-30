import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import BasicCard from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../../testUtils').createChakraMock(),
)

describe('BasicCard preset', () => {
  it('renders the title and placeholder content with no a11y violations', async () => {
    const { container } = render(<BasicCard />)

    expect(screen.getByRole('heading', { name: 'Title' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Card content' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Change the “Content” property to:'),
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(['Text', 'List', 'Table', 'Chart'])
    expect(await axe(container)).toHaveNoViolations()
  })

  it('labels the card region with its title', () => {
    render(<BasicCard />)

    const region = screen.getByRole('region', { name: 'Title' })
    const title = screen.getByRole('heading', { name: 'Title' })

    expect(region.getAttribute('aria-labelledby')).toBe(
      title.parentElement?.getAttribute('id'),
    )
  })
})
