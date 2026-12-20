import { useRef, useState } from 'react'
import { Button } from '../..'
import GuidedTour from '.'
import DemoWrapper from '../../UI/DemoWrapper'
import type { GuidedTourStep } from './types'
import { InfoIcon } from '../../icons'

const GuidedTourDemo = () => {
  const [open, setOpen] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const firstRef = useRef<HTMLButtonElement>(null)
  const secondRef = useRef<HTMLButtonElement>(null)
  const thirdRef = useRef<HTMLButtonElement>(null)

  const steps: GuidedTourStep[] = [
    {
      id: 'intro',
      title: 'Title',
      content: (
        <p>
          Lorem ipsum dolor sit amet consectetur. Mollis eget velit amet enim
          nunc. Bibendum egestas eget lacus lectus nec.
        </p>
      ),
    },
    {
      id: 'datasets',
      anchorRef: firstRef,
      placement: 'bottom',
      arrowAlignment: 'left',
      title: 'Title 2',
      content: (
        <p>
          Lorem ipsum dolor sit amet consectetur. Mollis eget velit amet enim
          nunc. Bibendum egestas eget lacus lectus nec.
        </p>
      ),
    },
    {
      id: 'legend',
      anchorRef: secondRef,
      placement: 'right',
      arrowAlignment: 'center',
      title: 'Title 3',
      content: (
        <p>
          Lorem ipsum dolor sit amet consectetur. Mollis eget velit amet enim
          nunc. Bibendum egestas eget lacus lectus nec.
        </p>
      ),
    },
    {
      id: 'share',
      anchorRef: thirdRef,
      placement: 'top',
      arrowAlignment: 'right',
      title: 'Title 4',
      content: (
        <p>
          Lorem ipsum dolor sit amet consectetur. Mollis eget velit amet enim
          nunc. Bibendum egestas eget lacus lectus nec.
        </p>
      ),
    },
  ]

  const startTour = () => {
    setStepIndex(0)
    setOpen(true)
  }

  return (
    <DemoWrapper title='Guided Tour'>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '1.5rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Guided tour demo</h3>
          <p style={{ margin: 0 }}>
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
          open={open}
          onOpenChange={setOpen}
          steps={steps}
          activeStepIndex={stepIndex}
          onStepChange={setStepIndex}
          onFinish={() => setOpen(false)}
          onSkip={() => setOpen(false)}
        />
      </div>
    </DemoWrapper>
  )
}

export default GuidedTourDemo
