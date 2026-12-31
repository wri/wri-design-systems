import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import ProfileCard from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../../testUtils').createChakraMock(),
)

describe('ProfileCard preset', () => {
  it('renders the profile details and contact info with no a11y violations', async () => {
    const { container } = render(<ProfileCard />)

    expect(
      screen.getByRole('heading', { name: 'Placeholder Name' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Job Role')).toBeInTheDocument()
    expect(
      screen.getByText(/^Lorem ipsum dolor sit amet consectetur\./),
    ).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'P N' })).toBeInTheDocument()
    expect(screen.getByText(/^\S+@\S+\.\S+$/)).toBeInTheDocument()
    expect(screen.getByText(/^\+\d{2} \(\d\) [\d-]+$/)).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
