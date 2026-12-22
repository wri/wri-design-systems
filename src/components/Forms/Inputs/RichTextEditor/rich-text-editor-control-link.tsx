'use client'

/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import * as React from 'react'
import { Box, Text } from '@chakra-ui/react'
import type { IconButtonProps } from '../../Actions/IconButton/types'
import Button from '../../Actions/Button'
import IconButton from '../../Actions/IconButton'
import Popover from '../../../Overlays/Popover'
import Tooltip from '../../../Overlays/Tooltip'
import TextInput from '../TextInput'
import { RteLinkIcon } from '../../../icons'
import {
  getThemedColor,
  getThemedFontSize,
  getThemedLineHeight,
  getThemedSpacing,
} from '../../../../lib/theme'
import { pxToRem } from '../../../../lib/sizing'
import { useRichTextEditorContext } from './rich-text-editor-context'
import {
  isValidHref,
  normalizeHref,
} from './rich-text-editor-control-link-utils'

export const Link = (
  props: Omit<IconButtonProps, 'icon'> & {
    label?: string
    title?: string
    textLabel?: string
    urlLabel?: string
    urlPlaceholder?: string
    labelPlaceholder?: string
    applyLabel?: string
    cancelLabel?: string
    removeLabel?: string
    invalidUrlMessage?: string
  },
) => {
  const { editor, disabled } = useRichTextEditorContext()
  const [open, setOpen] = React.useState(false)
  const [urlValue, setUrlValue] = React.useState('')
  const [linkLabelValue, setLinkLabelValue] = React.useState('')
  const [errorMessage, setErrorMessage] = React.useState('')
  const selectionRef = React.useRef<{
    from: number
    to: number
    empty: boolean
    selectedText: string
  } | null>(null)

  React.useEffect(() => {
    if (disabled) {
      setOpen(false)
    }
  }, [disabled])

  if (!editor) return null

  const {
    label = 'Link',
    title = 'Edit link',
    textLabel = 'Text',
    urlLabel = 'Link',
    urlPlaceholder = 'https://example.org',
    labelPlaceholder = 'Label (optional)',
    applyLabel = 'Save',
    cancelLabel = 'Cancel',
    removeLabel = 'Remove',
    invalidUrlMessage = 'Please enter a valid URL',
    ...rest
  } = props
  const active = editor.isActive('link')

  const syncFromEditorState = () => {
    const { from, to, empty } = editor.state.selection
    const selectedText = editor.state.doc.textBetween(from, to, ' ').trim()
    selectionRef.current = { from, to, empty, selectedText }
    const initialValue =
      editor.getAttributes('link')?.href || selectedText || ''
    setUrlValue(initialValue || 'https://')
    setLinkLabelValue(selectedText)
    setErrorMessage('')
  }

  const restoreSelection = () => {
    if (!selectionRef.current) return editor.chain().focus()

    return editor.chain().focus().setTextSelection({
      from: selectionRef.current.from,
      to: selectionRef.current.to,
    })
  }

  const applyLink = () => {
    const href = normalizeHref(urlValue)
    const labelValue = linkLabelValue.trim()

    if (!href || !isValidHref(href)) {
      setErrorMessage(invalidUrlMessage)
      return
    }

    const chain = restoreSelection()
    const selection = selectionRef.current
    const docSize = editor.state.doc.content.size
    // Character right after the link position ('' when nothing follows).
    const charAfter = (pos: number) =>
      pos < docSize
        ? editor.state.doc.textBetween(pos, Math.min(pos + 1, docSize), ' ')
        : ''
    // A separator space is needed before a following word character or at
    // the end of the content, where typing right after would otherwise
    // continue inside the link.
    const needsTrailingSpace = (pos: number) => {
      const char = charAfter(pos)
      return char === '' || /[\p{L}\p{N}]/u.test(char)
    }
    const insertAt = (selection?.empty ? selection?.from : selection?.to) ?? 0
    const trailingSpace = { type: 'text', text: ' ' }
    const linkNode = (text: string) => ({
      type: 'text',
      text,
      marks: [{ type: 'link', attrs: { href } }],
    })

    if (selection?.empty) {
      chain
        .insertContent([
          linkNode(labelValue || href),
          ...(needsTrailingSpace(insertAt) ? [trailingSpace] : []),
        ])
        .run()
    } else if (labelValue && labelValue !== selection?.selectedText) {
      chain
        .insertContent([
          linkNode(labelValue),
          ...(needsTrailingSpace(insertAt) ? [trailingSpace] : []),
        ])
        .run()
    } else {
      // This branch only marks existing text, so the space is only needed
      // when nothing follows the link.
      chain.extendMarkRange('link').setLink({ href })
      if (charAfter(insertAt) === '') {
        chain.insertContentAt(insertAt, trailingSpace)
      }
      chain.run()
    }

    setOpen(false)
  }

  const removeLink = () => {
    restoreSelection().unsetLink().run()
    setOpen(false)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return

    // Only apply from the text inputs; the action buttons handle Enter natively.
    if ((event.target as HTMLElement).tagName !== 'INPUT') return

    event.preventDefault()
    applyLink()
  }

  return (
    <Popover
      open={open}
      onClose={() => setOpen(false)}
      disabled={disabled}
      placement='bottom'
      arrowAlignment='center'
      width={pxToRem(412)}
      content={
        <Box
          onKeyDown={handleKeyDown}
          css={{
            display: 'flex',
            flexDirection: 'column',
            gap: getThemedSpacing(400),
          }}
        >
          <Text
            css={{
              margin: 0,
              color: getThemedColor('neutral', 800),
              fontWeight: 'bold',
              fontSize: getThemedFontSize(400),
              lineHeight: getThemedLineHeight(600),
            }}
          >
            {title}
          </Text>

          <TextInput
            label={textLabel}
            placeholder={labelPlaceholder}
            disabled={disabled}
            noMarginBottom
            value={linkLabelValue}
            onChange={(event) => {
              setLinkLabelValue(event.target.value)
            }}
          />

          <TextInput
            label={urlLabel}
            placeholder={urlPlaceholder}
            disabled={disabled}
            noMarginBottom
            value={urlValue}
            errorMessage={errorMessage || undefined}
            onChange={(event) => {
              setUrlValue(event.target.value)
              if (errorMessage) {
                setErrorMessage('')
              }
            }}
          />

          <Box
            css={{
              display: 'flex',
              gap: getThemedSpacing(300),
              justifyContent: 'flex-end',
            }}
          >
            {active ? (
              <Button
                variant='secondary'
                label={removeLabel}
                disabled={disabled}
                onMouseDown={(event) => event.preventDefault()}
                onClick={removeLink}
              />
            ) : null}
            <Button
              variant='secondary'
              label={cancelLabel}
              disabled={disabled}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => setOpen(false)}
            />
            <Button
              variant='primary'
              label={applyLabel}
              disabled={disabled}
              onMouseDown={(event) => event.preventDefault()}
              onClick={applyLink}
            />
          </Box>
        </Box>
      }
    >
      <Box>
        <Tooltip content={label} preserveFocusOnChild>
          <IconButton
            icon={<RteLinkIcon />}
            aria-label={label}
            aria-pressed={active || open}
            disabled={disabled}
            onMouseDown={(event) => {
              // Keep editor selection while opening the popover.
              event.preventDefault()
            }}
            onClick={() => {
              if (!disabled) {
                if (!open) {
                  syncFromEditorState()
                }
                setOpen((currentOpen) => !currentOpen)
              }
            }}
            {...rest}
          />
        </Tooltip>
      </Box>
    </Popover>
  )
}
