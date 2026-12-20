import { createRef } from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { axe } from 'jest-axe'

import GuidedTour from '.'
import { guidedTourArrowStyles } from './styled'
import type { GuidedTourStep } from './types'

jest.mock('@floating-ui/react', () => {
  const actual = jest.requireActual('@floating-ui/react')
  return {
    ...actual,
    autoUpdate: () => () => {},
  }
})

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../testUtils').createChakraMock(),
)

const anchorRefs = [
  createRef<HTMLButtonElement>(),
  createRef<HTMLButtonElement>(),
  createRef<HTMLButtonElement>(),
]

const steps: GuidedTourStep[] = [
  {
    id: 'step-1',
    anchorRef: anchorRefs[0],
    title: 'Layers',
    content: <div>Step one body</div>,
  },
  {
    id: 'step-2',
    anchorRef: anchorRefs[1],
    title: 'Legend',
    content: <div>Step two body</div>,
  },
  {
    id: 'step-3',
    anchorRef: anchorRefs[2],
    title: 'Share',
    content: <div>Step three body</div>,
  },
]

const renderTour = (activeStepIndex = 0, extraProps = {}) => {
  const onStepChange = jest.fn()
  const onFinish = jest.fn()
  const onSkip = jest.fn()
  const onOpenChange = jest.fn()

  const utils = render(
    <div>
      <button ref={anchorRefs[0]} type='button'>
        Anchor 0
      </button>
      <button ref={anchorRefs[1]} type='button'>
        Anchor 1
      </button>
      <button ref={anchorRefs[2]} type='button'>
        Anchor 2
      </button>
      <GuidedTour
        open
        onOpenChange={onOpenChange}
        steps={steps}
        activeStepIndex={activeStepIndex}
        onStepChange={onStepChange}
        onFinish={onFinish}
        onSkip={onSkip}
        {...extraProps}
      />
    </div>,
  )

  return { ...utils, onStepChange, onFinish, onSkip, onOpenChange }
}

