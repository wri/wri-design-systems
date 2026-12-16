import React, { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Avatar, Menu, Navbar as WriNavbar } from '../../components'
import { WriLogoIcon } from '../../components/icons'

const languages = [
  {
    label: 'English',
    value: 'en',
  },
  {
    label: 'Spanish',
    value: 'es',
  },
]

const AppNavbar = () => {
  const [language, setLanguage] = useState('')

  return (
    <WriNavbar
      logo={
        <a href='/'>
          <WriLogoIcon height='32px' width='92px' />
        </a>
      }
      linkRouter={RouterLink}
      pathname='#'
      navigationSection={[
        {
          label: 'About',
          link: '#',
        },
        {
          label: 'Tools',
          items: [
            {
              label: 'Tool 1',
              link: '#',
            },
            {
              label: 'Tool 2',
              link: '#',
            },
          ],
        },
        {
          label: 'Data',
          items: [
            {
              label: 'Data 1',
              link: '#',
            },
            {
              label: 'Data 2',
              link: '#',
            },
          ],
        },
        {
          label: 'Use Cases',
          link: '#',
          items: [
            {
              label: 'Use Case 1',
              link: '#',
            },
            {
              label: 'Use Case 2',
              link: '#',
            },
          ],
        },
        {
          label: 'News',
          items: [
            {
              label: 'News 1',
              link: '#',
            },
          ],
        },
        {
          label: 'Help',
          link: '#',
        },
      ]}
      utilitySection={[
        <div key='avatar' className='flex items-center gap-2'>
          <Avatar
            name='John Doe'
            src='https://i.pravatar.cc/150?u=john-doe'
            notificationCount={3}
          />
          <p>My Account</p>
        </div>,
        <Menu
          key='language-menu'
          label={
            languages?.find((l) => l.value === language)?.label || 'Language'
          }
          selectionMode='radio'
          items={languages}
          onSelect={setLanguage}
        />,
        <p key='wri-apps'>WRI Apps</p>,
      ]}
      actionsSection={[
        {
          children: 'Create account',
          ariaLabel: 'Create account',
          onClick: () => {},
        },
        { children: 'Sign in', ariaLabel: 'Sign in', onClick: () => {} },
      ]}
      maxWidth={1440}
      fixed
    />
  )
}

export default AppNavbar
