/** @jsxImportSource @emotion/react */

import React, { useState } from 'react'

import { Group, Menu as ChakraMenu, Portal } from '@chakra-ui/react'
import { MultiActionButtonProps } from './types'
import Button from '../Button'
import { ChevronDownIcon } from '../../../icons'
import {
  menuContentStyles,
  menuTriggerStyles,
  menuItemStyles,
  disabledGroupStyles,
  getTriggerMenuButtonStyle,
  getMenuTriggerIconColor,
} from './styled'
import { useLabels } from '../../../../lib/i18n/useLabels'

interface MenuContentProps extends ChakraMenu.ContentProps {
  portalled?: boolean
  portalRef?: React.RefObject<HTMLElement>
}

const MenuContent = React.forwardRef<HTMLDivElement, MenuContentProps>(
  (props, ref) => {
    const { portalled = true, portalRef, ...rest } = props
    return (
      <Portal disabled={!portalled} container={portalRef}>
        <ChakraMenu.Positioner>
          <ChakraMenu.Content css={menuContentStyles} ref={ref} {...rest} />
        </ChakraMenu.Positioner>
      </Portal>
    )
  },
)

const MultiActionButton = ({
  variant = 'primary',
  size = 'default',
  mainActionLabel,
  mainActionOnClick = () => {},
  otherActions = [],
  disabled: isDisabledProp,
  mainActionLeftIcon,
  mainActionRightIcon,
  leftActionDisabled,
  rightActionDisabled,
  labels,
  ...rest
}: MultiActionButtonProps) => {
  const l = useLabels('MultiActionButton', labels)
  const [isOpen, setIsOpen] = useState(false)

  const totalAriaLabel = isDisabledProp
    ? l.disabledAriaLabel(mainActionLabel)
    : undefined

  return (
    <Group
      css={disabledGroupStyles(variant)}
      attached={variant !== 'borderless'}
      aria-disabled={isDisabledProp}
      aria-label={totalAriaLabel}
      role='group'
    >
      <Button
        {...rest}
        label={mainActionLabel}
        variant={variant}
        size={size}
        onClick={mainActionOnClick}
        disabled={isDisabledProp || leftActionDisabled}
        leftIcon={mainActionLeftIcon}
        rightIcon={mainActionRightIcon}
        style={{ ...rest.style, ...getTriggerMenuButtonStyle(size, variant) }}
        css={menuTriggerStyles(variant, size)}
      />

      <ChakraMenu.Root
        onOpenChange={({ open }) => setIsOpen(open)}
        positioning={{ placement: 'bottom-end' }}
        onSelect={({ value }) => {
          const action = otherActions.find((item) => item.value === value)
          if (action && !action.disabled) {
            action.onClick()
          }
        }}
      >
        <ChakraMenu.Trigger
          css={menuTriggerStyles(variant, size, true)}
          data-group-item
          data-last
          asChild
        >
          <Button
            style={{
              ...rest.style,
              ...getTriggerMenuButtonStyle(size, variant),
            }}
            aria-label={l.openOptionsLabel(mainActionLabel)}
            aria-haspopup='menu'
            aria-expanded={isOpen}
            variant={variant}
            size={size}
            leftIcon={
              <ChevronDownIcon
                aria-hidden='true'
                rotate={isOpen ? '180' : '0'}
                color={getMenuTriggerIconColor(
                  variant,
                  isDisabledProp || rightActionDisabled,
                )}
                height={
                  size === 'small' ? '0.5rem !important' : '0.625rem !important'
                }
                width={
                  size === 'small' ? '0.5rem !important' : '0.625rem !important'
                }
              />
            }
            disabled={isDisabledProp || rightActionDisabled}
          />
        </ChakraMenu.Trigger>
        <MenuContent>
          {otherActions.map(({ label, value, disabled }) => (
            <ChakraMenu.Item
              css={menuItemStyles(size)}
              key={value}
              value={value}
              disabled={disabled}
            >
              {label}
            </ChakraMenu.Item>
          ))}
        </MenuContent>
      </ChakraMenu.Root>
    </Group>
  )
}

export default MultiActionButton
