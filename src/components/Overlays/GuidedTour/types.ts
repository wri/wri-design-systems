import type { Placement } from '@floating-ui/react'
import type { GuidedTourLabels } from '../../../lib/i18n/types'

export type { GuidedTourLabels }

/** Position of the arrow along the anchored edge of the container. */
export type GuidedTourArrowAlignment = 'left' | 'center' | 'right'

/** Rect (viewport coordinates) of the spotlight cutout around the anchor. */
export type SpotlightRect = {
  x: number
  y: number
  width: number
  height: number
}

export type GuidedTourStep = {
  /** Stable identifier for the step, useful as a React key and for tracking. */
  id: string
  /**
   * The element the arrow should point to for this step. When omitted the
   * step renders "unattached": centered on the screen, without an arrow or
   * spotlight cutout. Useful for an introductory step.
   */
  anchorRef?: React.RefObject<HTMLElement | null>
  /** Preferred placement around the anchor. Default: "bottom" */
  placement?: Placement
  /**
   * Position of the arrow along the anchored edge: 20px from either edge
   * (`left` / `right`) or centered (`center`), per Figma. Default: "center"
   */
  arrowAlignment?: GuidedTourArrowAlignment
  /** Gap between anchor and container. Default: 20 */
  offset?: number
  /**
   * Renders the dark overlay, with a cutout around the anchor when attached.
   * Unattached steps dim the whole screen. Default: true
   */
  spotlight?: boolean
  /** Padding between the anchor and the spotlight cutout, px. Default: 8 */
  spotlightOffset?: number
  /** Corner radius of the spotlight cutout, px. Default: 8 */
  spotlightRadius?: number
  /** Bold heading rendered at the top of the container. */
  title: React.ReactNode
  /** Optional icon rendered before the title. */
  icon?: React.ReactNode
  /** Body of the step. */
  content: React.ReactNode
}

export type GuidedTourProps = {
  /** Whether the tour is visible. */
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The tour steps, in order. */
  steps: GuidedTourStep[]
  /** Zero-based index of the visible step. */
  activeStepIndex: number
  /** Called with the next/previous index when navigating. */
  onStepChange: (index: number) => void
  /** Called on Finish (last step). Defaults to closing the tour. */
  onFinish?: () => void
  /**
   * Called when the tour exits without finishing (close button, Escape or an
   * outside click). Defaults to closing the tour.
   */
  onSkip?: () => void
  /**
   * @deprecated Neither `dark` nor `light` is needed: the tour always renders
   * the light surface from the designs. Setting this prop has no effect and
   * it will be removed in an upcoming release.
   */
  variant?: 'light' | 'dark'
  /** Close the tour with the Escape key. Default: true */
  closeOnEscape?: boolean
  /** Close the tour when clicking outside the container. Default: false */
  closeOnOutsideClick?: boolean
  /** Override internal UI labels for internationalization support. */
  labels?: Partial<GuidedTourLabels>
}
