# Guided Tour

[Storybook Ref](https://wri.github.io/wri-design-systems/?path=/docs/overlays-guided-tour--docs)

[GuidedTourDemo](https://github.com/wri/wri-design-systems/blob/main/src/components/Overlays/GuidedTour/GuidedTourDemo.tsx)

Standalone step-by-step product tour ([DS-429](https://gfw.atlassian.net/browse/DS-429)), no longer built on
[MapPopUp](../MapPopUp). Each step renders a light container over a dimmed
interface:

- **Spotlight**: a `#000000` at 32% overlay with a rounded cutout around the
  step's anchor, focusing attention on the highlighted element. Unattached
  steps dim the whole screen.
- **Arrow**: a Popover-consistent arrow points at the anchor. It can sit on
  any of the four sides of the container, 20px from either edge
  (`arrowAlignment: 'left' | 'right'`) or centered. With edge alignments the
  container aligns that edge with the anchor's edge along the cross axis, so
  the arrow points just inside the anchor's edge.
- **Unattached steps** (no `anchorRef`) float centered on the screen without
  an arrow — useful as an introduction ("What's new" / `Start tour`).
- The **progress counter** ("2 of 5") sits at the top of the container, next
  to the close button.
- The footer carries labelled **Back** / **Next** buttons. The primary action
  is `Start tour` on the first step and `Start exploring` on the last one.
- Escape closes the tour; the close button exits at any point. Focus moves
  into the dialog on open and returns to the trigger on close; step changes
  are announced through a live region. Arrow keys navigate between steps
  (unless focus is in a text field).

## Import

```tsx
import { GuidedTour } from '@worldresources/wri-design-systems'
import type { GuidedTourStep } from '@worldresources/wri-design-systems'
```

## Usage

```tsx
const [open, setOpen] = useState(false)
const [stepIndex, setStepIndex] = useState(0)
const layersRef = useRef<HTMLButtonElement>(null)
const legendRef = useRef<HTMLButtonElement>(null)

const steps: GuidedTourStep[] = [
  {
    id: 'intro',
    title: "What's new",
    content: <p>Take a quick tour to see what is new in the app.</p>,
  },
  {
    id: 'layers',
    anchorRef: layersRef,
    placement: 'bottom',
    arrowAlignment: 'center',
    title: 'Layers',
    content: <p>Use the layers panel to switch between datasets.</p>,
  },
  {
    id: 'legend',
    anchorRef: legendRef,
    placement: 'right',
    arrowAlignment: 'left',
    title: 'Legend',
    content: <p>The legend explains what each color represents.</p>,
  },
]

<button ref={layersRef} type='button' onClick={() => setOpen(true)}>
  Layers
</button>
<button ref={legendRef} type='button'>
  Legend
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
```

All anchors should be mounted before the tour opens, so their position can be
measured when switching steps. The `steps` array should be referentially
stable (`useMemo`) when anchors change per step.

## Props

```ts
type GuidedTourLabels = {
  /** Builds the step counter shown at the top of the container. Default: (current, total) => `${current} of ${total}` */
  stepCounterLabel: (current: number, total: number) => string
  /** Label on the Back button, hidden on the first step. Default: "Back" */
  backButtonLabel: string
  /** Label on the Next button shown on middle steps. Default: "Next" */
  nextButtonLabel: string
  /** Label on the primary button shown on the introductory step. Default: "Start tour" */
  startLabel: string
  /** Label on the primary button shown on the last step. Default: "Start exploring" */
  endLabel: string
  /** aria-label on the close button. Default: "Close tour" */
  closeButtonLabel: string
  /** aria-label on the tour dialog container. Default: "Guided tour dialog" */
  dialogAriaLabel: string
}

type GuidedTourStep = {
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
   * (`left` / `right`) or centered (`center`), per Figma. With edge
   * alignments the container aligns that edge with the anchor's edge along
   * the cross axis. Default: "center"
   */
  arrowAlignment?: 'left' | 'center' | 'right'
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

type GuidedTourProps = {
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
```
