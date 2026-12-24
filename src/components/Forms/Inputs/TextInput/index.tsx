import React, { useState } from 'react'
import { TextInputProps } from './types'
import { useLabels } from '../../../../lib/i18n/useLabels'
import FieldWrapper from '../FieldWrapper'
import TextInputControl from './TextInputControl'

const TextInput = ({
  label,
  caption,
  placeholder,
  errorMessage,
  required,
  disabled,
  size = 'default',
  showOptionalLabel = false,
  noMarginBottom = false,
  defaultValue = '',
  onChange,
  onFocus,
  onBlur,
  labels,
  value: controlledValue,
  ...rest
}: TextInputProps) => {
  const l = useLabels('TextInput', labels)
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const currentValue = isControlled
    ? String(controlledValue ?? '')
    : uncontrolledValue

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) {
      setUncontrolledValue(e.target.value)
    }

    if (onChange) {
      onChange(e)
    }
  }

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
      noMarginBottom={noMarginBottom}
      labels={{
        requiredSymbolLabel: l.requiredSymbolLabel,
        optionalSuffix: l.optionalSuffix,
      }}
      semantics='field'
    >
      <TextInputControl
        size={size}
        isFilled={Boolean(currentValue)}
        placeholder={placeholder}
        disabled={disabled}
        onChange={handleOnChange}
        value={currentValue}
        {...rest}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </FieldWrapper>
  )
}

export default TextInput
