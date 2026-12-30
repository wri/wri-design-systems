import React from 'react'

const allowedProps = new Set([
  'aria-label',
  'aria-labelledby',
  'aria-describedby',
  'aria-disabled',
  'aria-expanded',
  'aria-haspopup',
  'aria-controls',
  'aria-pressed',
  'aria-invalid',
  'aria-required',
  'aria-live',
  'aria-current',
  'aria-selected',
  'aria-modal',
  'aria-roledescription',
  'role',
  'id',
  'type',
  'disabled',
  'tabIndex',
  'className',
  'alt',
  'src',
  'name',
  'value',
  'onChange',
  'checked',
  'defaultChecked',
  'placeholder',
  'multiple',
  'min',
  'max',
  'step',
  'minLength',
  'maxLength',
  'size',
  'htmlFor',
  'data-group-item',
  'data-last',
  'data-has-mark-label',
  'style',
])

const domEventProps = new Set([
  'onClick',
  'onKeyDown',
  'onKeyUp',
  'onKeyPress',
  'onFocus',
  'onBlur',
  'onChange',
  'onInput',
  'onSubmit',
  'onMouseEnter',
  'onMouseLeave',
  'onMouseDown',
  'onMouseUp',
  'onPointerDown',
  'onPointerUp',
  'onTouchStart',
  'onTouchEnd',
])

const cleanProps = (props: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key]) =>
        allowedProps.has(key) ||
        key.startsWith('data-') ||
        domEventProps.has(key),
    ),
  )

const el = (
  tag: keyof JSX.IntrinsicElements,
  extraProps: Record<string, unknown> = {},
) =>
  function create({ children, ...rest }: any, ref?: any) {
    return React.createElement(
      tag,
      { ref, ...extraProps, ...cleanProps(rest) },
      children,
    )
  }

/**
 * Bridges the mock Combobox.Root's `onInputValueChange` to the mock
 * Combobox.Input: the real Chakra Input reports typing through the Root
 * context, so the mock wires the input's change event to the callback the
 * component passed to Root. Without this, `inputValue` can never change in
 * tests (e.g. creatable Combobox rows would never render).
 */
const ComboboxInputContext = React.createContext<{
  onInputValueChange?: (details: {
    inputValue: string
    reason?: string
  }) => void
}>({})

/**
 * Bridges the mocked Popover.Root's open state to the mocked
 * Popover.Trigger: the real Chakra Root owns the open state machine and the
 * Trigger merges its handlers onto the child, so tests can open/close
 * uncontrolled popovers by clicking the trigger.
 */
const PopoverRootContext = React.createContext<{
  open: boolean
  setOpen: (open: boolean) => void
} | null>(null)

/**
 * Bridges the mocked FileUpload.Root's `onFileAccept` / hidden input ref to
 * the mock Dropzone and HiddenInput: the real Ark machine owns the hidden
 * input, opens the native picker when the dropzone or trigger is clicked,
 * and routes selected files through accept/reject callbacks. The mock wires
 * the same triangle so tests can pick files and hit the component's
 * `onFileAccept` handler.
 */
const FileUploadContext = React.createContext<{
  onFileAccept?: (details: { files: File[] }) => void
  acceptedFiles: File[]
  maxFiles: number
  inputRef: { current: HTMLInputElement | null }
} | null>(null)

