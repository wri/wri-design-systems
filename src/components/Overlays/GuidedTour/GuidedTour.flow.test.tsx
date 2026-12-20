/**
 * Flow coverage with the REAL floating-ui autoUpdate (not mocked): anchors
 * mounted up-front, tour opened later by clicking, then stepped through
 * every arrow alignment.
 */
import { createRef, useRef, useState } from 'react'
import { autoUpdate, useFloating } from '@floating-ui/react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'

import GuidedTour from '.'
import type { GuidedTourStep } from './types'

jest.mock('@floating-ui/react', () => {
  const actual = jest.requireActual('@floating-ui/react')
  return {
    ...actual,
    autoUpdate: jest.fn(actual.autoUpdate),
    useFloating: jest.fn(actual.useFloating),
  }
})

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../testUtils').createChakraMock(),
)

beforeEach(() => {
  const actual = jest.requireActual('@floating-ui/react')
  jest.mocked(autoUpdate).mockImplementation(actual.autoUpdate)
  jest.mocked(useFloating).mockImplementation(actual.useFloating)
})

const FlowHarness = ({
  onTargetActivate,
}: {
  onTargetActivate?: () => void
}) => {
  const [open, setOpen] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const firstRef = useRef<HTMLButtonElement>(null)
  const secondRef = useRef<HTMLButtonElement>(null)
  const thirdRef = useRef<HTMLButtonElement>(null)

  const steps: GuidedTourStep[] = [
    { id: 'intro', title: 'Intro', content: <p>Welcome</p> },
    {
      id: 'datasets',
      anchorRef: firstRef,
      placement: 'bottom',
      arrowAlignment: 'center',
      title: 'Step One',
      content: <p>One</p>,
    },
    {
      id: 'legend',
      anchorRef: secondRef,
      placement: 'right',
      arrowAlignment: 'left',
      title: 'Step Two',
      content: <p>Two</p>,
    },
    {
      id: 'share',
      anchorRef: thirdRef,
      placement: 'top',
      arrowAlignment: 'right',
      title: 'Step Three',
      content: <p>Three</p>,
    },
  ]

  return (
    <div>
      <button ref={firstRef} type='button' onClick={onTargetActivate}>
        Datasets
      </button>
      <button ref={secondRef} type='button'>
        Legend
      </button>
      <button ref={thirdRef} type='button'>
        Share
      </button>
      <button type='button' onClick={() => setOpen(true)}>
        Take the tour
      </button>
      <GuidedTour
        open={open}
        onOpenChange={setOpen}
        steps={steps}
        activeStepIndex={stepIndex}
        onStepChange={setStepIndex}
        onFinish={() => setOpen(false)}
        onSkip={() => setOpen(false)}
      />
    </div>
  )
}

describe('GuidedTour flow (real autoUpdate)', () => {
  it('opens and walks every step without hanging', async () => {
    render(<FlowHarness />)

    fireEvent.click(screen.getByRole('button', { name: 'Take the tour' }))
    expect(screen.getByText('Intro')).toBeInTheDocument()

    // Walk: intro -> datasets (center) -> legend (left) -> share (right)
    fireEvent.click(screen.getByRole('button', { name: 'Start tour' }))
    expect(screen.getByText('Step One')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('Step Two')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(screen.getByText('Step Three')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Start exploring' }))
    await waitFor(() => {
      expect(screen.queryByText('Step Three')).not.toBeInTheDocument()
    })
  }, 10_000)
})

it('retains dialog focus between anchors and returns it to the opener on close', async () => {
  render(<FlowHarness />)
  const opener = screen.getByRole('button', { name: 'Take the tour' })
  opener.focus()
  fireEvent.click(opener)
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toHaveFocus())

  fireEvent.click(screen.getByRole('button', { name: 'Start tour' }))
  await waitFor(() => expect(screen.getByText('Step One')).toBeInTheDocument())
  // Let FloatingFocusManager's cleanup/restore microtasks run before asserting.
  await Promise.resolve()
  expect(dialog).toContainElement(document.activeElement as HTMLElement)

  const next = screen.getByRole('button', { name: 'Next' })
  next.focus()
  fireEvent.click(next)
  await waitFor(() => expect(screen.getByText('Step Two')).toBeInTheDocument())
  await Promise.resolve()
  expect(dialog).toContainElement(document.activeElement as HTMLElement)

  fireEvent.click(screen.getByRole('button', { name: 'Back' }))
  await waitFor(() => expect(screen.getByText('Step One')).toBeInTheDocument())
  await Promise.resolve()
  expect(dialog).toContainElement(document.activeElement as HTMLElement)

  fireEvent.keyDown(dialog, { key: 'Escape' })
  await waitFor(() =>
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument(),
  )
  await waitFor(() => expect(opener).toHaveFocus())
})

it('allows anchor activation while keeping keyboard focus in the dialog', async () => {
  const onTargetActivate = jest.fn()
  render(<FlowHarness onTargetActivate={onTargetActivate} />)
  const opener = screen.getByRole('button', { name: 'Take the tour' })
  opener.focus()
  fireEvent.click(opener)
  fireEvent.click(screen.getByRole('button', { name: 'Start tour' }))
  const dialog = screen.getByRole('dialog')
  await waitFor(() =>
    expect(dialog).toContainElement(document.activeElement as HTMLElement),
  )

  const anchor = screen.getByText('Datasets', { selector: 'button' })
  anchor.focus()
  fireEvent.click(anchor)
  expect(onTargetActivate).toHaveBeenCalledTimes(1)
  expect(dialog).toBeInTheDocument()
  expect(dialog).toContainElement(document.activeElement as HTMLElement)
})

it('keeps the floating element subscribed across parent updates', async () => {
  const anchorRef = createRef<HTMLButtonElement>()
  const steps: GuidedTourStep[] = [
    {
      id: 'anchor',
      anchorRef,
      title: 'Anchored step',
      content: <p>Body</p>,
    },
  ]
  const tree = (variant: 'light' | 'dark') => (
    <div>
      <button ref={anchorRef} type='button'>
        Anchor
      </button>
      <GuidedTour
        open
        steps={steps}
        activeStepIndex={0}
        variant={variant}
        onOpenChange={() => {}}
        onStepChange={() => {}}
      />
    </div>
  )
  const { rerender } = render(tree('light'))
  await waitFor(() => expect(autoUpdate).toHaveBeenCalled())
  const { results } = jest.mocked(useFloating).mock
  const { refs } = results[results.length - 1].value
  const setFloating = jest.spyOn(refs, 'setFloating')
  rerender(tree('dark'))
  await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument())
  // Install the spy before measuring: replacing the setter itself changes
  // the callback dependency once. Subsequent updates must leave it attached.
  setFloating.mockClear()
  const subscriptions = jest.mocked(autoUpdate).mock.calls.length
  rerender(tree('light'))
  await waitFor(() => expect(screen.getByRole('dialog')).toBeInTheDocument())
  expect(jest.mocked(autoUpdate).mock.calls).toHaveLength(subscriptions)
  expect(setFloating).not.toHaveBeenCalled()
  setFloating.mockRestore()
})
