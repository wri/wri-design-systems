/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */

import {
  FloatingPortal,
  useFloating,
  offset as fOffset,
  flip,
  shift,
  arrow as fArrow,
  autoUpdate,
  useDismiss,
  useRole,
  useInteractions,
} from '@floating-ui/react'
import { useCallback, useEffect, useRef } from 'react'
import Button from '../../Forms/Actions/Button'
import CloseButton from '../../Forms/Actions/CloseButton'
import { useLabels } from '../../../lib/i18n/useLabels'
import { GuidedTourProps } from './types'
import GuidedTourSpotlight from './GuidedTourSpotlight'
import { createArrowAlignmentMiddleware } from './guidedTourAlignment'
import {
  ARROW_SIDE,
  guidedTourActionsStyles,
  guidedTourArrowStyles,
  guidedTourCenteredStyles,
  guidedTourContainerStyles,
  guidedTourContentStyles,
  guidedTourHeaderStyles,
  guidedTourProgressStyles,
  guidedTourTitleStyles,
} from './styled'

const staticSideByPlacement = {
  top: 'bottom',
  right: 'left',
  bottom: 'top',
  left: 'right',
} as const

const isTextField = (element: EventTarget | null) =>
  element instanceof HTMLElement &&
  (element.tagName === 'INPUT' ||
    element.tagName === 'TEXTAREA' ||
    element.tagName === 'SELECT' ||
    element.isContentEditable)

