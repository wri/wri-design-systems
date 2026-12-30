import { createRef } from 'react'
import { render } from '@testing-library/react'
import { axe } from 'jest-axe'

import Avatar from '.'
import { avatarContainerStyles, avatarFallbackStyles } from './styled'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../testUtils').createChakraMock(),
)

describe('Avatar — accessibility', () => {
  it('renders with aria-label from name', () => {
    const { getByRole } = render(<Avatar name='John Doe' />)
    expect(getByRole('img', { name: 'John Doe' })).toBeInTheDocument()
  })

  it('renders with a custom ariaLabel', () => {
    const { getByRole } = render(
      <Avatar name='John Doe' ariaLabel='User avatar' />,
    )
    expect(getByRole('img', { name: 'User avatar' })).toBeInTheDocument()
  })

  it('renders as a non-interactive image', () => {
    const { getByRole, queryByRole } = render(<Avatar name='John Doe' />)
    const avatar = getByRole('img', { name: 'John Doe' })
    expect(avatar).not.toHaveAttribute('tabindex')
    expect(queryByRole('button')).not.toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Avatar name='Test User' />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no accessibility violations with an image', async () => {
    const { container } = render(
      <Avatar name='Test User' src='https://example.com/image.jpg' />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('has no accessibility violations with notification', async () => {
    const { container } = render(
      <Avatar name='Test User' notificationCount={2} />,
    )
    expect(await axe(container)).toHaveNoViolations()
  })

  it('supports custom unread message labels', () => {
    const { getByLabelText } = render(
      <Avatar
        name='Jane'
        notificationCount={3}
        labels={{
          unreadMessagesLabel: (count) => `${count} new alerts`,
        }}
      />,
    )
    expect(getByLabelText('3 new alerts')).toBeInTheDocument()
  })

  it('forwards its ref to the root element', () => {
    const ref = createRef<HTMLDivElement>()
    const { getByRole } = render(<Avatar ref={ref} name='John Doe' />)
    expect(ref.current).toBe(getByRole('img', { name: 'John Doe' }))
  })
})

describe('Avatar — content', () => {
  it('renders an image when src is provided', () => {
    const { getByAltText } = render(
      <Avatar name='John Doe' src='https://example.com/image.jpg' />,
    )
    const image = getByAltText('John Doe')
    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('src', 'https://example.com/image.jpg')
  })

  it('uses ariaLabel as the image alt text', () => {
    const { getByAltText } = render(
      <Avatar
        name='John Doe'
        ariaLabel='Profile photo'
        src='https://example.com/image.jpg'
      />,
    )
    expect(getByAltText('Profile photo')).toHaveAttribute(
      'src',
      'https://example.com/image.jpg',
    )
  })

  it('falls back to generic image alt text when no name or ariaLabel is provided', () => {
    const { getByAltText } = render(
      <Avatar name='' src='https://example.com/image.jpg' />,
    )
    expect(getByAltText('Avatar image')).toBeInTheDocument()
  })

  it('renders the initials fallback when no image is provided', () => {
    const { container, queryByAltText } = render(<Avatar name='John Doe' />)
    expect(queryByAltText('John Doe')).not.toBeInTheDocument()
    expect(container.querySelector('span')).toBeInTheDocument()
  })

  it('renders the initials fallback when src is empty', () => {
    const { container, queryByAltText } = render(
      <Avatar name='John Doe' src='' />,
    )
    expect(queryByAltText('John Doe')).not.toBeInTheDocument()
    expect(container.querySelector('span')).toBeInTheDocument()
  })

  it('lets the image fill the avatar without background or padding', () => {
    const { container } = render(
      <Avatar name='John Doe' src='https://example.com/image.jpg' />,
    )
    const avatar = container.firstChild
    expect(avatar).toHaveStyle({
      backgroundColor: 'transparent',
      paddingInline: '0',
    })
  })

  it('renders the user icon fallback when there is no image or name', () => {
    const { container, getByRole } = render(
      <Avatar name='' ariaLabel='User avatar' />,
    )
    expect(getByRole('img', { name: 'User avatar' })).toBeInTheDocument()
    const icon = container.querySelector('svg')
    expect(icon).toBeInTheDocument()
    expect(icon?.parentElement).toHaveStyle({
      color: '#5F4205',
      padding: '15%',
    })
  })
})

describe('Avatar — sizes and styles', () => {
  it('applies the default size design tokens', () => {
    const { getByRole, container } = render(<Avatar name='John Doe' />)
    const avatar = getByRole('img', { name: 'John Doe' })

    expect(avatar).toHaveStyle({
      width: '2.75rem',
      height: '2.75rem',
      borderRadius: '9999px',
      backgroundColor: '#FADFA7',
      color: '#5F4205',
      paddingInline: '0.5rem',
      border: '0.125rem solid #FFFFFF',
    })
    expect(container.querySelector('span')).toHaveStyle({
      fontSize: '1rem',
      lineHeight: '1.5rem',
      fontWeight: '700',
    })
  })

  it('applies the small size design tokens', () => {
    const { getByRole, container } = render(
      <Avatar name='John Doe' size='small' />,
    )
    const avatar = getByRole('img', { name: 'John Doe' })

    expect(avatar).toHaveStyle({
      width: '2rem',
      height: '2rem',
      backgroundColor: '#FADFA7',
      color: '#5F4205',
      paddingInline: '0.25rem',
      border: '0.125rem solid #FFFFFF',
    })
    expect(container.querySelector('span')).toHaveStyle({
      fontSize: '0.875rem',
      lineHeight: '1.25rem',
      fontWeight: '700',
    })
  })

  it('applies a custom background color', () => {
    const { getByRole } = render(
      <Avatar name='John Doe' customBackgroundColor='#D6EAF8' />,
    )
    expect(getByRole('img', { name: 'John Doe' })).toHaveStyle({
      backgroundColor: '#D6EAF8',
    })
  })

  it('applies a custom background color when an image is provided', () => {
    const { container } = render(
      <Avatar
        name='John Doe'
        src='https://example.com/image.jpg'
        customBackgroundColor='#D6EAF8'
      />,
    )
    expect(container.firstChild).toHaveStyle({
      backgroundColor: '#D6EAF8',
    })
  })

  it('falls back to default size tokens when no size is provided', () => {
    expect(
      avatarContainerStyles(undefined, undefined, '', false).styles,
    ).toMatch(/height:\s*2\.75rem/)
    expect(avatarFallbackStyles(undefined).styles).toMatch(/font-size:\s*1rem/)
  })
})

describe('Avatar — deprecated behavior', () => {
  it('supports customSize as a size override', () => {
    const { getByRole } = render(
      <Avatar name='Jane' size='small' customSize='4rem' />,
    )
    expect(getByRole('img', { name: 'Jane' })).toHaveStyle({
      width: '4rem',
      height: '4rem',
    })
  })

  it('supports numeric customSize values', () => {
    const { getByRole } = render(<Avatar name='Jane' customSize={16} />)
    expect(getByRole('img', { name: 'Jane' })).toHaveStyle({
      width: '4rem',
      height: '4rem',
    })
  })

  it('ignores an empty customSize and uses the size preset', () => {
    const { getByRole } = render(
      <Avatar name='Jane' size='small' customSize='' />,
    )
    expect(getByRole('img', { name: 'Jane' })).toHaveStyle({
      width: '2rem',
      height: '2rem',
    })
  })

  it.each([0, -1])(
    'does not render a notification badge for non-positive count %i',
    (notificationCount) => {
      const { queryByRole } = render(
        <Avatar name='Jane' notificationCount={notificationCount} />,
      )
      expect(queryByRole('status')).not.toBeInTheDocument()
    },
  )

  it('renders notification count via Badge', () => {
    const { getByText, getByLabelText } = render(
      <Avatar name='Jane' notificationCount={3} />,
    )
    expect(getByText('3')).toHaveStyle({ fontSize: '0.75rem' })
    expect(getByLabelText('3 unread messages')).toBeInTheDocument()
  })

  it('accepts an independent badgeSize', () => {
    const { getByText } = render(
      <Avatar
        name='Jane'
        size='default'
        notificationCount={3}
        badgeSize='small'
      />,
    )
    expect(getByText('3')).toHaveStyle({ fontSize: '0.5rem' })
  })

  it('displays 99+ when notificationCount exceeds 99', () => {
    const { getByText } = render(<Avatar name='Jane' notificationCount={100} />)
    expect(getByText('99+')).toBeInTheDocument()
  })
})
