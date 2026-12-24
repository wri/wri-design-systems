# Date Picker

[Storybook Ref](https://wri.github.io/wri-design-systems/?path=/docs/forms-inputs-date-picker--docs)

[DatePickerDemo](https://github.com/wri/wri-design-systems/blob/main/src/components/Forms/Inputs/DatePicker/DatePickerDemo.tsx)

## Import

```tsx
import { DatePicker } from '@worldresources/wri-design-systems'
```

## Usage

```tsx
<DatePicker
  label='Start date'
  caption='Pick a date'
  placeholder='Select a date'
/>
```

Clicking the inline input or its calendar icon opens the popup. When a date or
range is selected, the X clears the selection. The
popup is the same for both variants: previous/next month arrows, month and year
menus, the day grid and a secondary "Today" button. In the single variant,
Today selects the current date. In the range variant, it navigates to the
current month and preserves the range. The current date is underlined.

## Props

| Prop                | Type                                              | Default     | Description                                                                                                                                                                                             |
| ------------------- | ------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `caption`           | `string`                                          | —           | Helper text rendered below the label                                                                                                                                                                    |
| `defaultValue`      | `DateValue[]`                                     | `[]`        | Initial selection for uncontrolled usage. Single mode holds one entry, range mode holds `[start, end]`                                                                                                  |
| `disabled`          | `boolean`                                         | —           | Disables the input(s) and the calendar                                                                                                                                                                  |
| `errorMessage`      | `string`                                          | —           | Error message rendered below the input(s)                                                                                                                                                               |
| `label`             | `string`                                          | —           | Field label rendered above the input(s)                                                                                                                                                                 |
| `labels`            | `Partial<DatePickerLabels>`                       | —           | Override internal UI labels for internationalization support                                                                                                                                            |
| `locale`            | `string`                                          | `'en-US'`   | BCP 47 locale used for the calendar month/weekday names, the input format hint and parsing typed dates                                                                                                  |
| `min` / `max`       | `DateValue`                                       | —           | Bounds for selectable dates (also constrains the year dropdown)                                                                                                                                         |
| `onChange`          | `(details: DatePickerValueChangeDetails) => void` | —           | Called whenever the selection changes. `details.value` holds the `DateValue[]` selection and `details.valueAsString` the formatted strings                                                              |
| `openOnClick`       | `boolean`                                         | `true`      | Opens the calendar popup when an inline input is clicked. Set to `false` to open it only via the calendar icon button                                                                                   |
| `placeholder`       | `string \| { start: string; end: string }`        | —           | Placeholder for the inline input(s). A string applies to every input; an object sets distinct placeholders for the range start/end inputs. Falls back to a locale-aware format hint (e.g. "mm/dd/yyyy") |
| `required`          | `boolean`                                         | —           | Marks the field as required and shows the required indicator                                                                                                                                            |
| `showOptionalLabel` | `boolean`                                         | `false`     | Shows the "(optional)" suffix for non-required fields                                                                                                                                                   |
| `size`              | `'small' \| 'default'`                            | `'default'` | Controls the input size                                                                                                                                                                                 |
| `timeZone`          | `string`                                          | `'UTC'`     | IANA time zone identifier used by the calendar (and the "Today" button)                                                                                                                                 |
| `value`             | `DateValue[]`                                     | —           | Controlled selection. When provided, the component is fully controlled — pair with `onChange`                                                                                                           |
| `variant`           | `'single' \| 'range'`                             | `'single'`  | `'single'` renders one input and picks one date; `'range'` renders two inline inputs connected in the calendar                                                                                          |

> Unlike `TextInput`, the component has **no bottom margin by default** —
> control spacing between fields from the consumer side.

### Supporting types

```ts
type DatePickerValue = DateValue[] // from @internationalized/date

type DatePickerValueChangeDetails = {
  value: DateValue[]
  valueAsString: string[]
  view: 'day' | 'month' | 'year'
}

type DatePickerLabels = {
  requiredSymbolLabel: string // Default: "required"
  optionalSuffix: ReactNodeLabel // Default: "(optional)"
  dateInputAriaLabel: string // Default: "Date"
  startDate: string // Default: "Start date"
  endDate: string // Default: "End date"
  todayLabel: ReactNodeLabel // Default: "Today"
  separatorLabel: ReactNodeLabel // Default: "–"
  prevMonthLabel: string // Default: "Previous month"
  nextMonthLabel: string // Default: "Next month"
  monthSelectLabel: string // Default: "Month"
  yearSelectLabel: string // Default: "Year"
  toggleCalendarLabel: string // Default: "Toggle calendar"
  clearSelectionLabel: string // Default: "Clear selection"
}
```

## Range

```tsx
<DatePicker
  label='Date range'
  variant='range'
  placeholder={{ start: 'Start date', end: 'End date' }}
/>
```

Two inline inputs appear, connected in the calendar: the first click sets the
start, the second completes the range (highlighted in between). Selecting a new
date after a complete range restarts the selection.

## Default value

```tsx
import { parseDate } from '@internationalized/date'
;<DatePicker
  label='Start date'
  placeholder='Select a date'
  defaultValue={[parseDate('2026-01-15')]}
/>
```

## Controlled value

Pass `value` + `onChange` to own the selection, or `defaultValue` for
uncontrolled usage.

```tsx
import { parseDate } from '@internationalized/date'

const [value, setValue] = useState<DateValue[]>([parseDate('2026-01-15')])

<DatePicker
  label='Start date'
  placeholder='Select a date'
  value={value}
  onChange={(details) => setValue(details.value)}
/>
```

## Min / Max

```tsx
<DatePicker
  label='Start date'
  placeholder='Select a date'
  min={parseDate('2026-01-01')}
  max={parseDate('2026-12-31')}
/>
```

## With Error

```tsx
<DatePicker
  label='Start date'
  placeholder='Select a date'
  errorMessage='Please select a date'
  required
/>
```

## Disabled

```tsx
<DatePicker label='Start date' placeholder='Select a date' disabled />
```

## Small

```tsx
<DatePicker label='Start date' placeholder='Select a date' size='small' />
```

## Internationalization (i18n)

Two layers:

1. **UI labels** (buttons, input labels, separator) — override via `labels` or
   app-wide with `DesignSystemLocaleProvider`.
2. **Calendar content** (month and weekday names, input format hints, typed
   date parsing) — follows the `locale` prop (BCP 47).

```tsx
<DatePicker
  label='Fecha'
  locale='es-CO'
  labels={{
    startDate: 'Desde',
    endDate: 'Hasta',
    todayLabel: 'Hoy',
    separatorLabel: 'al',
    prevMonthLabel: 'Mes anterior',
    nextMonthLabel: 'Mes siguiente',
  }}
/>
```

```tsx
import { DesignSystemLocaleProvider } from '@worldresources/wri-design-systems'
;<DesignSystemLocaleProvider
  labels={{
    DatePicker: {
      todayLabel: 'Hoy',
      monthSelectLabel: 'Mes',
      yearSelectLabel: 'Año',
    },
  }}
>
  <App />
</DesignSystemLocaleProvider>
```

> **Note:** The component-level `labels` prop always takes precedence over the
> context provider.
