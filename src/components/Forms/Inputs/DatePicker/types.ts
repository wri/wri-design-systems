import type { DatePicker as ChakraDatePicker } from '@chakra-ui/react'
import type { DatePickerLabels } from '../../../../lib/i18n/types'

export type { DatePickerLabels }

/** Selection mode of the picker. `'single'` renders one inline input, `'range'` renders two. */
export type DatePickerVariant = 'single' | 'range'

export type DatePickerSize = 'small' | 'default'

export type DatePickerValue = ChakraDatePicker.ValueChangeDetails['value']

export type DatePickerValueChangeDetails = ChakraDatePicker.ValueChangeDetails

export type DatePickerProps = Omit<
  ChakraDatePicker.RootProps,
  | 'selectionMode'
  | 'size'
  | 'variant'
  | 'colorPalette'
  | 'placeholder'
  | 'onChange'
  | 'onValueChange'
  | 'openOnClick'
  | 'format'
  | 'parse'
> & {
  /** Selects one date (`'single'`, default) or a start/end range (`'range'`) Defaults to `'single'` */
  variant?: DatePickerVariant
  /** Field label rendered above the input(s) */
  label?: string
  /** Visible labels for the range inputs. Omitted labels use the localized Start and End defaults. */
  rangeLabels?: { start?: string; end?: string }
  /** Helper text rendered below the label */
  caption?: string
  /** Error message rendered below the input(s) */
  errorMessage?: string
  /** Marks the field as required and shows the required indicator */
  required?: boolean
  /** Disables the input(s) and the calendar */
  disabled?: boolean
  /** Controls the input size Defaults to `'default'` */
  size?: DatePickerSize
  /** Shows the "(optional)" suffix for non-required fields Defaults to `false` */
  showOptionalLabel?: boolean
  /**
   * Placeholder for the inline input(s). A string applies to every input;
   * an object sets distinct placeholders for the range start/end inputs.
   * When omitted, the machine falls back to a locale-aware format hint
   * (e.g. "mm/dd/yyyy").
   */
  placeholder?: string | { start: string; end: string }
  /** Initial selection for uncontrolled usage Defaults to `[]` */
  defaultValue?: DatePickerValue
  /** Called whenever the selection changes */
  onChange?: (details: DatePickerValueChangeDetails) => void
  /** Formats selected dates for display and valueAsString. Pair with parse to support editing a custom format. */
  format?: ChakraDatePicker.RootProps['format']
  /** Parses typed or pasted date text. Return undefined when the text cannot be parsed. */
  parse?: ChakraDatePicker.RootProps['parse']
  /** BCP 47 locale used for calendar content, formatting and parsing Defaults to `'en-US'` */
  locale?: string
  /** IANA time zone identifier used by the calendar Defaults to `'UTC'` */
  timeZone?: string
  /** Override internal UI labels for internationalization support */
  labels?: Partial<DatePickerLabels>
}
