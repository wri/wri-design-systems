import { act, render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import GradientSlider from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../testUtils').createChakraMock(),
)

const DISCRETE_BANDS = [
  { color: '#d3ecdf', max: 10 },
  { color: '#8fd1bd', max: 20 },
  { color: '#57b087', max: 30 },
  { color: '#2f8f5b', max: 40 },
  { color: '#14693e' },
]

const BOUNDARY_MARKS = [0, 10, 20, 30, 40, 50].map((value) => ({
  value,
  label: value,
}))

let observedWidth = 400

class ResizeObserverMock {
  static instance?: ResizeObserverMock

  constructor(private callback: ResizeObserverCallback) {
    ResizeObserverMock.instance = this
  }

  observe = () => {
    this.fire()
  }

  fire = () => {
    this.callback?.(
      [{ contentRect: { width: observedWidth } }] as ResizeObserverEntry[],
      {} as ResizeObserver,
    )
  }

  disconnect = jest.fn()

  unobserve = jest.fn()
}

const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect

const rect = (left: number, right: number) =>
  ({
    left,
    right,
    top: 0,
    bottom: 0,
    width: right - left,
    height: 10,
    x: left,
    y: 0,
    toJSON: () => {},
  }) as DOMRect

const mockLabelRects = (
  resolve: (element: Element) => DOMRect | null | undefined,
) => {
  const resolver = function rectResolver(this: Element) {
    const mocked = resolve(this)
    return mocked ?? originalGetBoundingClientRect.call(this)
  }

  Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
    configurable: true,
    value: resolver,
  })
}

