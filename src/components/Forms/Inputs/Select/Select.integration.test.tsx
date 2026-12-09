/* eslint-disable class-methods-use-this */
import { serialize, deserialize } from 'v8'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import { axe } from 'jest-axe'
import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import Select from '.'
import { SelectProps } from './types'

const items = [
  { label: 'Colombia', value: 'co', caption: 'South America' },
  { label: 'Brazil', value: 'br', caption: 'Amazon Basin' },
]

const view = (props: Partial<SelectProps>) => (
  <ChakraProvider value={defaultSystem}>
    <Select label='Country' items={items} {...props} />
  </ChakraProvider>
)
const renderSelect = (props: Partial<SelectProps> = {}) => render(view(props))

// Ark's select trigger carries the combobox role, named by the field label.
const getTrigger = () => screen.getByRole('combobox', { name: 'Country' })

// Ark schedules focus and positioning work in animation frames. Flush those
// inside act so each interaction finishes before the next one starts.
const interact = async (action: () => void) => {
  act(action)
  await act(async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 50)
    })
  })
}
const open = async () => {
  await interact(() => fireEvent.click(getTrigger()))
  await waitFor(() =>
    expect(getTrigger()).toHaveAttribute('aria-expanded', 'true'),
  )
}

const originalResizeObserver = window.ResizeObserver
const originalClone = global.structuredClone
const originalScroll = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'scrollIntoView',
)
beforeAll(() => {
  // JSDOM lacks these browser APIs; use Node's clone implementation for recipes.
  global.structuredClone = (value) => deserialize(serialize(value))
  window.ResizeObserver = class {
    observe() {}

    unobserve() {}

    disconnect() {}
  }
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
    configurable: true,
    value: jest.fn(),
  })
})
afterAll(() => {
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

it('shows the selected item caption in the trigger when showCaptionInTrigger is true', () => {
  renderSelect({ defaultValue: ['co'], showCaptionInTrigger: true })

  const trigger = getTrigger()
  expect(within(trigger).getByText('Colombia')).toBeInTheDocument()
  expect(within(trigger).getByText('South America')).toBeInTheDocument()
})

it('does not show the caption in the trigger by default', () => {
  renderSelect({ defaultValue: ['co'] })

  const trigger = getTrigger()
  expect(within(trigger).getByText('Colombia')).toBeInTheDocument()
  expect(within(trigger).queryByText('South America')).not.toBeInTheDocument()
})

it('renders option labels and captions in the dropdown', async () => {
  renderSelect({ defaultValue: ['co'], showCaptionInTrigger: true })
  await open()

  const listbox = screen.getByRole('listbox')
  expect(within(listbox).getByText('Colombia')).toBeInTheDocument()
  expect(within(listbox).getByText('South America')).toBeInTheDocument()
  expect(within(listbox).getByText('Amazon Basin')).toBeInTheDocument()
})

it('renders with no a11y violations when the caption is shown in the trigger', async () => {
  const { container } = renderSelect({
    defaultValue: ['co'],
    showCaptionInTrigger: true,
  })

  expect(await axe(container)).toHaveNoViolations()
})
