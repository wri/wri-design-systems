# GradientSlider

[Storybook Ref](https://wri.github.io/wri-design-systems/?path=/docs/forms-controls-gradientslider--docs)

[GradientSliderDemo](https://github.com/wri/wri-design-systems/blob/main/src/components/Forms/Controls/GradientSlider/GradientSliderDemo.tsx)

Data visualisation slider for filtering data against a colour scale
([DS-430](https://gfw.atlassian.net/browse/DS-430)). The track doubles as a
legend for the dataset: a smooth gradient (`continuous`) or distinct colour
bands (`discrete`), with optional value labels, ticks and endpoint
descriptions beneath the scale.

## Deprecation notice

`Slider.colors` is deprecated in favour of this component.

## Import

```tsx
import { GradientSlider } from '@worldresources/wri-design-systems'
```

## Usage

```tsx
<GradientSlider
  variant='continuous'
  min={0}
  max={50}
  colors={['#8fd1bd', '#57b087', '#2f8f5b', '#14693e']}
  filterMode='lowerThreshold'
  defaultValue={[20]}
/>
```

## Props

| Prop                   | Type                                                          | Default      | Description                                                                                                                 |
| ---------------------- | ------------------------------------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `variant`              | `'continuous' \| 'discrete'`                                  | `continuous` | `continuous` renders a smooth gradient; `discrete` renders colour bands with white separators                               |
| `filterMode`           | `'lowerThreshold' \| 'upperThreshold' \| 'range'`             | `range`      | Lower/upper threshold render a single handle; `range` renders two handles                                                   |
| `colors`               | `string[]`                                                    | —            | Continuous variant: gradient colour stops, rendered left → right                                                            |
| `bands`                | `GradientSliderBand[]`                                        | —            | Discrete variant: `{ color, max? }` bands. The final band defaults to `max`                                                 |
| `min`                  | `number`                                                      | `0`          | Minimum slider value                                                                                                        |
| `max`                  | `number`                                                      | `100`        | Maximum slider value                                                                                                        |
| `value`                | `number[]`                                                    | —            | Controlled value: `[value]` for single-handle modes or `[lower, upper]` for `range`                                         |
| `defaultValue`         | `number[]`                                                    | —            | Uncontrolled initial value, shaped like `value`                                                                             |
| `step`                 | `number`                                                      | —            | Selection increment — configurable independently of tick and label visibility                                               |
| `valueMarks`           | `Array<number \| { value: number; label?: React.ReactNode }>` | —            | Major ticks + value labels along the scale. Numbers render ticks only                                                       |
| `showMajorTicks`       | `boolean`                                                     | `true`       | Shows the major ticks beneath the scale                                                                                     |
| `showValueLabels`      | `boolean`                                                     | `true`       | Shows the value labels beneath the scale                                                                                    |
| `showMinorTicks`       | `boolean`                                                     | `false`      | Shows minor ticks (at `step` increments) beneath the scale                                                                  |
| `endpointDescriptions` | `{ start?: string; end?: string }`                            | —            | Optional text descriptions aligned with the scale edges, e.g. Low / High                                                    |
| `disabled`             | `boolean`                                                     | —            | Disables interaction only — the scale, labels, ticks and filtered range stay rendered so the slider still works as a legend |
| `onValueChange`        | `(details: { value: number[] }) => void`                      | —            | Called with the current value(s) while the value changes                                                                    |
| `onValueChangeEnd`     | `(details: { value: number[] }) => void`                      | —            | Called with the final value(s) when the change interaction ends                                                             |

## Sizing

The slider fills the width of its parent container. When it is narrower than
240px, the responsive label-hiding rules below apply — control the component's
width through the parent container.

## Continuous

```tsx
<GradientSlider
  variant='continuous'
  min={0}
  max={50}
  filterMode='lowerThreshold'
  value={[20]}
  colors={['#8fd1bd', '#57b087', '#2f8f5b', '#14693e']}
  valueMarks={[0, 10, 20, 30, 40, 50].map((value) => ({ value, label: value }))}
  endpointDescriptions={{ start: 'Low', end: 'High' }}
/>
```

## Discrete

```tsx
<GradientSlider
  variant='discrete'
  min={0}
  max={50}
  filterMode='lowerThreshold'
  value={[20]}
  bands={[
    { color: '#d3ecdf', max: 10 },
    { color: '#8fd1bd', max: 20 },
    { color: '#57b087', max: 30 },
    { color: '#2f8f5b', max: 40 },
    { color: '#14693e' },
  ]}
  valueMarks={[0, 10, 20, 30, 40, 50].map((value) => ({ value, label: value }))}
  endpointDescriptions={{ start: 'Low', end: 'High' }}
/>
```

## Selection increments between band boundaries

```tsx
<GradientSlider
  variant='discrete'
  min={0}
  max={50}
  value={[25]}
  bands={
    [
      /* … */
    ]
  }
  valueMarks={
    [
      /* … */
    ]
  }
  step={5}
/>
```

## Minor ticks

```tsx
<GradientSlider
  variant='discrete'
  min={0}
  max={50}
  value={[20]}
  bands={
    [
      /* … */
    ]
  }
  valueMarks={
    [
      /* … */
    ]
  }
  step={2.5}
  showMinorTicks
/>
```

## Upper threshold

```tsx
<GradientSlider
  variant='discrete'
  min={0}
  max={50}
  filterMode='upperThreshold'
  value={[30]}
  bands={
    [
      /* … */
    ]
  }
/>
```

## Range

```tsx
<GradientSlider
  variant='discrete'
  min={0}
  max={50}
  filterMode='range'
  value={[15, 35]}
  bands={
    [
      /* … */
    ]
  }
/>
```

## Disabled

```tsx
<GradientSlider
  variant='discrete'
  min={0}
  max={50}
  value={[20]}
  bands={
    [
      /* … */
    ]
  }
  disabled
/>
```

## Responsive behaviour

The slider fills its parent container. When it is narrower than 240px, the
intermediate value labels, their major ticks and any minor ticks are hidden;
only the minimum, maximum and midpoint labels remain (the midpoint also hides
when it cannot fit without overlapping the endpoint labels). Labels hidden
through `showValueLabels: false` or omitted `label`s stay hidden at any width.
Hiding is visual-only: the colour scale, selectable increments and filtering
behaviour are unaffected.