const GuidedTour = ({
  open,
  onOpenChange,
  steps,
  activeStepIndex,
  onStepChange,
  onFinish,
  onSkip,
  closeOnEscape = true,
  closeOnOutsideClick = false,
  labels,
}: GuidedTourProps) => {
  const l = useLabels('GuidedTour', labels)

  const arrowRef = useRef<HTMLDivElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const triggerElementRef = useRef<HTMLElement | null>(null)

  const totalSteps = steps.length
  const step = steps[activeStepIndex]
  const isUnattached = !step?.anchorRef
  const isFirstStep = activeStepIndex === 0
  const isLastStep = activeStepIndex === totalSteps - 1
  const arrowAlignment = step?.arrowAlignment ?? 'center'

  /** Non-finish exit (close button, Escape, outside click). */
  const handleClose = () => {
    if (onSkip) {
      onSkip()
      return
    }
    onOpenChange(false)
  }

  const handleFinish = () => {
    if (onFinish) {
      onFinish()
      return
    }
    onOpenChange(false)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (isTextField(event.target)) return

    if (event.key === 'ArrowLeft' && !isFirstStep) {
      event.preventDefault()
      onStepChange(activeStepIndex - 1)
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault()
      if (isLastStep) {
        handleFinish()
      } else {
        onStepChange(activeStepIndex + 1)
      }
    }
  }

  const {
    refs,
    floatingStyles,
    context,
    middlewareData,
    placement: actualPlacement,
  } = useFloating({
    open,
    onOpenChange: (nextOpen) => {
      if (!nextOpen) handleClose()
    },
    placement: step?.placement ?? 'bottom',
    whileElementsMounted: autoUpdate,
    middleware: [
      fOffset(step?.offset ?? 20),
      createArrowAlignmentMiddleware(arrowAlignment),
      flip({ fallbackAxisSideDirection: 'start' }),
      shift({ padding: 8 }),
      // Only centered arrows need floating-ui's arrow coordinates; edge
      // aligned arrows are positioned with CSS while the middleware above
      // shifts the container to keep the tip on the anchor.
      ...(arrowAlignment === 'center'
        ? [fArrow({ element: arrowRef, padding: 8 })]
        : []),
    ],
  })

  // React detaches and reattaches changed callback refs on every commit.
  // Keep this stable so positioning updates do not clear Floating UI's node
  // and schedule another round of updates.
  const { setFloating, setReference } = refs
  const setFloatingRef = useCallback(
    (node: HTMLDivElement | null) => {
      setFloating(node)
      containerRef.current = node
    },
    [setFloating],
  )

  const anchorElement = step?.anchorRef?.current ?? null

  useEffect(() => {
    setReference(anchorElement)
  }, [anchorElement, setReference])

  const dismiss = useDismiss(context, {
    escapeKey: closeOnEscape,
    outsidePress: closeOnOutsideClick,
  })

  const role = useRole(context, { role: 'dialog' })
  const { getFloatingProps } = useInteractions([dismiss, role])

  /**
   * Move focus into the dialog when the tour opens, and back to the trigger
   * when it closes. On step changes focus is only restored when it would
   * otherwise be lost, so keyboard users keep their place on the actions.
   */
  useEffect(() => {
    if (!open) return undefined

    triggerElementRef.current = document.activeElement as HTMLElement | null
    containerRef.current?.focus()

    return () => {
      const triggerElement = triggerElementRef.current
      if (triggerElement && document.contains(triggerElement)) {
        triggerElement.focus()
      }
      triggerElementRef.current = null
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const container = containerRef.current
    if (!container) return
    const { activeElement } = document
    if (!activeElement || !container.contains(activeElement)) {
      container.focus()
    }
  }, [open, activeStepIndex])

  if (!open || !step || totalSteps === 0) return null

  const basePlacement = actualPlacement.split('-')[0] as
    | 'top'
    | 'right'
    | 'bottom'
    | 'left'
  const staticSide = staticSideByPlacement[basePlacement]
  const { x: arrowX, y: arrowY } = middlewareData.arrow ?? { x: null, y: null }

  const getPrimaryLabel = () => {
    if (isLastStep) return l.endLabel
    if (isFirstStep) return l.startLabel
    return l.nextButtonLabel
  }

  const counter = l.stepCounterLabel(activeStepIndex + 1, totalSteps)

  return (
    // Keep viewport-based spotlight coordinates outside transformed ancestors
    // (for example Storybook's Docs zoom wrapper). Portal the dialog as well
    // so the backdrop and dialog retain their shared stacking order.
    <FloatingPortal>
      {step.spotlight === false ? null : (
        <GuidedTourSpotlight
          anchorElement={isUnattached ? null : anchorElement}
          offset={step.spotlightOffset ?? 8}
          radius={step.spotlightRadius ?? 8}
        />
      )}

      <div
        ref={setFloatingRef}
        style={isUnattached ? undefined : floatingStyles}
        role='dialog'
        aria-modal
        aria-label={l.dialogAriaLabel}
        tabIndex={-1}
        {...getFloatingProps({ onKeyDown: handleKeyDown })}
        css={[
          guidedTourContainerStyles,
          ...(isUnattached ? [guidedTourCenteredStyles] : []),
        ]}
      >
        <div css={guidedTourHeaderStyles}>
          <span css={guidedTourProgressStyles} aria-live='polite'>
            {totalSteps > 1 ? counter : ''}
          </span>
          <CloseButton aria-label={l.closeButtonLabel} onClick={handleClose} />
        </div>

        {step.icon ? (
          <div css={guidedTourTitleStyles}>
            {step.icon}
            <span>{step.title}</span>
          </div>
        ) : (
          <p css={guidedTourTitleStyles}>{step.title}</p>
        )}

        <div css={guidedTourContentStyles}>{step.content}</div>

        <div css={guidedTourActionsStyles}>
          {!isFirstStep ? (
            <Button
              variant='secondary'
              size='small'
              label={l.backButtonLabel}
              onClick={() => onStepChange(activeStepIndex - 1)}
            />
          ) : null}
          <Button
            variant='primary'
            size='small'
            label={getPrimaryLabel()}
            onClick={
              isLastStep
                ? handleFinish
                : () => onStepChange(activeStepIndex + 1)
            }
          />
        </div>

        {!isUnattached ? (
          <div
            ref={arrowRef}
            aria-hidden='true'
            css={guidedTourArrowStyles(
              basePlacement,
              step.arrowAlignment ?? 'center',
            )}
            style={{
              left: arrowX != null ? `${arrowX}px` : undefined,
              top: arrowY != null ? `${arrowY}px` : undefined,
              [staticSide]: `calc(${ARROW_SIDE} / -2)`,
            }}
          />
        ) : null}
      </div>
    </FloatingPortal>
  )
}

export default GuidedTour
