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

type PageHeaderWithImageFullWidthProps = {
  withIcon?: boolean
  noImage?: boolean
}

const PageHeaderWithImageFullWidth = ({
  withIcon,
  noImage,
}: PageHeaderWithImageFullWidthProps) => {
  const { isMobile } = useResponsiveFlags()

  return (
    <div className='min-h-62.5 bg-neutral-200'>
      <div className='flex items-start gap-4 bg-neutral-100 p-4'>
        {!noImage ? (
          <div
            className={`rounded-md border border-solid border-neutral-400 bg-[linear-gradient(45deg,var(--chakra-colors-neutral-300)_25%,transparent_25%),linear-gradient(-45deg,var(--chakra-colors-neutral-300)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,var(--chakra-colors-neutral-300)_75%),linear-gradient(-45deg,transparent_75%,var(--chakra-colors-neutral-300)_75%)] ${withIcon ? 'h-8 w-8 bg-size-[8px_8px] bg-position-[0_0,0_4px,4px_-4px,-4px_0]' : 'h-38 w-38 bg-size-[16px_16px] bg-position-[0_0,0_8px,8px_-8px,-8px_0]'}`}
            aria-hidden='true'
          />
        ) : null}

        <div className='flex w-full flex-1 flex-col gap-1'>
          <Breadcrumb
            links={breadcrumbLinks}
            linkRouter={RouterLink}
            separator='>'
            size={isMobile ? 'small' : 'default'}
          />

          <div className='flex items-center justify-between gap-3'>
            <div className='flex items-center gap-3'>
              <h1 className='m-0 text-3xl leading-9 text-neutral-900'>Title</h1>
              <Tag label='Label' variant='info-white' />
            </div>
            <Slots />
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

export default PageHeaderWithImageFullWidth