describe('GradientSlider', () => {
  beforeAll(() => {
    ;(global as any).ResizeObserver = ResizeObserverMock
  })

  beforeEach(() => {
    observedWidth = 400
  })

  afterEach(() => {
    Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
      configurable: true,
      value: originalGetBoundingClientRect,
    })
  })

  it('renders a continuous gradient track, one thumb per value and value previews, with no a11y violations', async () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        variant='continuous'
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
        colors={['#8fd1bd', '#57b087', '#2f8f5b', '#14693e']}
      />,
    )

    const group = screen.getByRole('group')
    const inputs = group.querySelectorAll('input[type="range"]')
    const previews = container.querySelectorAll(
      '.ds-gradient-slider-value-preview',
    )
    const fill = container.querySelector('.ds-gradient-slider-fill')

    expect(inputs).toHaveLength(1)
    expect(previews).toHaveLength(1)
    expect(previews[0]).toHaveTextContent('20')
    expect(fill).toBeInTheDocument()
    expect(fill?.className).toContain('css-')

    const gradientDeclared = Array.from(document.styleSheets).some((sheet) => {
      try {
        return Array.from((sheet as CSSStyleSheet).cssRules).some((rule) =>
          (rule as CSSStyleRule).cssText?.includes(
            'linear-gradient(to right, #8fd1bd',
          ),
        )
      } catch {
        return false
      }
    })
    expect(gradientDeclared).toBe(true)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders one thumb per value in range mode', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Minimum', 'Maximum'] as string[]}
        min={0}
        max={10}
        value={[2, 8]}
      />,
    )

    const inputs = screen
      .getByRole('group')
      .querySelectorAll('input[type="range"]')
    const previews = container.querySelectorAll(
      '.ds-gradient-slider-value-preview',
    )

    expect(inputs).toHaveLength(2)
    expect(previews[0]).toHaveTextContent('2')
    expect(previews[1]).toHaveTextContent('8')
  })

  it('renders only one handle in lower-threshold mode and masks the filtered-out area', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
      />,
    )

    const inputs = screen
      .getByRole('group')
      .querySelectorAll('input[type="range"]')
    const masks = container.querySelectorAll('.ds-gradient-slider-mask')

    expect(inputs).toHaveLength(1)
    expect(masks).toHaveLength(1)
    expect(masks[0]).toHaveStyle({ width: '40%' })
  })

  it('renders only one handle in upper-threshold mode and masks the filtered-out area', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Upper threshold'] as string[]}
        min={0}
        max={50}
        filterMode='upperThreshold'
        value={[30]}
      />,
    )

    const inputs = screen
      .getByRole('group')
      .querySelectorAll('input[type="range"]')
    const masks = container.querySelectorAll('.ds-gradient-slider-mask')

    expect(inputs).toHaveLength(1)
    expect(masks).toHaveLength(1)
    expect(masks[0]).toHaveStyle({ width: '40%' })
  })

  it('renders the uncontrolled initial value from defaultValue', () => {
    render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        filterMode='lowerThreshold'
        defaultValue={[20]}
      />,
    )

    expect(
      screen
        .getByRole('group')
        .querySelector('.ds-gradient-slider-value-preview'),
    ).toHaveTextContent('20')
  })

  it('derives default aria-labels from the filter mode when none are provided', () => {
    const { rerender } = render(
      <GradientSlider
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
      />,
    )

    expect(screen.getByRole('group')).toHaveAttribute(
      'aria-label',
      'Lower threshold',
    )

    rerender(
      <GradientSlider min={0} max={50} filterMode='range' value={[10, 40]} />,
    )

    expect(screen.getByRole('group')).toHaveAttribute(
      'aria-label',
      'Minimum selected value,Maximum selected value',
    )
  })

  it('renders major ticks without labels for number entries in valueMarks', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={[0, 25, 50]}
      />,
    )

    const labels = container.querySelectorAll('.ds-gradient-slider-value-label')
    const ticks = container.querySelectorAll('.ds-gradient-slider-major-tick')

    expect(labels).toHaveLength(0)
    expect(ticks).toHaveLength(3)
  })

  it('splits bands without explicit boundaries evenly and clamps the last band to max', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        variant='discrete'
        min={0}
        max={50}
        value={[20]}
        bands={[
          { color: '#111111' },
          { color: '#222222' },
          { color: '#333333' },
        ]}
      />,
    )

    const bandSegments = container.querySelectorAll<HTMLElement>(
      '.ds-gradient-slider-band',
    )
    const separators = container.querySelectorAll(
      '.ds-gradient-slider-separator',
    )

    expect(bandSegments).toHaveLength(3)
    expect(separators).toHaveLength(2)

    // Even split of the 0–50 scale into three bands.
    expect(bandSegments[0]).toHaveStyle({ left: '0%' })
    expect(parseFloat(bandSegments[0].style.width)).toBeCloseTo(33.333, 2)
    expect(parseFloat(bandSegments[2].style.left)).toBeCloseTo(66.666, 2)
    expect(parseFloat(bandSegments[2].style.width)).toBeCloseTo(33.333, 2)
  })

  it('renders discrete bands with white separators between them', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        variant='discrete'
        min={0}
        max={50}
        value={[20]}
        bands={DISCRETE_BANDS}
      />,
    )

    const bandSegments = container.querySelectorAll('.ds-gradient-slider-band')
    const separators = container.querySelectorAll(
      '.ds-gradient-slider-separator',
    )

    expect(bandSegments).toHaveLength(DISCRETE_BANDS.length)
    expect(separators).toHaveLength(DISCRETE_BANDS.length - 1)
  })

  it('renders value labels with edge alignment and major ticks beneath the scale', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={BOUNDARY_MARKS}
      />,
    )

    const labels = container.querySelectorAll('.ds-gradient-slider-value-label')
    const ticks = container.querySelectorAll('.ds-gradient-slider-major-tick')

    expect(labels).toHaveLength(BOUNDARY_MARKS.length)
    expect(ticks).toHaveLength(BOUNDARY_MARKS.length)
    expect(labels[0]).toHaveStyle({ left: '0%', transform: 'none' })
    expect(labels[labels.length - 1]).toHaveStyle({
      left: '100%',
      transform: 'translateX(-100%)',
    })
  })

  it('hides value labels and major ticks through their show props', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={BOUNDARY_MARKS}
        showValueLabels={false}
        showMajorTicks={false}
      />,
    )

    expect(
      container.querySelectorAll('.ds-gradient-slider-value-label'),
    ).toHaveLength(0)
    expect(
      container.querySelectorAll('.ds-gradient-slider-major-tick'),
    ).toHaveLength(0)
  })

  it('renders minor ticks at the step increments when enabled', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={BOUNDARY_MARKS}
        step={5}
        showMinorTicks
      />,
    )

    const minorTicks = container.querySelectorAll(
      '.ds-gradient-slider-minor-tick',
    )

    // Step positions 0..50 by 5, minus the six major tick positions.
    expect(minorTicks).toHaveLength(5)
  })

  it('does not render minor ticks when disabled', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        step={5}
      />,
    )

    expect(
      container.querySelectorAll('.ds-gradient-slider-minor-tick'),
    ).toHaveLength(0)
  })

  it('renders endpoint descriptions aligned with the scale edges', () => {
    render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        endpointDescriptions={{ start: 'Low', end: 'High' }}
      />,
    )

    expect(screen.getByText('Low')).toBeInTheDocument()
    expect(screen.getByText('High')).toBeInTheDocument()
  })

  it('reflects an updated controlled value in the thumb preview', () => {
    const { rerender } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
        onValueChange={() => {}}
      />,
    )

    expect(
      screen
        .getByRole('group')
        .querySelector('.ds-gradient-slider-value-preview'),
    ).toHaveTextContent('20')

    rerender(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[35]}
        onValueChange={() => {}}
      />,
    )

    expect(
      screen
        .getByRole('group')
        .querySelector('.ds-gradient-slider-value-preview'),
    ).toHaveTextContent('35')
  })

  it('hides intermediate labels, their major ticks and minor ticks below 240px, keeping the endpoints and midpoint', () => {
    observedWidth = 200

    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={[
          { value: 0, label: 'zero' },
          { value: 25, label: 'mid' },
          { value: 30, label: 'extra' },
          { value: 50, label: 'max' },
        ]}
        step={5}
        showMinorTicks
      />,
    )

    expect(screen.getByRole('group')).toHaveAttribute('data-narrow', 'true')
    expect(screen.getByText('zero')).toBeInTheDocument()
    expect(screen.getByText('mid')).toBeInTheDocument()
    expect(screen.getByText('max')).toBeInTheDocument()
    expect(screen.queryByText('extra')).not.toBeInTheDocument()
    expect(
      container.querySelectorAll('.ds-gradient-slider-minor-tick'),
    ).toHaveLength(0)

    const majorTicks = container.querySelectorAll(
      '.ds-gradient-slider-major-tick',
    )

    // Only the endpoint and midpoint major ticks remain.
    expect(majorTicks).toHaveLength(3)
  })

  it('hides the midpoint label when it overlaps the endpoint labels', () => {
    observedWidth = 400

    mockLabelRects((element) => {
      const value = element.getAttribute?.('data-mark-value')
      const position = element.getAttribute?.('data-mark-position')

      if (value === '25') return rect(30, 70)
      if (position === 'start') return rect(0, 40)
      if (position === 'end') return rect(160, 200)

      return null
    })

    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={[
          { value: 0, label: 'zero' },
          { value: 25, label: 'mid' },
          { value: 50, label: 'max' },
        ]}
      />,
    )

    const midpointLabel = container.querySelector(
      '[data-mark-value="25"]',
    ) as HTMLElement

    expect(midpointLabel).toBeInTheDocument()
    expect(midpointLabel.style.visibility).toBe('hidden')
  })

  it('keeps the midpoint label visible when it fits between the endpoint labels', () => {
    observedWidth = 400

    mockLabelRects((element) => {
      const value = element.getAttribute?.('data-mark-value')
      const position = element.getAttribute?.('data-mark-position')

      if (value === '25') return rect(80, 120)
      if (position === 'start') return rect(0, 40)
      if (position === 'end') return rect(160, 200)

      return null
    })

    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={[
          { value: 0, label: 'zero' },
          { value: 25, label: 'mid' },
          { value: 50, label: 'max' },
        ]}
      />,
    )

    const midpointLabel = container.querySelector(
      '[data-mark-value="25"]',
    ) as HTMLElement

    expect(midpointLabel.style.visibility).toBe('visible')
  })

  it('checks the midpoint against a single endpoint label when only one exists', () => {
    observedWidth = 400

    mockLabelRects((element) => {
      const value = element.getAttribute?.('data-mark-value')
      const position = element.getAttribute?.('data-mark-position')

      // Only a start label exists; the midpoint overlaps it.
      if (value === '25') return rect(20, 60)
      if (position === 'start') return rect(0, 40)

      return null
    })

    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        min={0}
        max={50}
        value={[20]}
        valueMarks={[
          { value: 0, label: 'zero' },
          { value: 25, label: 'mid' },
        ]}
      />,
    )

    const midpointLabel = container.querySelector(
      '[data-mark-value="25"]',
    ) as HTMLElement

    expect(midpointLabel).toBeInTheDocument()
    expect(midpointLabel.style.visibility).toBe('hidden')
  })

  it('keeps the scale, labels, ticks and filtered range rendered when disabled', () => {
    const { container } = render(
      <GradientSlider
        aria-label={['Lower threshold'] as string[]}
        variant='discrete'
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
        bands={DISCRETE_BANDS}
        valueMarks={BOUNDARY_MARKS}
        endpointDescriptions={{ start: 'Low', end: 'High' }}
        disabled
      />,
    )

    const group = screen.getByRole('group')

    expect(group).toHaveAttribute('disabled')
    expect(container.querySelectorAll('.ds-gradient-slider-band')).toHaveLength(
      DISCRETE_BANDS.length,
    )
    expect(container.querySelectorAll('.ds-gradient-slider-mask')).toHaveLength(
      1,
    )
    expect(
      container.querySelectorAll('.ds-gradient-slider-major-tick'),
    ).toHaveLength(BOUNDARY_MARKS.length)
    expect(screen.getByText('Low')).toBeInTheDocument()
  })

  it('does not report changes through the mocked hidden input', () => {
    const onValueChange = jest.fn()
    render(
      <GradientSlider
        aria-label={['Opacity'] as string[]}
        min={0}
        max={100}
        value={[0]}
        onValueChange={onValueChange}
      />,
    )

    const root = screen.getByRole('group')
    const input = root.querySelector(
      'input[type="range"]',
    ) as HTMLInputElement

    // The mock's hidden input is not wired to the Root's onValueChange, so
    // typing into it must stay silent (interaction is covered at [ADDRESS] level).
    act(() => {
      input.dispatchEvent(new Event('change', { bubbles: true }))
    })
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
