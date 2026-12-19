// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import BaseMapSettings from './BaseMapSettings'
import LayerPanel from './LayerPanel'
import LegendPanel from './LegendPanel'
import MapControls from './MapControls'
import TabsControls from './TabsControls'
import useResponsiveFlags from '../shared/useResponsiveFlags'
import { Search } from '../../components'
import { MapIcon } from '../../components/icons'

const sampleOptions = [
  {
    id: '1',
    label: 'Location Name 1',
    caption: 'City and address',
    icon: <MapIcon />,
  },
  {
    id: '2',
    label: 'Location Name 2',
    caption: 'City and address',
    icon: <MapIcon />,
  },
  {
    id: '3',
    label: 'Location Name 3',
    caption: 'City and address',
    icon: <MapIcon />,
  },
]

const MapInterface = () => {
  const { isWindowReady, isSmallTablet, isMobile } = useResponsiveFlags()

  if (!isWindowReady) {
    return null
  }

  return (
    <div className='h-full w-full relative flex'>
      <div className='h-full w-full bg-neutral-400' />

      {!isSmallTablet ? (
        <div className='h-full w-[320px] absolute top-0 left-0'>
          <LayerPanel />
        </div>
      ) : null}

      {!isSmallTablet ? (
        <div className='h-full p-5 absolute top-0 left-80 overflow-y-hidden'>
          <LegendPanel />
        </div>
      ) : null}

      {!isMobile ? (
        <div className='flex absolute top-0 right-0 p-4 items-start gap-3'>
          <div className='-mt-2'>
            <Search options={sampleOptions} />
          </div>

          <div>
            <MapControls />
          </div>
        </div>
      ) : null}

      {!isSmallTablet ? (
        <div className='absolute bottom-4 right-4'>
          <BaseMapSettings />
        </div>
      ) : null}

      {isSmallTablet ? (
        <div className='absolute bottom-0 right-0 sm:bottom-4 sm:right-4'>
          <TabsControls />
        </div>
      ) : null}
    </div>
  )
}

const meta = {
  title: 'Interfaces/Map',
  component: MapInterface,
  decorators: [
    (Story) => (
      <div style={{ width: '1440px', flexShrink: 0, margin: '0 auto' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Full-screen map interface with layer panel, legend panel, search and map controls overlay, base map settings, and a mobile tab controls variant. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
} satisfies Meta<typeof MapInterface>

export default meta
type Story = StoryObj<typeof meta>

export const MapInterfaceStory: Story = {
  render: () => (
    <div className='h-screen'>
      <MapInterface />
    </div>
  ),
}
