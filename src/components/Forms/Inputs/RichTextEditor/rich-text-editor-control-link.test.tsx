import { fireEvent, render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { Popover as ChakraPopover } from '@chakra-ui/react'
import * as React from 'react'

import { RichTextEditorContext } from './rich-text-editor-context'
import { Link as LinkControl } from './rich-text-editor-control-link'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../testUtils').createChakraMock(),
)

// The Chakra mock renders Popover.Root as a plain <div> that always shows the
// content, so open/close state is asserted through the props the Popover
// forwards to Root (same approach as Popover.test.tsx).
const popoverRootCalls: Array<Record<string, unknown>> = []

beforeAll(() => {
  const originalRoot = (ChakraPopover as any).Root
  ;(ChakraPopover as any).Root = (props: any) => {
    popoverRootCalls.push(props)
    return originalRoot(props)
  }
})

beforeEach(() => {
  popoverRootCalls.length = 0
})

const lastRootCall = () => popoverRootCalls[popoverRootCalls.length - 1]

type FakeEditorOptions = {
  activeLink?: boolean
  href?: string
  selectedText?: string
  emptySelection?: boolean
  trailingChar?: string
}

const createFakeEditor = ({
  activeLink = false,
  href,
  selectedText = '',
  emptySelection = true,
  trailingChar = undefined,
}: FakeEditorOptions = {}) => {
  const chainCalls: Array<[string, unknown[]]> = []
  const editor = {
    isActive: (mark: string) => mark === 'link' && activeLink,
    getAttributes: () => (href ? { href } : {}),
    state: {
      selection: {
        from: 0,
        to: emptySelection ? 0 : selectedText.length,
        empty: emptySelection,
      },
      doc: {
        content: {
          size: selectedText.length + (trailingChar ? 1 : 0),
        },
        textBetween: (from: number, to: number) => {
          if (from >= selectedText.length) return trailingChar ?? ''
          if (to - from <= 1) return selectedText.slice(from, from + 1)
          return selectedText
        },
      },
    },
    chain: () => {
      const build = (): any =>
        new Proxy(
          { run: () => {} },
          {
            get: (_target, prop) =>
              prop === 'run'
                ? () => chainCalls.push(['run', []])
                : (...args: unknown[]) => {
                    chainCalls.push([String(prop), args])
                    return build()
                  },
          },
        )
      return build()
    },
  } as any

  return { editor, chainCalls }
}

const renderLinkControl = (options: FakeEditorOptions = {}) => {
  const { editor, chainCalls } = createFakeEditor(options)
  const utils = render(
    <RichTextEditorContext.Provider value={{ editor, disabled: false }}>
      <LinkControl />
    </RichTextEditorContext.Provider>,
  )

  return { ...utils, chainCalls }
}

const openPopover = () => {
  fireEvent.click(screen.getByRole('button', { name: 'Link' }))
}

