import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import DataVisualizationCard from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../testUtils').createChakraMock(),
)

describe('DataVisualizationCard', () => {
  it('renders header, content and footer with no a11y violations', async () => {
    const { container } = render(
      <DataVisualizationCard
        header={<h3>Card header</h3>}
        content={<p>Card content</p>}
        footer={<div>Card footer</div>}
      />,
    )

    expect(
      screen.getByRole('heading', { name: 'Card header' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Card content')).toBeInTheDocument()
    expect(screen.getByText('Card footer')).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('labels the region through the header wrapper id', () => {
    render(
      <DataVisualizationCard
        header={<h3>Overview</h3>}
        content={<p>Body</p>}
      />,
    )

    const region = screen.getByRole('region', { name: 'Overview' })
    const heading = screen.getByRole('heading', { name: 'Overview' })
    const labelId = region.getAttribute('aria-labelledby')

    expect(labelId).toBeTruthy()
    expect(heading.parentElement?.getAttribute('id')).toBe(labelId)
  })

  it('renders a plain container without header and footer', async () => {
    const { container } = render(
      <DataVisualizationCard content={<p>Body only</p>} />,
    )

    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(container.firstElementChild).not.toHaveAttribute('role')
    expect(container.firstElementChild).not.toHaveAttribute('aria-labelledby')
    expect(screen.getByText('Body only')).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('applies vertical padding to the card and horizontal padding to the content', () => {
    render(<DataVisualizationCard content={<p>Card content</p>} />)

    const contentWrapper = screen.getByText('Card content').parentElement
    const cardContainer = contentWrapper?.parentElement

    expect(contentWrapper).toHaveStyle({
      paddingLeft: '1rem',
      paddingRight: '1rem',
    })
    expect(cardContainer).toHaveStyle({
      paddingTop: '1rem',
      paddingBottom: '1rem',
    })
  })

  it('removes horizontal content padding only when noXPadding is set', () => {
    render(<DataVisualizationCard content={<p>Card content</p>} noXPadding />)

    const contentWrapper = screen.getByText('Card content').parentElement

    expect(contentWrapper).toHaveStyle({
      paddingLeft: '0px',
      paddingRight: '0px',
    })
  })
})
