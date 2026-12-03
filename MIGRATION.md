# Migration Guide

Breaking changes are introduced only in `major` releases. Each major
release below lists the removed APIs with before/after examples.

## v3.0.0

The v3.0.0 release removes every deprecated prop and alias, and disables
the `negative` variant on MultiActionButton. **There is no backward
compatibility** — code that still uses a removed API will fail to
type-check and the prop will be ignored (or throw) at runtime.

Update your code as shown below, then run `npx tsc --noEmit` (or your
build/type-check) to catch any remaining usages.

### Quick reference

| Component         | Removed               | Replacement                                                          |
| ----------------- | --------------------- | -------------------------------------------------------------------- |
| MultiActionButton | `variant='negative'`  | `primary` / `secondary` / `borderless` / `outline` (or use `Button`) |
| Combobox          | `initialItems`        | `items`                                                              |
| InlineMessage     | `onActionClick`       | `children` with a `<Button />`                                       |
| InlineMessage     | `actionLabel`         | `children` with a `<Button />`                                       |
| InlineMessage     | `actionButtonVariant` | `<Button variant={…} />` via `children`                              |
| InlineMessage     | `isButtonRight`       | `isContentRight`                                                     |
| InlineMessage     | `buttonLeftIcon`      | `<Button leftIcon={…} />` via `children`                             |
| InlineMessage     | `buttonRightIcon`     | `<Button rightIcon={…} />` via `children`                            |
| Toast             | `type: 'info'`        | `type: 'general'`                                                    |
| Toast             | `closableLabel`       | internal dismiss label (`labels` on `<Toast />`)                     |
| Toast             | `maxWidth`            | `width`                                                              |
| Search            | `onQueryChange`       | `onChange`                                                           |

---

### MultiActionButton

The `negative` variant is no longer a valid `variant` value. If you need a
destructive split action, use the standalone `Button` (which still supports
`variant='negative'`).

```diff
- <MultiActionButton variant='negative' … />
+ <MultiActionButton variant='primary' … />
```

Alternatively, compose a destructive action with `Button`:

```tsx
<Button variant='negative' label='Delete' onClick={…} />
```

> Styles and logic for the negative variant remain inside the component
> internally, but they are no longer reachable through the public API.

### Combobox

`initialItems` was a legacy, mount-only alias of `items`. Pass the options
through `items`.

```diff
- <Combobox label='Country' initialItems={countries} />
+ <Combobox label='Country' items={countries} />
```

If you relied on `initialItems` being read only once on mount, note that
`items` is now the single source of truth: changes to the list replace the
dropdown options.

### InlineMessage

The deprecated action-button API is removed. Compose actions through
`children` with a `<Button />`, and use `isContentRight` for right-aligned
content.

#### Action button

```diff
- <InlineMessage
-   label='Alert'
-   variant='warning'
-   actionLabel='Retry'
-   actionButtonVariant='secondary'
-   onActionClick={handleRetry}
- />
+ <InlineMessage label='Alert' variant='warning'>
+   <Button label='Retry' variant='secondary' onClick={handleRetry} />
+ </InlineMessage>
```

#### Action button with icons

```diff
- <InlineMessage
-   label='Alert'
-   variant='warning'
-   actionLabel='Retry'
-   buttonLeftIcon={<CheckIcon height='1rem' width='1rem' />}
- />
+ <InlineMessage label='Alert' variant='warning'>
+   <Button label='Retry' leftIcon={<CheckIcon height='1rem' width='1rem' />} />
+ </InlineMessage>
```

#### Right-aligned content

```diff
- <InlineMessage
-   label='Info'
-   variant='info-white'
-   isButtonRight
-   actionLabel='Retry'
- />
+ <InlineMessage label='Info' variant='info-white' isContentRight>
+   <Button label='Retry' />
+ </InlineMessage>
```

### Toast

#### `type: 'info'` → `type: 'general'`

The legacy `info` alias was removed.

```diff
  showToast({
    label: 'Label',
-   type: 'info',
+   type: 'general',
    placement: 'bottom-end',
  })
```

#### `closableLabel` removed

The close button is icon-only now. The dismiss label and the close button's
accessible name come from the internal labels — override them on the mounted
`<Toast />` if needed:

```diff
- showToast({ …, closableLabel: 'Close' })
+ <Toast labels={{ dismissLabel: 'Close' }} />
```

#### `maxWidth` → `width`

`maxWidth` is no longer honoured; `width` is the only supported prop.

```diff
  showToast({
    label: 'Label',
-   maxWidth: '15.625rem',
+   width: '15.625rem',
    type: 'general',
    placement: 'bottom',
  })
```

### Search

`onQueryChange` was deprecated in favour of `onChange`, which fires on
typing, selection, and clear, and is required to drive the controlled
`value` prop.

```diff
- <Search options={options} onQueryChange={setQuery} />
+ <Search options={options} onChange={setQuery} />
```

If you need the raw input on every keystroke, `onChange` covers typing as
well. `MobileSearch` is unchanged — its `onQueryChange` was never deprecated
and keeps working.

---

### Type-check tips

To find every remaining usage in your codebase:

```bash
grep -rn "initialItems\|isButtonRight\|actionButtonVariant\|buttonLeftIcon\|buttonRightIcon\|closableLabel\|onQueryChange" src/
grep -rn "variant='negative'" src/   # MultiActionButton only
```

`npx tsc --noEmit` will also flag `type: 'info'`, `variant='negative'` on
`MultiActionButton`, and every removed prop as invalid.
