/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import { useId } from 'react'
import type { ReactNode } from 'react'

import { DatePicker as ChakraDatePicker, Portal } from '@chakra-ui/react'
import { toCalendar, today } from '@internationalized/date'
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from '../../../icons'
import { useLabels } from '../../../../lib/i18n/useLabels'
import { DatePickerProps, DatePickerSize } from './types'
import FieldWrapper, { fieldWrapperLabelStyles } from '../FieldWrapper'
import Button from '../../Actions/Button'
import IconButton from '../../Actions/IconButton'
import Menu from '../../../Overlays/Menu'
import {
  datePickerContentStyles,
  datePickerControlStyles,
  datePickerFooterStyles,
  datePickerHeaderStyles,
  datePickerInputGroupStyles,
  datePickerInputRowStyles,
  datePickerRootStyles,
  datePickerTableStyles,
  datePickerViewStyles,
} from './styled'
import TextInputControl from '../TextInput/TextInputControl'

const PickerInput = ({
  index,
  label,
  ariaLabel,
  placeholder,
  size,
  disabled,
  children,
}: {
  index: number
  label?: string
  ariaLabel: string
  placeholder?: string
  size: DatePickerSize
  disabled?: boolean
  children?: ReactNode
}) => {
  const labelId = useId()

  return (
    <div css={datePickerInputGroupStyles}>
      {label ? (
        <ChakraDatePicker.Context>
          {(datePicker) => (
            <label
              id={labelId}
              htmlFor={datePicker.getInputProps({ index }).id}
              css={fieldWrapperLabelStyles(size, disabled)}
            >
              {label}
            </label>
          )}
        </ChakraDatePicker.Context>
      ) : null}
      <div css={datePickerInputRowStyles}>
        <ChakraDatePicker.Context>
          {(datePicker) => (
            <ChakraDatePicker.Input
              index={index}
              placeholder={placeholder}
              aria-label={label ? undefined : ariaLabel}
              aria-labelledby={label ? labelId : undefined}
              asChild
            >
              <TextInputControl
                size={size}
                isFilled={Boolean(datePicker.value[index])}
                hasEndAdornment={Boolean(children)}
              />
            </ChakraDatePicker.Input>
          )}
        </ChakraDatePicker.Context>
        {children}
      </div>
    </div>
  )
}

const CalendarHeader = ({
  monthLabel,
  yearLabel,
  prevLabel,
  nextLabel,
}: {
  monthLabel: string
  yearLabel: string
  prevLabel: string
  nextLabel: string
}) => (
  <ChakraDatePicker.ViewControl css={datePickerHeaderStyles}>
    <ChakraDatePicker.PrevTrigger asChild>
      <IconButton aria-label={prevLabel} icon={<ChevronLeftIcon />} />
    </ChakraDatePicker.PrevTrigger>
    <ChakraDatePicker.Context>
      {(datePicker) => {
        const { month, year } = datePicker.visibleRange.start
        const months = datePicker.getMonths()
        const years = datePicker.getYears()
        return (
          <>
            <Menu
              label={
                months.find((item) => item.value === month)?.label ??
                String(month)
              }
              triggerAriaLabel={monthLabel}
              items={months.map((item) => ({
                ...item,
                value: String(item.value),
              }))}
              onSelect={(value) => datePicker.focusMonth(Number(value))}
              menuWidth='content'
              portalled={false}
              isNormalFont
            />
            <Menu
              label={String(year)}
              triggerAriaLabel={yearLabel}
              items={years.map((item) => ({
                ...item,
                value: String(item.value),
              }))}
              onSelect={(value) => datePicker.focusYear(Number(value))}
              menuWidth='content'
              portalled={false}
              isNormalFont
            />
          </>
        )
      }}
    </ChakraDatePicker.Context>
    <ChakraDatePicker.NextTrigger asChild>
      <IconButton aria-label={nextLabel} icon={<ChevronRightIcon />} />
    </ChakraDatePicker.NextTrigger>
  </ChakraDatePicker.ViewControl>
)

const TodayButton = ({
  label,
  timeZone,
}: {
  label: ReactNode
  timeZone: string
}) => (
  <ChakraDatePicker.Context>
    {(datePicker) => {
      const currentDate = toCalendar(
        today(timeZone),
        datePicker.focusedValue.calendar,
      )
      const isRange = datePicker.selectionMode === 'range'
      return (
        <Button
          variant='secondary'
          label={label}
          type='button'
          style={{ width: '100%' }}
          disabled={
            datePicker.disabled ||
            datePicker.readOnly ||
            (!isRange && datePicker.isUnavailable(currentDate))
          }
          onClick={() => {
            if (isRange) {
              datePicker.setFocusedValue(currentDate)
            } else {
              datePicker.selectToday()
            }
          }}
        />
      )
    }}
  </ChakraDatePicker.Context>
)

