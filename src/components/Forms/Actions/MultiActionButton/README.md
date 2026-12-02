# MultiActionButton

[Storybook Ref](https://wri.github.io/wri-design-systems/?path=/docs/forms-actions-multi-action-button--docs)

[MultiActionButtonDemo](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Actions/MultiActionButton/MultiActionButtonDemo.tsx)

## Import

```tsx
import { MultiActionButton } from '@worldresources/wri-design-systems'
```

## Usage

```tsx
<MultiActionButton
  variant='primary'
  mainActionLabel='First Action'
  mainActionOnClick={() => console.log('first action')}
  otherActions={[
    {
      label: 'Second Action',
      value: 'second-action',
      onClick: () => console.log('second action'),
    },
    {
      label: 'Third Action',
      value: 'third-action',
      onClick: () => console.log('third action'),
    },
  ]}
/>
```

## Props

| Prop                  | Type                                                                                   | Default     | Description                                                  |
| --------------------- | -------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------ |
| `disabled`            | `boolean`                                                                              | —           | Disables both the main action and the trigger                |
| `labels`              | `Partial<MultiActionButtonLabels>`                                                     | —           | Override internal UI labels for internationalization support |
| `leftActionDisabled`  | `boolean`                                                                              | —           | Disables only the main (left) action segment                 |
| `mainActionLabel`     | `string`                                                                               | —           | Label of the main action segment                             |
| `mainActionLeftIcon`  | `React.ReactNode`                                                                      | —           | Icon rendered before the main action label                   |
| `mainActionOnClick`   | `() => void`                                                                           | `() => {}`  | Called when the main action segment is clicked               |
| `mainActionRightIcon` | `React.ReactNode`                                                                      | —           | Icon rendered after the main action label                    |
| `otherActions`        | `{ label: React.ReactNode; value: string; onClick: () => void; disabled?: boolean }[]` | `[]`        | Actions shown in the dropdown menu                           |
| `rightActionDisabled` | `boolean`                                                                              | —           | Disables only the dropdown trigger (right) segment           |
| `size`                | `'default' \| 'small'`                                                                 | `'default'` | Size of the button                                           |
| `variant`             | `'primary' \| 'secondary' \| 'borderless' \| 'outline' \| 'negative'`                  | `'primary'` | Visual style of the button                                   |

### Supporting types

```ts
type MultiActionButtonLabels = {
  /** aria-label on the dropdown trigger. Default: (label) => `Open ${label} options` */
  openOptionsLabel: (label: string) => string
  /** aria-label on the whole control when disabled. Default: (label) => `${label} action button with menu, disabled` */
  disabledAriaLabel: (label: string) => string
}
```

## Primary

```tsx
<MultiActionButton
  variant='primary'
  mainActionLabel='First Action'
  mainActionOnClick={() => console.log('first action')}
  otherActions={[
    {
      label: 'Second Action',
      value: 'second-action',
      onClick: () => console.log('second action'),
    },
    {
      label: 'Third Action',
      value: 'third-action',
      onClick: () => console.log('third action'),
    },
  ]}
/>
```

## Secondary

```tsx
<MultiActionButton
  variant='secondary'
  mainActionLabel='First Action'
  mainActionOnClick={() => console.log('first action')}
  otherActions={[
    {
      label: 'Second Action',
      value: 'second-action',
      onClick: () => console.log('second action'),
    },
    {
      label: 'Third Action',
      value: 'third-action',
      onClick: () => console.log('third action'),
    },
  ]}
/>
```

## Borderless

Text-only split button. Unlike the filled variants, each segment (label and
chevron) is independently hoverable and hover/press tints apply only to the
hovered segment:

```tsx
<MultiActionButton
  variant='borderless'
  mainActionLabel='First Action'
  mainActionOnClick={() => console.log('first action')}
  otherActions={[
    {
      label: 'Second Action',
      value: 'second-action',
      onClick: () => console.log('second action'),
    },
    {
      label: 'Third Action',
      value: 'third-action',
      onClick: () => console.log('third action'),
    },
  ]}
/>
```

Borderless state behavior per segment (label and trigger behave identically;
hover/press/focus apply to the hovered or focused segment only):

| State    | Segment behavior                                                        |
| -------- | ----------------------------------------------------------------------- |
| Initial  | Transparent background, no border, `neutral-900` text                   |
| Hover    | `primary-500` @ 20% tint, hovered segment only, no elevation            |
| Pressed  | `primary-500` @ 40% tint, pressed segment only                          |
| Focused  | Light background + 2px `primary-700` ring around the focused segment    |
| Open     | Trigger keeps the 40% tint while the menu is open, chevron rotated 180° |
| Disabled | Transparent background, `[PERSON_NAME]` text and chevron, no tint       |

### Small

```tsx
<MultiActionButton
  variant='primary'
  size='small'
  mainActionLabel='First Action'
  mainActionOnClick={() => console.log('first action')}
  otherActions={[
    {
      label: 'Second Action',
      value: 'second-action',
      onClick: () => console.log('second action'),
    },
    {
      label: 'Third Action',
      value: 'third-action',
      onClick: () => console.log('third action'),
    },
  ]}
/>
```

### Disabled

```tsx
<MultiActionButton
  variant='primary'
  mainActionLabel='First Action'
  mainActionOnClick={() => console.log('first action')}
  otherActions={[
    {
      label: 'Second Action',
      value: 'second-action',
      onClick: () => console.log('second action'),
    },
    {
      label: 'Third Action',
      value: 'third-action',
      onClick: () => console.log('third action'),
    },
  ]}
  disabled
/>
```

### Partially disabled

Each segment can be disabled independently — `disabled` overrides both:

```tsx
<MultiActionButton
  variant='primary'
  mainActionLabel='First Action'
  mainActionOnClick={() => console.log('first action')}
  otherActions={[
    {
      label: 'Second Action',
      value: 'second-action',
      onClick: () => console.log('second action'),
    },
    {
      label: 'Third Action',
      value: 'third-action',
      onClick: () => console.log('third action'),
    },
  ]}
  leftActionDisabled
  rightActionDisabled
/>
```

## States

State behavior per variant (primary values shown; other variants follow the
same principle with their own tokens — see the `States` story):

| State    | Main segment                                               | Trigger (chevron) segment                                              |
| -------- | ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| Default  | `primary-500` bg, `primary-600` border                     | Same as main                                                           |
| Hover    | `primary-500` bg + elevated shadow                         | Same + `primary-800` border                                            |
| Pressed  | `primary-600` bg, `primary-700` border                     | Same, also while the menu is open                                      |
| Open     | unchanged                                                  | `primary-500` bg (default), `primary-800` border, chevron rotated 180° |
| Disabled | `neutral-300` bg, `neutral-400` border, `neutral-500` text | Same                                                                   |

> Note: the `primary` variant states are specified in
> [DS-362](https://gfw.atlassian.net/browse/DS-362) and the `borderless`
> variant states in its own spec matrix (see `Borderless` above, shared with
> the standalone `Button` borderless rework in [DS-404]). Other variants
> apply the same principle (default background + one-step darker border on
> hover/open) with the closest available tokens.
