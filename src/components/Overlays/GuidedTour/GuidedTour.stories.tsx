// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { useMemo, useRef, useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import GuidedTour from '.'
import Button from '../../Forms/Actions/Button'
import type { GuidedTourStep } from './types'

const meta = {
  title: 'Overlays/Guided Tour',
  component: GuidedTour,
  parameters: {
    layout: 'centered',

    docs: {
      // Dynamic JSX generation walks the mounted anchor refs and, in React
      // development mode, their circular Fiber/debug data. Use a static
      // example so Storybook does not pretty-print live DOM references.
      source: {
        type: 'code',
        code: `const anchorRef = useRef<HTMLButtonElement>(null)
const [open, setOpen] = useState(false)
const [activeStepIndex, setActiveStepIndex] = useState(0)
const steps = [
  { id: 'intro', title: "What's new", content: <p>Take a quick tour.</p> },
  { id: 'datasets', anchorRef, title: 'Datasets', content: <p>Explore the layers.</p> },
]

return (
  <>
    <button ref={anchorRef}>Datasets</button>
    <button onClick={() => { setActiveStepIndex(0); setOpen(true) }}>Take the tour</button>
    <GuidedTour
      open={open}
      onOpenChange={setOpen}
      steps={steps}
      activeStepIndex={activeStepIndex}
      onStepChange={setActiveStepIndex}
    />
  </>
)`,
      },
      description: {
        component:
          'Step-by-step tour rendered as a standalone overlay. Each anchored step shows a Popover-style arrow and a spotlight cutout around its target; unattached steps float centered as an introduction. The footer carries Back/Next actions, the progress counter sits at the top next to the close button.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story: any) => (
      <div
        style={{
          height: '40rem',
          width: '50rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Story />
      </div>
    ),
  ],
  argTypes: {
    open: { description: '`open` flag', control: 'boolean' },
    onOpenChange: { description: '`onOpenChange` handler', control: false },
    steps: { description: '`steps` value', control: false },
    activeStepIndex: { description: '`activeStepIndex` value', control: false },
    onStepChange: { description: '`onStepChange` handler', control: false },
    onFinish: { description: '`onFinish` handler', control: false },
    onSkip: { description: '`onSkip` handler', control: false },
    variant: {
      description:
        'Deprecated: the tour always renders the light surface, this prop has no effect.',
      options: ['light', 'dark'],
      control: { type: 'inline-radio' },
    },
    closeOnEscape: { description: '`closeOnEscape` value', control: 'boolean' },
    closeOnOutsideClick: {
      description: '`closeOnOutsideClick` value',
      control: 'boolean',
    },
    labels: { description: '`labels` value', control: false },
  },
} satisfies Meta<typeof GuidedTour>

export default meta
type Story = StoryObj<typeof meta>

/** Kept outside the story so the element identity never changes between renders. */
const introTitle = "What's new"
const introBody = 'Take a quick tour to see what is new in the app.'
const stepBodies = [
  'Use the datasets panel to switch between layers.',
  'The legend explains what each color represents.',
  'Export the current view or share a link with your team.',
]

export const GuidedTourStory: Story = {
  args: {
    open: false,
    onOpenChange: () => {},
    steps: [],
    activeStepIndex: 0,
    onStepChange: () => {},
    variant: 'light',
  },
  render: (args) => {
    // Args double as the initial state so the canvas can be deep-linked to a
    // specific step (e.g. `?args=open:true&args=activeStepIndex:2`).
    const [open, setOpen] = useState(args.open ?? false)
    const [stepIndex, setStepIndex] = useState(args.activeStepIndex ?? 0)
    const firstRef = useRef<HTMLButtonElement>(null)
    const secondRef = useRef<HTMLButtonElement>(null)
    const thirdRef = useRef<HTMLButtonElement>(null)

    // Reuse the demo step descriptions across story updates. GuidedTour
    // also supports consumers that build their steps during render.
    const steps: GuidedTourStep[] = useMemo(
      () => [
        {
          id: 'intro',
          title: introTitle,
          content: <p>{introBody}</p>,
        },
        {
          id: 'datasets',
          anchorRef: firstRef,
          placement: 'bottom',
          arrowAlignment: 'left',
          title: 'Datasets',
          content: <p>{stepBodies[0]}</p>,
        },
        {
          id: 'legend',
          anchorRef: secondRef,
          placement: 'right',
          arrowAlignment: 'center',
          title: 'Legend',
          content: <p>{stepBodies[1]}</p>,
        },
        {
          id: 'share',
          anchorRef: thirdRef,
          placement: 'top',
          arrowAlignment: 'right',
          title: 'Share',
          content: <p>{stepBodies[2]}</p>,
        },
      ],
      [firstRef, secondRef, thirdRef],
    )

    const startTour = () => {
      setStepIndex(0)
      setOpen(true)
    }

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '2rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.5rem',
            textAlign: 'center',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.5rem' }}>Guided tour demo</h3>
          <p style={{ margin: 0, maxWidth: '30rem' }}>
            A simple page with three features. Start the tour to walk through
            each of them, or close it at any point with the close button.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Button
            ref={firstRef}
            label='Datasets'
            variant='outline'
            onClick={() => {}}
          />
          <Button
            ref={secondRef}
            label='Legend'
            variant='outline'
            onClick={() => {}}
          />
          <Button
            ref={thirdRef}
            label='Share'
            variant='outline'
            onClick={() => {}}
          />
        </div>

        <Button label='Take the tour' onClick={startTour} />

        <GuidedTour
          {...args}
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
  },
}
