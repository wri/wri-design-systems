import React from 'react'

import { Link as RouterLink } from 'react-router-dom'
import { Breadcrumb, Tag } from '../../components'
import useResponsiveFlags from '../shared/useResponsiveFlags'
import Slots from './Slots'

const breadcrumbLinks = [
  { label: 'Page level 1', link: '#' },
  { label: 'Page level 2', link: '#' },
  { label: '...', link: '#' },
]

const PageHeaderWithImage = () => {
  const { isMobile } = useResponsiveFlags()

  return (
    <div className='min-h-62.5 bg-neutral-200 py-4 px-4 bg-[linear-gradient(90deg,var(--chakra-colors-neutral-300)_50%,transparent_50%),linear-gradient(var(--chakra-colors-neutral-300)_50%,transparent_50%)] bg-size-[32px_32px] bg-position-[0_0,0_16px,16px_-16px,-16px_0]'>
      <div className='flex items-start gap-4 bg-neutral-100 p-4 max-w-240'>
        <div
          className='h-38 w-38 rounded-md border border-solid border-neutral-400 bg-[linear-gradient(45deg,var(--chakra-colors-neutral-300)_25%,transparent_25%),linear-gradient(-45deg,var(--chakra-colors-neutral-300)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,var(--chakra-colors-neutral-300)_75%),linear-gradient(-45deg,transparent_75%,var(--chakra-colors-neutral-300)_75%)] bg-size-[16px_16px] bg-position-[0_0,0_8px,8px_-8px,-8px_0]'
          aria-hidden='true'
        />

        <div className='flex max-w-190 flex-1 flex-col gap-1'>
          <Breadcrumb
            links={breadcrumbLinks}
            linkRouter={RouterLink}
            separator='>'
            size={isMobile ? 'small' : 'default'}
          />

          <div className='flex items-center gap-3'>
            <h1 className='m-0 text-3xl leading-9 text-neutral-900'>Title</h1>
            <Tag label='Label' variant='info-white' />
          </div>

          <p className='m-0 max-w-185 text-base leading-4 text-neutral-700'>
            This is placeholder body copy for the page header interface. It
            describes the page purpose in one or two short sentences and leaves
            room for a longer summary when needed.
          </p>

          <Slots />
        </div>
      </div>
    </div>
  )
}

export default PageHeaderWithImage