export const createChakraMock = () => {
  const { Fragment } = React

  return {
    createSystem: () => ({ tokens: { getVar: () => '' } }),
    defaultConfig: {},
    Box: React.forwardRef(el('div')),
    Flex: React.forwardRef(el('div')),
    Text: React.forwardRef(el('p')),
    Group: React.forwardRef(el('div', { role: 'group' })),
    Stack: React.forwardRef(el('div')),
    HStack: React.forwardRef(el('div')),
    VisuallyHidden: el('span'),
    Portal: ({ children }: any) => React.createElement(Fragment, {}, children),
    // Mirrors real Chakra's InputGroup: renders the startElement slot, the
    // single child input, then the endElement slot (e.g. a clear button).
    // The previous plain-div mock dropped both slots, so components relying
    // on endElement affordances never rendered them in tests.
    InputGroup: ({ children, startElement, endElement, ...rest }: any) =>
      React.createElement(
        'div',
        cleanProps(rest),
        startElement,
        children,
        endElement,
      ),
    ButtonGroup: el('div'),
    Spinner: el('span', { role: 'status' }),
    Button: React.forwardRef(el('button', { type: 'button' })),
    // Real Chakra's CloseButton defaults to aria-label "Close" (its icon-only
    // X affordance), so the mock carries the same accessible name.
    CloseButton: React.forwardRef(
      el('button', { type: 'button', 'aria-label': 'Close' }),
    ),
    Icon: React.forwardRef(el('span', { 'aria-hidden': true })),
    Blockquote: {
      Root: React.forwardRef(el('figure')),
      Content: React.forwardRef(el('blockquote')),
      Caption: React.forwardRef(el('figcaption')),
      Icon: React.forwardRef(({ children, asChild, ...rest }: any, ref: any) =>
        asChild
          ? React.createElement(React.Fragment, {}, children)
          : React.createElement(
              'svg',
              { ref, 'aria-hidden': true, ...cleanProps(rest) },
              children,
            ),
      ),
    },
    Tag: {
      Root: React.forwardRef(el('span')),
      Label: el('span'),
      StartElement: el('span'),
      EndElement: el('span'),
    },
    Input: React.forwardRef(el('input', { type: 'text' })),
    Avatar: {
      Root: React.forwardRef(el('div')),
      Image: React.forwardRef(el('img')),
      Fallback: el('span'),
    },
    Alert: {
      Root: React.forwardRef(el('div')),
      Indicator: el('span', { 'aria-hidden': true }),
      Content: el('div'),
      Title: el('p'),
      Description: el('div'),
    },
    Dialog: {
      Root: el('div'),
      Backdrop: el('div'),
      Positioner: React.forwardRef(el('div')),
      Content: el('div', { role: 'dialog', 'aria-modal': true }),
      Header: el('div'),
      Title: el('h2'),
      Body: el('div'),
      Footer: el('div'),
      CloseTrigger: React.forwardRef(
        ({ children, asChild, ...rest }: any, ref: any) =>
          asChild
            ? React.createElement(React.Fragment, {}, children)
            : React.createElement(
                'button',
                { ref, type: 'button', ...cleanProps(rest) },
                children,
              ),
      ),
    },
    Textarea: React.forwardRef(el('textarea')),
    Field: {
      Root: el('fieldset'),
      Label: el('label'),
      RequiredIndicator: el('span', { 'aria-hidden': true }),
      HelperText: el('div'),
      ErrorText: el('div', { role: 'status', 'aria-live': 'polite' }),
    },
    Checkbox: {
      Root: el('label'),
      HiddenInput: el('input', { type: 'checkbox' }),
      Control: el('span'),
      Label: el('span'),
    },
    CheckboxCard: {
      Root: el('label'),
      HiddenInput: el('input', { type: 'checkbox' }),
      Control: el('span'),
      Content: el('div'),
      Label: el('span'),
      Description: el('div'),
      Indicator: el('span', { 'aria-hidden': true }),
      Addon: el('div'),
    },
    CheckboxGroup: el('div', { role: 'group' }),
    RadioGroup: {
      Root: el('div', { role: 'radiogroup' }),
      Item: el('label'),
      ItemHiddenInput: el('input', { type: 'radio' }),
      ItemIndicator: el('span', { 'aria-hidden': true }),
      ItemText: el('span'),
    },
    RadioCard: {
      Root: el('div'),
      Item: el('label'),
      ItemHiddenInput: el('input', { type: 'radio' }),
      ItemControl: el('span'),
      ItemIndicator: el('span', { 'aria-hidden': true }),
      ItemAddon: el('div'),
    },
    Slider: {
      Root: React.forwardRef(el('div', { role: 'group' })),
      Control: el('div'),
      Track: el('div'),
      Range: el('div'),
      Thumb: el('div'),
      HiddenInput: el('input', { type: 'range', 'aria-hidden': true }),
      MarkerGroup: el('div'),
      Marker: el('div'),
      MarkerIndicator: el('span', { 'aria-hidden': true }),
    },
    FileUpload: {
      Root: ({
        children,
        onFileAccept,
        acceptedFiles = [],
        maxFiles = 1,
        ...rest
      }: any) => {
        const inputRef = React.useRef<HTMLInputElement | null>(null)
        return React.createElement(
          FileUploadContext.Provider,
          { value: { onFileAccept, acceptedFiles, maxFiles, inputRef } },
          React.createElement('div', cleanProps(rest), children),
        )
      },
      HiddenInput: React.forwardRef((props: any, forwardedRef: any) => {
        const context = React.useContext(FileUploadContext)
        const targetRef = forwardedRef
        const setRef = (node: HTMLInputElement | null) => {
          if (context) context.inputRef.current = node
          if (typeof targetRef === 'function') targetRef(node)
          else if (targetRef) targetRef.current = node
        }
        return React.createElement('input', {
          ref: setRef,
          type: 'file',
          multiple: (context?.maxFiles ?? 1) > 1,
          ...cleanProps(props),
          onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
            props.onChange?.(event)
            const files = Array.from(event.target.files ?? [])
            if (context && files.length) {
              const next =
                context.maxFiles > 1
                  ? [...context.acceptedFiles, ...files].slice(
                      0,
                      context.maxFiles,
                    )
                  : files.slice(0, 1)
              context.onFileAccept?.({ files: next })
            }
          },
        })
      }),
      Dropzone: React.forwardRef(
        ({ children, onClick, ...rest }: any, ref: any) => {
          const context = React.useContext(FileUploadContext)
          return React.createElement(
            'div',
            {
              ref,
              ...cleanProps(rest),
              onClick: (event: React.MouseEvent<HTMLDivElement>) => {
                onClick?.(event)
                context?.inputRef.current?.click()
              },
            },
            children,
          )
        },
      ),
      DropzoneContent: el('div'),
      Trigger: React.forwardRef(
        ({ children, asChild, ...rest }: any, ref: any) => {
          const context = React.useContext(FileUploadContext)
          const openPicker = () => context?.inputRef.current?.click()
          if (asChild) {
            const child = React.Children.only(
              children,
            ) as React.ReactElement<any>
            return React.cloneElement(child, {
              ref,
              ...cleanProps(rest),
              onClick: (...args: any[]) => {
                child.props.onClick?.(...args)
                openPicker()
              },
            } as any)
          }
          return React.createElement(
            'button',
            { ref, type: 'button', ...cleanProps(rest), onClick: openPicker },
            children,
          )
        },
      ),
      ItemGroup: el('ul'),
      Item: el('li'),
      ItemName: el('span'),
      ItemSizeText: el('span'),
      ItemPreview: el('span'),
      ItemDeleteTrigger: el('button', { type: 'button' }),
      ClearTrigger: el('button', { type: 'button' }),
      Label: el('label'),
    },
    Switch: {
      Root: el('label'),
      HiddenInput: el('input', { type: 'checkbox' }),
      Label: el('span'),
      Control: el('span'),
      Thumb: el('span'),
      ThumbIndicator: el('span', { 'aria-hidden': true }),
    },
    Combobox: {
      Root: ({ children, onInputValueChange, ...rest }: any) =>
        React.createElement(
          ComboboxInputContext.Provider,
          { value: { onInputValueChange } },
          React.createElement('div', cleanProps(rest), children),
        ),
      Control: el('div'),
      Input: React.forwardRef((props: any, ref: any) => (
        <ComboboxInputContext.Consumer>
          {({ onInputValueChange }) =>
            React.createElement('input', {
              ref,
              type: 'text',
              ...cleanProps(props),
              onChange: (event: any) => {
                props.onChange?.(event)
                onInputValueChange?.({
                  inputValue: (event.target as HTMLInputElement).value,
                  reason: 'input-change',
                })
              },
            })
          }
        </ComboboxInputContext.Consumer>
      )),
      IndicatorGroup: el('div'),
      ClearTrigger: ({
        onClick,
        ...rest
      }: React.ButtonHTMLAttributes<HTMLButtonElement> & {
        onClick?: React.MouseEventHandler<HTMLButtonElement>
      }) => (
        <ComboboxInputContext.Consumer>
          {({ onInputValueChange }) =>
            React.createElement('button', {
              type: 'button',
              ...cleanProps(rest),
              onClick: (event: React.MouseEvent<HTMLButtonElement>) => {
                onClick?.(event)
                onInputValueChange?.({
                  inputValue: '',
                  reason: 'clear-trigger',
                })
              },
            })
          }
        </ComboboxInputContext.Consumer>
      ),
      Trigger: el('button', { type: 'button' }),
      Positioner: el('div'),
      Content: el('div'),
      Empty: el('div'),
      Item: el('div'),
      ItemIndicator: el('span', { 'aria-hidden': true }),
    },
    DatePicker: {
      Root: ({ children, ...rest }: any) =>
        React.createElement('div', cleanProps(rest), children),
      Control: el('div'),
      Input: ({ index, asChild, children, ...rest }: any) => {
        const props = {
          id: `date-picker-input-${index}`,
          type: 'text',
          'data-index': index,
          ...cleanProps(rest),
        }
        return asChild
          ? React.cloneElement(children, props)
          : React.createElement('input', props)
      },
      Positioner: el('div'),
      Content: el('div'),
      View: ({ children, ...rest }: any) =>
        React.createElement('div', cleanProps(rest), children),
      ViewControl: el('div'),
      PrevTrigger: ({ children }: any) => children,
      NextTrigger: ({ children }: any) => children,
      IndicatorGroup: el('div'),
      Trigger: ({ children }: any) => children,
      DayTable: el('table'),
      // Render-prop context: hands a stub machine api to children so header
      // dropdowns and the Today button render without the real Zag machine.
      Context: ({ children }: any) =>
        children({
          value: [],
          getInputProps: ({ index }: any) => ({
            id: `date-picker-input-${index}`,
          }),
          focusedValue: { calendar: { identifier: 'gregory' } },
          isUnavailable: () => false,
          visibleRange: { start: { month: 1, year: 2026 }, end: {} },
          getMonths: () =>
            [
              'January',
              'February',
              'March',
              'April',
              'May',
              'June',
              'July',
              'August',
              'September',
              'October',
              'November',
              'December',
            ].map((label, i) => ({ label, value: i + 1 })),
          getYears: () => [{ label: '2026', value: 2026 }],
          focusMonth: () => {},
          focusYear: () => {},
          setFocusedValue: () => {},
        }),
    },
    Menu: {
      Root: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      Trigger: React.forwardRef(
        ({ children, asChild, ...rest }: any, ref: any) =>
          asChild
            ? React.createElement(React.Fragment, {}, children)
            : React.createElement(
                'button',
                { ref, type: 'button', ...cleanProps(rest) },
                children,
              ),
      ),
      Positioner: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      Content: React.forwardRef(({ children, ...rest }: any, ref: any) =>
        React.createElement(
          'div',
          { ref, role: 'menu', ...cleanProps(rest) },
          children,
        ),
      ),
      Item: ({ children, ...rest }: any) =>
        React.createElement(
          'div',
          { role: 'menuitem', ...cleanProps(rest) },
          children,
        ),
      ItemCommand: ({ children, ...rest }: any) =>
        React.createElement('span', cleanProps(rest), children),
      ItemText: ({ children, ...rest }: any) =>
        React.createElement('span', cleanProps(rest), children),
      ItemGroupLabel: ({ children, ...rest }: any) =>
        React.createElement('div', cleanProps(rest), children),
      ItemGroup: ({ children, ...rest }: any) =>
        React.createElement('div', cleanProps(rest), children),
      Separator: () => React.createElement('div', { role: 'separator' }),
      Arrow: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      ArrowTip: () => null,
      TriggerItem: React.forwardRef(({ children, ...rest }: any, ref: any) =>
        React.createElement(
          'button',
          { ref, type: 'button', ...cleanProps(rest) },
          children,
        ),
      ),
    },
    Tooltip: {
      Root: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      Trigger: React.forwardRef(
        ({ children, asChild, ...rest }: any, ref: any) =>
          asChild
            ? React.createElement(React.Fragment, {}, children)
            : React.createElement(
                'span',
                { ref, ...cleanProps(rest) },
                children,
              ),
      ),
      Content: ({ children, ...rest }: any) =>
        React.createElement(
          'div',
          { role: 'tooltip', ...cleanProps(rest) },
          children,
        ),
      Positioner: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      Arrow: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      ArrowTip: () => null,
    },
    Popover: {
      Root: ({
        children,
        open: controlledOpen,
        onOpenChange,
        ...rest
      }: any) => {
        const [internalOpen, setInternalOpen] = React.useState(false)
        const isControlled = controlledOpen !== undefined
        const open = isControlled ? controlledOpen : internalOpen
        const setOpen = React.useCallback(
          (nextOpen: boolean) => {
            if (!isControlled) setInternalOpen(nextOpen)
            onOpenChange?.({ open: nextOpen })
          },
          [isControlled, onOpenChange],
        )

        return React.createElement(
          PopoverRootContext.Provider,
          { value: { open, setOpen } },
          React.createElement('div', cleanProps(rest), children),
        )
      },
      Anchor: React.forwardRef(
        ({ children, asChild, ...rest }: any, ref: any) =>
          asChild
            ? React.createElement(React.Fragment, {}, children)
            : React.createElement(
                'div',
                { ref, ...cleanProps(rest) },
                children,
              ),
      ),
      Trigger: React.forwardRef(
        ({ children, asChild, ...rest }: any, ref: any) => {
          const context = React.useContext(PopoverRootContext)
          const triggerProps = {
            'aria-expanded': context?.open,
            'aria-haspopup': 'dialog',
          }

          if (asChild) {
            // Merges the trigger handlers onto the child like the real Chakra
            // Trigger, composing with the child's own onClick. ARIA state attrs
            // only apply to native buttons — axe rejects aria-expanded on
            // generic wrapper elements (e.g. the RTE's trigger Box).
            const childOnClick = children.props.onClick
            const isButtonChild = children.type === 'button'
            return React.cloneElement(children, {
              onClick: (...args: any[]) => {
                childOnClick?.(...args)
                context?.setOpen(!context?.open)
              },
              ...(isButtonChild ? triggerProps : {}),
            })
          }

          return React.createElement('button', {
            ref,
            type: 'button',
            ...triggerProps,
            ...cleanProps(rest),
            onClick: (event: any) => {
              rest.onClick?.(event)
              context?.setOpen(!context?.open)
            },
          })
        },
      ),
      Positioner: el('div'),
      Content: el('div'),
      Body: el('div'),
      Arrow: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      ArrowTip: () => null,
    },
    Select: {
      Root: el('div'),
      Label: el('label'),
      Trigger: React.forwardRef(el('button', { type: 'button' })),
      HiddenSelect: el('select', { 'aria-hidden': true }),
      ValueText: ({ children, placeholder }: any) =>
        React.createElement(
          'span',
          null,
          typeof children === 'function'
            ? children([])
            : children || placeholder,
        ),
      Context: ({ children }: any) =>
        typeof children === 'function'
          ? children({
              selectedItems: [],
              collection: { stringifyItem: (item: any) => item.label },
            })
          : children,
      Content: el('div'),
      Item: el('div'),
      ItemText: el('span'),
      ItemIndicator: el('span', { 'aria-hidden': true }),
      Positioner: el('div'),
      Separator: el('div', { role: 'separator' }),
      ItemGroup: el('div'),
      ItemGroupLabel: el('div'),
      ItemCommand: el('span'),
      ClearTrigger: el('button', { type: 'button' }),
      Indicator: el('span', { 'aria-hidden': true }),
      IndicatorGroup: el('div'),
      Control: el('div'),
    },
    Tabs: {
      Root: el('div'),
      List: el('div', { role: 'tablist' }),
      Trigger: React.forwardRef(el('button', { type: 'button', role: 'tab' })),
      Content: el('div', { role: 'tabpanel' }),
    },
    Breadcrumb: {
      Root: el('nav', { 'aria-label': 'Breadcrumb' }),
      List: el('ol'),
      Item: el('li'),
      Separator: el('span', { 'aria-hidden': true }),
    },
    Collapsible: {
      Root: el('div'),
      Trigger: React.forwardRef(el('button', { type: 'button' })),
      Content: el('div'),
    },
    Pagination: {
      Root: el('nav', { 'aria-label': 'Pagination' }),
      PrevTrigger: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      NextTrigger: ({ children }: any) =>
        React.createElement(React.Fragment, {}, children),
      Items: ({ render }: any) =>
        React.createElement(
          React.Fragment,
          {},
          [1, 2, 3].map((value) =>
            React.createElement(
              React.Fragment,
              { key: `page-${value}` },
              render({ value }),
            ),
          ),
        ),
      PageText: el('span'),
    },
    Accordion: {
      Root: el('div'),
      Item: el('div'),
      ItemTrigger: React.forwardRef(el('button', { type: 'button' })),
      ItemIndicator: el('span', { 'aria-hidden': true }),
      ItemContent: el('div'),
    },
    Table: {
      Root: el('table'),
      Header: el('thead'),
      Body: el('tbody'),
      Row: el('tr'),
      ColumnHeader: el('th'),
      Cell: el('td'),
    },
    For: ({ each, children }: any) =>
      React.createElement(
        React.Fragment,
        {},
        (each || []).map((item: any, index: number) => children(item, index)),
      ),
    createListCollection: ({ items }: any) => ({ items }),
    /**
     * Stateful mock of Chakra's toaster store: `create` stores the toast,
     * `dismiss` removes it, and `subscribe` notifies listeners with a
     * snapshot. Only the Toast component consumes this API.
     */
    createToaster: () => {
      const toasts: any[] = []
      const listeners = new Set<(current: any[]) => void>()
      let nextAutoId = 1
      const notify = () => {
        const snapshot = [...toasts]
        listeners.forEach((listener) => listener(snapshot))
      }
      return {
        create: (toast: any) => {
          const created = {
            ...toast,
            id: toast?.id ?? `toast-${(nextAutoId += 1)}`,
          }
          toasts.push(created)
          notify()
          return created.id
        },
        dismiss: (id?: string) => {
          if (id === undefined) {
            toasts.length = 0
          } else {
            const index = toasts.findIndex((item) => item.id === id)
            if (index !== -1) toasts.splice(index, 1)
          }
          notify()
        },
        subscribe: (listener: (current: any[]) => void) => {
          listeners.add(listener)
          listener([...toasts])
          return () => {
            listeners.delete(listener)
          }
        },
      }
    },
    // Subscribes to the stateful toaster store, renders a marker div so tests
    // can count how many toaster instances are mounted (e.g. Toast dedup
    // tests), and renders the render-prop children for every toast so toast
    // content is testable.
    Toaster: ({ toaster, children }: any) => {
      const [toasts, setToasts] = React.useState<any[]>([])
      React.useEffect(() => {
        if (!toaster?.subscribe) return undefined
        return toaster.subscribe((current: any[]) => setToasts(current))
      }, [toaster])
      return React.createElement(
        'div',
        {
          'data-testid': 'chakra-toaster',
          'data-toaster': toaster?.attrs?.placement ?? 'unknown',
        },
        toasts.map((toast, index) =>
          React.createElement(
            React.Fragment,
            { key: toast?.id ?? index },
            typeof children === 'function' ? children(toast) : children,
          ),
        ),
      )
    },
    Toast: {
      Root: el('div', { role: 'status', 'aria-live': 'polite' }),
      Title: el('span'),
      Description: el('p'),
      CloseTrigger: el('button', { type: 'button' }),
      ActionTrigger: el('button', { type: 'button' }),
    },
    chakra: {
      div: React.forwardRef(el('div')),
      button: React.forwardRef(el('button', { type: 'button' })),
    },
    useFilter: () => ({ contains: () => true }),
    useMediaQuery: () => [false],
    /**
     * Stateful useDisclosure: `open` tracks real state so components gating
     * content on it (e.g. Search's resultsVisible) behave like the real
     * Chakra hook, and onOpen/onClose actually flip the state.
     */
    useDisclosure: (defaults: any = {}) => {
      const [open, setOpen] = React.useState<boolean>(defaults.open ?? false)
      return {
        open,
        onOpen: React.useCallback(() => setOpen(true), []),
        onClose: React.useCallback(() => setOpen(false), []),
        onToggle: React.useCallback(() => setOpen((prev) => !prev), []),
      }
    },
    /**
     * Stateful mock of ark-ui's `useListCollection`: `filter` narrows the
     * items by label (like the real hook + `useFilter.contains`), `set`
     * replaces the list and clears the filter text, `upsert` prepends new
     * items.
     */
    useListCollection: ({ initialItems }: any) => {
      const [items, setItems] = React.useState(initialItems ?? [])
      const [filterText, setFilterText] = React.useState('')
      const visibleItems = filterText
        ? items.filter((item: any) =>
            item.label.toLowerCase().includes(filterText.toLowerCase()),
          )
        : items
      return {
        collection: { items: visibleItems },
        filter: (inputValue: string) => setFilterText(inputValue || ''),
        set: (newItems: any) => {
          setItems(newItems ?? [])
          setFilterText('')
        },
        upsert: (value: any, item: any) =>
          setItems((prev: any) =>
            prev.some((existing: any) => existing.value === value)
              ? prev
              : [item, ...prev],
          ),
      }
    },
  }
}