describe('Link — accessibility', () => {
  it('renders the popover with no a11y violations', async () => {
    const { container } = renderLinkControl()

    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders an invalid URL state with no violations', async () => {
    const { container } = renderLinkControl()

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('Link — popover content', () => {
  it('renders the title, both fields, and Cancel/Save actions', () => {
    renderLinkControl()

    expect(screen.getByText('Edit link')).toBeInTheDocument()
    expect(screen.getByText('Text', { selector: 'label' })).toBeInTheDocument()
    expect(screen.getByText('Link', { selector: 'label' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  it('orders the Text field before the Link field', () => {
    const { container } = renderLinkControl()

    const textLabel = screen.getByText('Text', { selector: 'label' })
    const linkLabel = screen.getByText('Link', { selector: 'label' })

    expect(
      // eslint-disable-next-line no-bitwise
      textLabel.compareDocumentPosition(linkLabel) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()

    openPopover()
    const inputs = container.querySelectorAll('input')
    expect(inputs[0]).toHaveValue('')
    expect(inputs[1]).toHaveValue('https://')
  })

  it('omits Remove while the selection has no link', () => {
    renderLinkControl()

    expect(screen.queryByRole('button', { name: 'Remove' })).toBeNull()
  })

  it('shows Remove and prefills the URL when editing an existing link', () => {
    const { container } = renderLinkControl({
      activeLink: true,
      href: 'https://www.wri.org/',
    })

    openPopover()

    expect(container.querySelectorAll('input')[1]).toHaveValue(
      'https://www.wri.org/',
    )
    expect(screen.getByRole('button', { name: 'Remove' })).toBeInTheDocument()
  })
})

describe('Link — open state', () => {
  it('opens the popover from the toolbar trigger', () => {
    renderLinkControl()

    expect(lastRootCall().open).toBe(false)

    openPopover()

    expect(lastRootCall().open).toBe(true)
  })

  it('closes the popover on Cancel without touching the editor', () => {
    const { chainCalls } = renderLinkControl()

    openPopover()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(lastRootCall().open).toBe(false)
    expect(chainCalls).toHaveLength(0)
  })

  it('keeps the popover open when the URL is invalid', () => {
    renderLinkControl()

    openPopover()
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.getByText('Please enter a valid URL')).toBeInTheDocument()
    expect(lastRootCall().open).toBe(true)
  })
})

describe('Link — applying', () => {
  it('inserts a linked text node for an empty selection', () => {
    const { chainCalls } = renderLinkControl()

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    const insertContentCall = chainCalls.find(
      ([name]) => name === 'insertContent',
    )
    expect(insertContentCall?.[1][0]).toEqual([
      {
        type: 'text',
        text: 'https://www.wri.org/',
        marks: [{ type: 'link', attrs: { href: 'https://www.wri.org/' } }],
      },
      { type: 'text', text: ' ' },
    ])
    expect(lastRootCall().open).toBe(false)
  })

  it('sets the link on the selection when text is selected', () => {
    const { chainCalls } = renderLinkControl({
      emptySelection: false,
      selectedText: 'Example',
    })

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    const setLinkCall = chainCalls.find(([name]) => name === 'setLink')
    expect(setLinkCall?.[1][0]).toEqual({ href: 'https://www.wri.org/' })
    const insertAtCall = chainCalls.find(([name]) => name === 'insertContentAt')
    expect(insertAtCall?.[1]).toEqual([7, { type: 'text', text: ' ' }])
    expect(lastRootCall().open).toBe(false)
  })

  it('removes the link when editing an active link', () => {
    const { chainCalls } = renderLinkControl({
      activeLink: true,
      href: 'https://www.wri.org/',
    })

    openPopover()
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }))

    expect(chainCalls.some(([name]) => name === 'unsetLink')).toBe(true)
    expect(lastRootCall().open).toBe(false)
  })
  it('does not add a space when punctuation follows the link', () => {
    const { chainCalls } = renderLinkControl({
      emptySelection: false,
      selectedText: 'React hooks',
      trailingChar: '.',
    })

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(chainCalls.some(([name]) => name === 'setLink')).toBe(true)
    expect(chainCalls.some(([name]) => name === 'insertContentAt')).toBe(false)
    expect(lastRootCall().open).toBe(false)
  })

  it('appends a space to the link when nothing follows it', () => {
    const { chainCalls } = renderLinkControl({
      emptySelection: false,
      selectedText: 'React hooks',
    })

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(chainCalls.some(([name]) => name === 'setLink')).toBe(true)
    const insertAtCall = chainCalls.find(([name]) => name === 'insertContentAt')
    expect(insertAtCall?.[1]).toEqual([11, { type: 'text', text: ' ' }])
    expect(lastRootCall().open).toBe(false)
  })

  it('does not add a space when a word character follows the link', () => {
    const { chainCalls } = renderLinkControl({
      emptySelection: false,
      selectedText: 'React hooks',
      trailingChar: 'a',
    })

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(chainCalls.some(([name]) => name === 'setLink')).toBe(true)
    expect(chainCalls.some(([name]) => name === 'insertContentAt')).toBe(false)
    expect(lastRootCall().open).toBe(false)
  })

  it('inserts the relabelled link without a space before punctuation', () => {
    const { chainCalls } = renderLinkControl({
      emptySelection: false,
      selectedText: 'React hooks',
      trailingChar: '.',
    })

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[0], {
      target: { value: 'React Hooks' },
    })
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    const insertContentCall = chainCalls.find(
      ([name]) => name === 'insertContent',
    )
    expect(insertContentCall?.[1][0]).toEqual([
      {
        type: 'text',
        text: 'React Hooks',
        marks: [{ type: 'link', attrs: { href: 'https://www.wri.org/' } }],
      },
    ])
    expect(lastRootCall().open).toBe(false)
  })
})

describe('Link — keyboard', () => {
  it('applies the link with Enter from the URL field', () => {
    const { chainCalls } = renderLinkControl()

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.keyDown(inputs[1], { key: 'Enter' })

    const insertContentCall = chainCalls.find(
      ([name]) => name === 'insertContent',
    )
    expect(insertContentCall?.[1][0]).toEqual([
      {
        type: 'text',
        text: 'https://www.wri.org/',
        marks: [{ type: 'link', attrs: { href: 'https://www.wri.org/' } }],
      },
      { type: 'text', text: ' ' },
    ])
    expect(lastRootCall().open).toBe(false)
  })

  it('applies the link with Enter from the Text field', () => {
    const { chainCalls } = renderLinkControl({
      emptySelection: false,
      selectedText: 'Example',
    })

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.change(inputs[1], {
      target: { value: 'https://www.wri.org/' },
    })
    fireEvent.keyDown(inputs[0], { key: 'Enter' })

    const setLinkCall = chainCalls.find(([name]) => name === 'setLink')
    expect(setLinkCall?.[1][0]).toEqual({ href: 'https://www.wri.org/' })
    expect(lastRootCall().open).toBe(false)
  })

  it('keeps the popover open when the URL is invalid and Enter is pressed', () => {
    renderLinkControl()

    openPopover()
    const inputs = document.querySelectorAll('input')
    fireEvent.keyDown(inputs[1], { key: 'Enter' })

    expect(screen.getByText('Please enter a valid URL')).toBeInTheDocument()
    expect(lastRootCall().open).toBe(true)
  })

  it('does not apply the link when Enter is pressed on an action button', () => {
    const { chainCalls } = renderLinkControl()

    openPopover()
    fireEvent.keyDown(screen.getByRole('button', { name: 'Cancel' }), {
      key: 'Enter',
    })

    expect(chainCalls).toHaveLength(0)
  })
})
