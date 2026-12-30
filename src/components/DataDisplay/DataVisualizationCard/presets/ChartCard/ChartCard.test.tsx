import type { ReactNode } from 'react'
import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import ChartCard from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../../testUtils').createChakraMock(),
)

jest.mock('@chakra-ui/charts', () => ({
  Chart: {
    Root: ({ children }: { children: ReactNode }) => <div>{children}</div>,
    Legend: ({ title }: { title?: string }) =>
      title ? <div>{title}</div> : null,
    Tooltip: () => null,
  },
  useChart: ({ data }: { data: Record<string, unknown>[] }) => ({
    data,
    key: (name: string) => name,
    color: (fill: string) => fill,
    getTotal: (key: string) =>
      data.reduce((total, item) => total + Number(item[key] ?? 0), 0),
  }),
}))

jest.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  PieChart: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  Pie: ({
    data,
    children,
  }: {
    data: { name: string }[]
    children: ReactNode
  }) => (
    <div data-testid='pie-data' data-count={data?.length}>
      {children}
    </div>
  ),
  Cell: () => null,
  Tooltip: () => null,
  Legend: ({ content }: { content: ReactNode }) => <div>{content}</div>,
}))

describe('ChartCard preset', () => {
  it('renders the card title, chart caption and data with no a11y violations', async () => {
    const { container } = render(<ChartCard />)

    expect(
      screen.getByRole('heading', { name: 'Card title' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Title')).toBeInTheDocument()
    expect(screen.getByTestId('pie-data')).toHaveAttribute('data-count', '5')
    expect(await axe(container)).toHaveNoViolations()
  })
})
