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

| Prop                | Type                                                                                      | Default                 | Description                                                                                                                                                                                             |
| ------------------- | ----------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `caption`           | `string`                                                                                  | —                       | Helper text rendered below the label                                                                                                                                                                    |
| `defaultValue`      | `DateValue[]`                                                                             | `[]`                    | Initial selection for uncontrolled usage. Single mode holds one entry, range mode holds `[start, end]`                                                                                                  |
| `disabled`          | `boolean`                                                                                 | —                       | Disables the input(s) and the calendar                                                                                                                                                                  |
| `errorMessage`      | `string`                                                                                  | —                       | Error message rendered below the input(s)                                                                                                                                                               |
| `format`            | `(date: DateValue, details: { locale: string; timeZone: string }) => string`              | Locale formatter        | Formats selected dates for display and valueAsString. Pair with parse to support editing a custom format.                                                                                               |
| `parse`             | `(text: string, details: { locale: string; timeZone: string }) => DateValue \| undefined` | Locale parser           | Parses typed or pasted date text. Return undefined when the text cannot be parsed.                                                                                                                      |
| `label`             | `string`                                                                                  | —                       | Field label rendered above the input(s)                                                                                                                                                                 |
| `labels`            | `Partial<DatePickerLabels>`                                                               | —                       | Override internal UI labels for internationalization support                                                                                                                                            |
| `locale`            | `string`                                                                                  | `'en-US'`               | BCP 47 locale used for the calendar month/weekday names, the input format hint and parsing typed dates                                                                                                  |
| `min` / `max`       | `DateValue`                                                                               | —                       | Bounds for selectable dates (also constrains the year dropdown)                                                                                                                                         |
| `onChange`          | `(details: DatePickerValueChangeDetails) => void`                                         | —                       | Called whenever the selection changes. `details.value` holds the `DateValue[]` selection and `details.valueAsString` the formatted strings                                                              |
| `placeholder`       | `string \| { start: string; end: string }`                                                | —                       | Placeholder for the inline input(s). A string applies to every input; an object sets distinct placeholders for the range start/end inputs. Falls back to a locale-aware format hint (e.g. "mm/dd/yyyy") |
| `rangeLabels`       | `{ start?: string; end?: string }`                                                        | Localized Start and End | Visible labels for the range inputs. Omitted labels use the localized Start and End defaults.                                                                                                           |
| `required`          | `boolean`                                                                                 | —                       | Marks the field as required and shows the required indicator                                                                                                                                            |
| `showOptionalLabel` | `boolean`                                                                                 | `false`                 | Shows the "(optional)" suffix for non-required fields                                                                                                                                                   |
| `size`              | `'small' \| 'default'`                                                                    | `'default'`             | Controls the input size                                                                                                                                                                                 |
| `timeZone`          | `string`                                                                                  | `'UTC'`                 | IANA time zone identifier used by the calendar (and the "Today" button)                                                                                                                                 |
| `value`             | `DateValue[]`                                                                             | —                       | Controlled selection. When provided, the component is fully controlled — pair with `onChange`                                                                                                           |
| `variant`           | `'single' \| 'range'`                                                                     | `'single'`              | `'single'` renders one input and picks one date; `'range'` renders two inline inputs connected in the calendar                                                                                          |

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
  startDate: string // Default: "Start"
  endDate: string // Default: "End"
  todayLabel: ReactNodeLabel // Default: "Today"
  prevMonthLabel: string // Default: "Previous month"
  nextMonthLabel: string // Default: "Next month"
  monthSelectLabel: string // Default: "Month"
  yearSelectLabel: string // Default: "Year"
  toggleCalendarLabel: string // Default: "Toggle calendar"
  clearSelectionLabel: string // Default: "Clear selection"
}
```

## Custom date formats

The Date Picker passes `format` and `parse` directly to Chakra UI. Use
`format` to display a selected date and `parse` to turn editable text back
into a `DateValue`. Chakra supplies both callbacks with `locale` and
`timeZone`. Set `placeholder` separately to tell users what to enter.

The **Day Month Year Format** and **Year Month Day Range Format** stories each
provide a standalone example under **Show code**. The following example uses
the same callbacks with `date-fns` to display `03/04/26` in a single picker and
`2026/04/03` in a range picker.

```tsx
import { DatePicker } from '@worldresources/wri-design-systems'
import { parseDate, toCalendarDate } from '@internationalized/date'
import { format, isValid, parse, parseISO } from 'date-fns'

function dateFnsFormat(pattern: string) {
  return {
    format: (date: Parameters<typeof toCalendarDate>[0]) =>
      format(parseISO(toCalendarDate(date).toString()), pattern),
    parse: (text: string) => {
      const date = parse(text, pattern, new Date(2026, 0, 1))
      if (!isValid(date) || format(date, pattern) !== text) return undefined
      return parseDate(format(date, 'yyyy-MM-dd'))
    },
  }
}

export function AppointmentDate() {
  return (
    <DatePicker
      label='Appointment date'
      locale='en-GB'
      placeholder='DD/MM/YY'
      defaultValue={[parseDate('2026-04-03')]}
      {...dateFnsFormat('dd/MM/yy')}
    />
  )
}

export function TravelDates() {
  return (
    <DatePicker
      label='Travel dates'
      variant='range'
      rangeLabels={{ start: 'Depart', end: 'Return' }}
      placeholder={{ start: 'Departure date', end: 'Return date' }}
      caption='Enter dates as YYYY/MM/DD'
      defaultValue={[parseDate('2026-04-03'), parseDate('2026-04-10')]}
      {...dateFnsFormat('yyyy/MM/dd')}
    />
  )
}
```

### Input and formatting limits

- **Display and entry.** A formatter can display text such as `03 Apr 2026`,
  but Chakra’s editable input filters characters to digits and the locale’s
  date separator. Month names, literal text, and separators from another
  locale can be stripped or blocked before `parse` receives them. For example,
  use `/` with the default `en-US` locale and `.` with `de-DE`.
- **Matching callbacks.** Pair a custom `format` with a `parse` that accepts its
  output. The example parser checks that formatting the parsed date produces
  the exact text entered, so `3/4/26` is rejected by the example expecting
  `03/04/26`. The placeholder provides a hint only.
- **Partial and invalid input.** Chakra can call `parse` while the user types,
  as well as when they press Enter or leave the field. Return `undefined` for
  partial or invalid text. Chakra can fall back to the focused calendar date
  when committing unparseable text, so returning `undefined` alone does not
  guarantee an error message or that the previous selection is preserved.
- **Years and stored values.** The example’s `yy` parser interprets two-digit
  years relative to its 2026 reference date. Use `yyyy` when the century
  needs to be explicit. Use `onChange`’s `value` for date data and
  `valueAsString` for formatted text. A named field submits its input text
  in a native form.

[Chakra UI formatting and parsing](https://chakra-ui.com/docs/components/date-picker#formatting--parsing)

## Range

```tsx
<DatePicker
  label='Travel dates'
  variant='range'
  rangeLabels={{ start: 'Depart', end: 'Return' }}
  placeholder={{ start: 'Add departure date', end: 'Add return date' }}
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

1. **UI labels** (buttons, input labels) — override via `labels` or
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
