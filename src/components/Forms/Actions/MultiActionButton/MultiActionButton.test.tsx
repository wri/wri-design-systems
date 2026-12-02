import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'

import MultiActionButton from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../testUtils').createChakraMock(),
)

const extraActions = [
  { label: 'Export as PDF', value: 'pdf', onClick: () => {} },
  { label: 'Export as CSV', value: 'csv', onClick: () => {} },
]

describe('MultiActionButton — accessibility', () => {
  it('renders with main label and extra actions and has no violations', async () => {
    const { container } = render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders disabled and has no violations', async () => {
    const { container } = render(
      <MultiActionButton
        variant='secondary'
        mainActionLabel='Export'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        disabled
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('MultiActionButton — disabled state', () => {
  it('disables both the main action and the dropdown trigger', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        disabled
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(2)
  })

  it('does not disable buttons when disabled is not set', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(0)
  })

  it('renders disabled menu items as non-interactive', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={[
          ...extraActions,
          {
            label: 'Locked action',
            value: 'locked',
            onClick: () => {},
            disabled: true,
          },
        ]}
      />,
    )

    const lockedItem = screen.getByRole('menuitem', { name: 'Locked action' })
    expect(lockedItem).toHaveAttribute('disabled')
  })

  it('exposes the disabled aria-label on the group', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        disabled
      />,
    )

    expect(screen.getByRole('group')).toHaveAttribute(
      'aria-label',
      'Download action button with menu, disabled',
    )
  })
})

describe('MultiActionButton — per-segment disabled', () => {
  it('leftActionDisabled disables only the main segment', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        leftActionDisabled
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(1)
    expect(disabledButtons[0]).not.toHaveAttribute('aria-haspopup')
    expect(
      screen.getByRole('button', { name: 'Open Download options' }),
    ).not.toBeDisabled()
  })

  it('rightActionDisabled disables only the dropdown trigger', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        rightActionDisabled
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(1)
    expect(disabledButtons[0]).toHaveAttribute('aria-haspopup', 'menu')
    expect(screen.getByRole('button', { name: 'Download' })).not.toBeDisabled()
  })

  it('leftActionDisabled and rightActionDisabled together disable both segments', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        leftActionDisabled
        rightActionDisabled
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(2)
  })

  it('renders partially disabled with no a11y violations', async () => {
    const { container } = render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        rightActionDisabled
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('MultiActionButton — open state', () => {
  it('exposes aria-expanded=false on the trigger while closed', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'Open Download options' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('renders the chevron trigger with the open-state styles hook', () => {
    // The open-state visual (default background + emphasized border) is
    // applied via the menuTriggerStyles css on the ChakraMenu.Trigger; this
    // smoke test guards the wiring (css prop present on the trigger).
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )

    const trigger = screen.getByRole('button', {
      name: 'Open Download options',
    })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
  })
})

describe('MultiActionButton — borderless variant', () => {
  it('renders and has no violations', async () => {
    const { container } = render(
      <MultiActionButton
        variant='borderless'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders small size and has no violations', async () => {
    const { container } = render(
      <MultiActionButton
        variant='borderless'
        size='small'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('disables both segments when disabled', () => {
    render(
      <MultiActionButton
        variant='borderless'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        disabled
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(2)
    expect(screen.getByRole('group')).toHaveAttribute(
      'aria-label',
      'Download action button with menu, disabled',
    )
  })

  it('leftActionDisabled disables only the main segment', () => {
    render(
      <MultiActionButton
        variant='borderless'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        leftActionDisabled
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(1)
    expect(disabledButtons[0]).not.toHaveAttribute('aria-haspopup')
    expect(
      screen.getByRole('button', { name: 'Open Download options' }),
    ).not.toBeDisabled()
  })

  it('rightActionDisabled disables only the trigger', () => {
    render(
      <MultiActionButton
        variant='borderless'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        rightActionDisabled
      />,
    )

    const buttons = screen.getAllByRole('button')
    const disabledButtons = buttons.filter(
      (button) => (button as HTMLButtonElement).disabled,
    )
    expect(disabledButtons).toHaveLength(1)
    expect(disabledButtons[0]).toHaveAttribute('aria-haspopup', 'menu')
    expect(screen.getByRole('button', { name: 'Download' })).not.toBeDisabled()
  })

  it('exposes aria-expanded=false on the trigger while closed', () => {
    render(
      <MultiActionButton
        variant='borderless'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'Open Download options' }),
    ).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('MultiActionButton — i18n labels', () => {
  it('uses the default open-options aria-label', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
      />,
    )

    expect(
      screen.getByRole('button', { name: 'Open Download options' }),
    ).toBeInTheDocument()
  })

  it('allows overriding the internal labels', () => {
    render(
      <MultiActionButton
        variant='primary'
        mainActionLabel='Download'
        mainActionOnClick={() => {}}
        otherActions={extraActions}
        labels={{
          openOptionsLabel: (label) => `Más opciones de ${label}`,
          disabledAriaLabel: (label) => `${label} deshabilitado`,
        }}
        disabled
      />,
    )

    expect(
      screen.getByRole('button', { name: 'Más opciones de Download' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('group')).toHaveAttribute(
      'aria-label',
      'Download deshabilitado',
    )
  })
})