const DatePicker = ({
  variant = 'single',
  label,
  caption,
  errorMessage,
  required,
  disabled,
  size = 'default',
  showOptionalLabel = false,
  placeholder,
  rangeLabels,
  defaultValue = [],
  value: controlledValue,
  onChange,
  locale = 'en-US',
  timeZone = 'UTC',
  labels,
  ...rest
}: DatePickerProps) => {
  const l = useLabels('DatePicker', labels)
  const hasError = !!errorMessage
  const isRange = variant === 'range'

  const startPlaceholder =
    typeof placeholder === 'string' ? placeholder : placeholder?.start
  const endPlaceholder =
    typeof placeholder === 'string' ? placeholder : placeholder?.end

  return (
    <FieldWrapper
      className='ds-text-input-container'
      label={label}
      caption={caption}
      errorMessage={errorMessage}
      required={required}
      disabled={disabled}
      size={size}
      showOptionalLabel={showOptionalLabel}
      labels={{
        requiredSymbolLabel: l.requiredSymbolLabel,
        optionalSuffix: l.optionalSuffix,
      }}
      semantics='field'
    >
      <ChakraDatePicker.Root
        selectionMode={isRange ? 'range' : 'single'}
        locale={locale}
        timeZone={timeZone}
        disabled={disabled}
        required={required}
        invalid={hasError}
        closeOnSelect={!isRange}
        fixedWeeks
        positioning={{ placement: 'bottom-start', gutter: 16 }}
        onValueChange={onChange}
        value={controlledValue}
        defaultValue={defaultValue}
        css={datePickerRootStyles}
        outsideDaySelectable
        openOnClick
        {...rest}
      >
        <ChakraDatePicker.Control css={datePickerControlStyles}>
          {isRange ? (
            <PickerInput
              index={0}
              label={rangeLabels?.start ?? l.startDate}
              ariaLabel={l.startDate}
              placeholder={startPlaceholder}
              size={size}
              disabled={disabled}
            />
          ) : null}
          <PickerInput
            index={isRange ? 1 : 0}
            label={isRange ? (rangeLabels?.end ?? l.endDate) : undefined}
            ariaLabel={isRange ? l.endDate : l.dateInputAriaLabel}
            placeholder={isRange ? endPlaceholder : startPlaceholder}
            size={size}
            disabled={disabled}
          >
            <ChakraDatePicker.Context>
              {(datePicker) => {
                const canClear =
                  datePicker.value.length > 0 &&
                  !datePicker.disabled &&
                  !datePicker.readOnly
                const showCalendar = !canClear

                return (
                  <ChakraDatePicker.IndicatorGroup
                    position={canClear && showCalendar ? 'static' : undefined}
                    transform={canClear && showCalendar ? 'none' : undefined}
                  >
                    {canClear ? (
                      <ChakraDatePicker.ClearTrigger asChild>
                        <IconButton
                          aria-label={l.clearSelectionLabel}
                          icon={<CloseIcon />}
                        />
                      </ChakraDatePicker.ClearTrigger>
                    ) : null}
                    {showCalendar ? (
                      <ChakraDatePicker.Trigger asChild>
                        <IconButton
                          aria-label={l.toggleCalendarLabel}
                          icon={<CalendarIcon />}
                        />
                      </ChakraDatePicker.Trigger>
                    ) : null}
                  </ChakraDatePicker.IndicatorGroup>
                )
              }}
            </ChakraDatePicker.Context>
          </PickerInput>
        </ChakraDatePicker.Control>

        <Portal>
          <ChakraDatePicker.Positioner>
            <ChakraDatePicker.Content css={datePickerContentStyles}>
              <ChakraDatePicker.View view='day' css={datePickerViewStyles}>
                <CalendarHeader
                  monthLabel={l.monthSelectLabel}
                  yearLabel={l.yearSelectLabel}
                  prevLabel={l.prevMonthLabel}
                  nextLabel={l.nextMonthLabel}
                />
                <ChakraDatePicker.DayTable css={datePickerTableStyles} />
              </ChakraDatePicker.View>

              <div css={datePickerFooterStyles}>
                <TodayButton label={l.todayLabel} timeZone={timeZone} />
              </div>
            </ChakraDatePicker.Content>
          </ChakraDatePicker.Positioner>
        </Portal>
      </ChakraDatePicker.Root>
    </FieldWrapper>
  )
}

export default DatePicker
