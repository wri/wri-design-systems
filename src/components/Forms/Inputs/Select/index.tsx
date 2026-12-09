/* eslint-disable react/no-unknown-property */
/** @jsxImportSource @emotion/react */

import { useState } from 'react'

import {
  Box,
  createListCollection,
  HStack,
  SelectValueChangeDetails,
} from '@chakra-ui/react'
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from './BaseSelect'
import {
  selectContentStyles,
  selectItemCaptionStyles,
  selectItemLabelStyles,
  selectItemStyles,
  selectTriggerStyles,
} from './styled'
import { SelectItemProps, SelectProps } from './types'
import Tag from '../../Tag'
import Checkbox from '../../Controls/Checkbox'
import { useLabels } from '../../../../lib/i18n/useLabels'
import FieldWrapper from '../FieldWrapper'

const getCollectionItems = (items: SelectItemProps[]) =>
  createListCollection({ items })

const SelectValueItem = ({
  placeholder,
  size,
  disabled,
  showCaptionInTrigger,
}: {
  placeholder: string
  size: string
  disabled?: boolean
  showCaptionInTrigger?: boolean
}) => (
  <SelectValueText placeholder={placeholder}>
    {(items: SelectItemProps[]) => {
      const { label, caption } = items[0]
      return (
        <HStack flexDirection='column' alignItems='flex-start'>
          <p css={selectItemLabelStyles(size, disabled)}>{label}</p>
          {caption && showCaptionInTrigger ? (
            <p css={selectItemCaptionStyles(size, disabled)}>{caption}</p>
          ) : null}
        </HStack>
      )
    }}
  </SelectValueText>
)

const SelectMultipleValueItem = ({
  placeholder,
  removeItem,
  disabled,
}: {
  placeholder: string
  removeItem: (value: string) => void
  disabled?: boolean
}) => (
  <SelectValueText placeholder={placeholder}>
    {(items: SelectItemProps[]) =>
      items.map((item) => (
        <HStack key={item.value} flexDirection='row' alignItems='flex-start'>
          <Tag
            key={item.value}
            label={item.label}
            variant='info-grey'
            disabled={disabled}
            onClose={() => removeItem(item.value)}
            closable
          />
        </HStack>
      ))
    }
  </SelectValueText>
)

const Select = ({
  label,
  caption,
  placeholder = '',
  items,
  size = 'default',
  required,
  disabled,
  onChange,
  errorMessage,
  multiple,
  labels,
  showOptionalLabel = false,
  value: controlledValue,
  defaultValue,
  showCaptionInTrigger,
  ...rest
}: SelectProps) => {
  const l = useLabels('Select', labels)
  const [uncontrolledValue, setUncontrolledValue] = useState<string[]>(
    defaultValue || [],
  )
  const isControlled = controlledValue !== undefined
  const selectedItems = isControlled ? controlledValue : uncontrolledValue
  const selectItems = getCollectionItems(items)

  const onChangeHandler = (value: string[]) => {
    if (!isControlled) {
      setUncontrolledValue(value)
    }

    if (onChange) {
      onChange(value)
    }
  }

  const onItemRemove = (value: string) => {
    const newItems = selectedItems.filter((item) => item !== value)
    onChangeHandler(newItems)
  }

  const totalAriaLabel =
    `${label || l.defaultAriaLabel}${required ? l.requiredSuffix : ''}${
      caption ? ` ${caption}.` : ''
    }${disabled ? l.disabledSuffix : ''}`.trim()

  const isFilled = selectedItems.length > 0

  return (
    <FieldWrapper
      className='ds-select-input-container'
      label={label}
      caption={caption}
      errorMessage={errorMessage}
      required={required}
      disabled={disabled}
      size={size}
      showOptionalLabel={showOptionalLabel}
      semantics='group'
      containerProps={{
        tabIndex: disabled ? 0 : undefined,
        'aria-disabled': disabled,
        'aria-label': disabled ? totalAriaLabel : undefined,
      }}
    >
      <SelectRoot
        css={{}}
        collection={selectItems}
        disabled={disabled}
        required={required}
        multiple={multiple}
        aria-label={rest['aria-label'] || label}
        value={selectedItems}
        onValueChange={(details: SelectValueChangeDetails) =>
          onChangeHandler(details.value)
        }
        {...rest}
      >
        <SelectTrigger
          css={selectTriggerStyles(size, isFilled, !!errorMessage, multiple)}
          aria-label={rest['aria-label'] || label || l.defaultAriaLabel}
        >
          {multiple ? (
            <SelectMultipleValueItem
              placeholder={placeholder}
              disabled={disabled}
              removeItem={onItemRemove}
            />
          ) : (
            <SelectValueItem
              placeholder={placeholder}
              size={size}
              disabled={disabled}
              showCaptionInTrigger={showCaptionInTrigger}
            />
          )}
        </SelectTrigger>
        <SelectContent css={selectContentStyles(isFilled, !!errorMessage)}>
          {selectItems.items.map((item) => (
            <SelectItem
              css={selectItemStyles(multiple)}
              item={item}
              key={item.value}
            >
              <Box>
                <p css={selectItemLabelStyles(size)}>{item.label}</p>
                <p css={selectItemCaptionStyles(size)}>{item.caption}</p>
              </Box>
              {multiple ? (
                <Checkbox
                  checked={selectedItems.some(
                    (selectItem) => selectItem === item.value,
                  )}
                  aria-label={`Select ${item.label}`}
                  tabIndex={-1}
                />
              ) : null}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </FieldWrapper>
  )
}

export default Select