describe('GuidedTour', () => {
  it('renders the first step with its counter and no Back button', () => {
    renderTour(0)

    expect(screen.getByText('Layers')).toBeInTheDocument()
    expect(screen.getByText('1 of 3')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Back' }),
    ).not.toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Start tour' }),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Close tour')).toBeInTheDocument()
  })

  it('navigates to the next and previous steps', () => {
    const { onStepChange } = renderTour(1)

    expect(screen.getByText('2 of 3')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(onStepChange).toHaveBeenCalledWith(2)

    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(onStepChange).toHaveBeenCalledWith(0)
  })

  it('shows a primary Start exploring button on the last step', () => {
    const { onFinish, onSkip, onStepChange } = renderTour(2)

    expect(screen.getByText('3 of 3')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Next' }),
    ).not.toBeInTheDocument()

    const startExploring = screen.getByRole('button', {
      name: 'Start exploring',
    })
    expect(startExploring).toBeInTheDocument()

    fireEvent.click(startExploring)
    expect(onFinish).toHaveBeenCalledTimes(1)
    expect(onSkip).not.toHaveBeenCalled()
    expect(onStepChange).not.toHaveBeenCalled()
  })

  it('calls onSkip when the tour is closed without finishing', () => {
    const { onSkip, onOpenChange } = renderTour(0)

    fireEvent.click(screen.getByLabelText('Close tour'))
    expect(onSkip).toHaveBeenCalledTimes(1)
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('calls onOpenChange(false) when no skip/finish handler is provided', () => {
    const onOpenChange = jest.fn()

    render(
      <div>
        <button ref={anchorRefs[0]} type='button'>
          Anchor 0
        </button>
        <GuidedTour
          open
          onOpenChange={onOpenChange}
          steps={[steps[0]]}
          activeStepIndex={0}
          onStepChange={() => {}}
        />
      </div>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Start exploring' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('renders nothing when closed or when the active step is out of range', () => {
    const { baseElement: closed } = renderTour(0, { open: false })
    expect(closed.querySelector('[aria-label="Guided tour dialog"]')).toBeNull()

    const { baseElement: outOfRange } = renderTour(9)
    expect(
      outOfRange.querySelector('[aria-label="Guided tour dialog"]'),
    ).toBeNull()
  })

  it('renders the dimmed spotlight overlay behind the dialog', () => {
    const { baseElement } = renderTour(0)

    const spotlight = baseElement.querySelector('svg path')
    expect(spotlight).not.toBeNull()
    expect(spotlight?.getAttribute('fill')).toBe('rgba(0, 0, 0, 0.32)')
  })

  it('keeps the spotlight and dialog outside transformed host layouts', () => {
    const anchorRef = createRef<HTMLButtonElement>()
    const { container, baseElement, unmount } = render(
      <div style={{ transform: 'translate(100px, 200px)' }}>
        <button ref={anchorRef} type='button'>
          Target
        </button>
        <GuidedTour
          open
          onOpenChange={() => {}}
          steps={[
            { id: 'target', anchorRef, title: 'Target step', content: 'Body' },
          ]}
          activeStepIndex={0}
          onStepChange={() => {}}
        />
      </div>,
    )
    const dialog = screen.getByRole('dialog')
    const spotlight = baseElement.querySelector('svg')
    expect(spotlight).not.toBeNull()
    expect(spotlight?.tagName.toLowerCase()).toBe('svg')
    expect(container).not.toContainElement(dialog)
    expect(container).not.toContainElement(spotlight as SVGElement)
    expect(document.body).toContainElement(dialog)
    expect(document.body).toContainElement(spotlight as SVGElement)
    unmount()
    expect(document.body).not.toContainElement(dialog)
    expect(document.body).not.toContainElement(spotlight as SVGElement)
  })

  it('renders an arrow for anchored steps and none for unattached steps', () => {
    const anchored = renderTour(0)
    expect(
      anchored.getByRole('dialog').querySelector('div[aria-hidden="true"]'),
    ).not.toBeNull()

    anchored.unmount()

    const unattached = renderTour(0, {
      steps: [
        {
          id: 'intro',
          title: "What's new",
          content: <div>Intro body</div>,
        },
      ],
    })
    expect(
      unattached.getByRole('dialog').querySelector('div[aria-hidden="true"]'),
    ).toBeNull()
    expect(unattached.queryByText('1 of 1')).toBeNull()
    expect(unattached.getByText("What's new")).toBeInTheDocument()
  })

  it('supports label overrides for i18n', () => {
    renderTour(0, {
      labels: {
        stepCounterLabel: (current: number, total: number) =>
          `Paso ${current} de ${total}`,
        startLabel: 'Comenzar',
      },
    })

    expect(screen.getByText('Paso 1 de 3')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Comenzar' })).toBeInTheDocument()
  })

  it('navigates with the arrow keys', () => {
    const first = renderTour(1)

    fireEvent.keyDown(first.getByRole('dialog'), { key: 'ArrowRight' })
    expect(first.onStepChange).toHaveBeenCalledWith(2)

    fireEvent.keyDown(first.getByRole('dialog'), { key: 'ArrowLeft' })
    expect(first.onStepChange).toHaveBeenCalledWith(0)

    first.unmount()

    const last = renderTour(2)
    fireEvent.keyDown(last.getByRole('dialog'), { key: 'ArrowRight' })
    expect(last.onFinish).toHaveBeenCalledTimes(1)
    expect(last.onStepChange).not.toHaveBeenCalled()
  })

  it('rotates the arrow apex outward for every placement', () => {
    expect(guidedTourArrowStyles('bottom', 'center').styles).toContain(
      'rotate(45deg)',
    )
    expect(guidedTourArrowStyles('left', 'center').styles).toContain(
      'rotate(135deg)',
    )
    expect(guidedTourArrowStyles('top', 'center').styles).toContain(
      'rotate(225deg)',
    )
    expect(guidedTourArrowStyles('right', 'center').styles).toContain(
      'rotate(315deg)',
    )
  })

  it('renders with no a11y violations', async () => {
    const { baseElement } = renderTour(0)

    baseElement
      .querySelectorAll('[data-floating-ui-focus-guard]')
      .forEach((guard) => guard.removeAttribute('role'))

    expect(await axe(baseElement)).toHaveNoViolations()
  })
})
