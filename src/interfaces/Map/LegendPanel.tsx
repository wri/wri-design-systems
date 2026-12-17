/* eslint-disable @typescript-eslint/no-explicit-any */

import { Children, cloneElement, ReactElement, useState } from 'react'
import {
  Panel,
  TabBar,
  AnalysisWidget,
  List,
  Tag,
  CloseButton,
  getThemedColor,
} from '../../components'
import {
  LegendItemDemo,
  LegendItemDemo2,
  LegendItemDemo3,
} from './LegendItem/LegendItemDemo'
import {
  NumberIcon,
  DownloadIcon,
  SettingsIcon,
  ShareIcon,
} from '../../components/icons'

const defaultLegendTabValue = 'legend-tab'

const listItems = [
  {
    id: 'nav-1',
    label: 'Nyando, Kisumu',
    caption: '[34.826, -0.151]',
    variant: 'navigation' as const,
    onItemClick: () => {},
    icon: <NumberIcon value='1' />,
  },
  {
    id: 'nav-2',
    label: 'Kisumu East, Kisumu',
    caption: '[34.826, -0.125]',
    variant: 'navigation' as const,
    onItemClick: () => {},
    icon: <NumberIcon value='2' />,
  },
  {
    id: 'nav-3',
    label: 'Nyando, Kisumu',
    caption: '[34.889, -0.142]',
    variant: 'navigation' as const,
    onItemClick: () => {},
    icon: <NumberIcon value='3' />,
  },
  {
    id: 'nav-4',
    label: 'Kisumu East, Kisumu',
    caption: '[34.835, -0.098]',
    variant: 'navigation' as const,
    onItemClick: () => {},
    icon: <NumberIcon value='4' />,
  },
  {
    id: 'nav-5',
    label: 'Nyando, Kisumu',
    caption: '[34.844, -0.098]',
    variant: 'navigation' as const,
    onItemClick: () => {},
    icon: <NumberIcon value='5' />,
  },
  {
    id: 'nav-6',
    label: 'Nyando, Kisumu',
    caption: '[34.826, -0.16]',
    variant: 'navigation' as const,
    onItemClick: () => {},
    icon: <NumberIcon value='6' />,
  },
]
const AnalysisTab = () => {
  const [selectedTabValue, setSelectedTabValue] = useState('prioritization-tab')

  const handleOnTabClick = (tabValue: string) => {
    setSelectedTabValue(tabValue)
  }

  return (
    <div>
      <div className='p-5'>
        <div className='flex justify-between'>
          <p className='font-bold'>Analysis results</p>
          <div className='flex items-center gap-2.5'>
            <p className='font-normal text-neutral-700'>Close</p>
            <CloseButton />
          </div>
        </div>
        <p className='font-normal text-neutral-700'>
          Click on an area on the map to learn more about that particular area.
        </p>
      </div>
      <TabBar
        defaultValue='prioritization-tab'
        tabs={[
          { label: 'Prioritization', value: 'prioritization-tab' },
          {
            label: 'Data',
            value: 'data-tab',
          },
        ]}
        onTabClick={handleOnTabClick}
      />
      {selectedTabValue === 'data-tab' ? (
        <div className='flex flex-col gap-2.5 h-50'>data</div>
      ) : null}
      {selectedTabValue === 'prioritization-tab' ? (
        <div className='flex flex-col m-5 gap-2.5 overflow-y-auto max-h-137.5 min-h-62.5'>
          <AnalysisWidget
            header={
              <div>
                <p className='font-bold'>High priority areas</p>
                <p className='font-normal text-neutral-700'>
                  Showing areas (1km2) with the highest prioritization scores
                  based on your analysis criteria.
                </p>
              </div>
            }
            actions={[
              {
                label: 'About',
                onClick: () => {},
              },
            ]}
            footer={
              <div className='flex p-2 mb-12.5'>
                <Tag
                  label='Filter'
                  variant='info-grey'
                  style={{ marginRight: '0.5rem' }}
                  icon={<SettingsIcon />}
                />
                <Tag
                  label='Download'
                  variant='info-grey'
                  style={{ marginRight: '0.5rem' }}
                  icon={<DownloadIcon />}
                />
                <Tag
                  label='Share'
                  variant='info-grey'
                  style={{ marginRight: '0.5rem' }}
                  icon={<ShareIcon />}
                />
              </div>
            }
          >
            <List items={listItems} />
          </AnalysisWidget>
        </div>
      ) : null}
    </div>
  )
}

const LegendPanel = () => {
  const [selectedTabValue, setSelectedTabValue] = useState(
    defaultLegendTabValue,
  )
  const [legentItems, setLegentItems] = useState([
    <LegendItemDemo key='legend-1' />,
    <LegendItemDemo2 key='legend-2' />,
    <LegendItemDemo3 key='legend-3' />,
  ])

  const handleOnTabClick = (tabValue: string) => {
    setSelectedTabValue(tabValue)
  }

  const reorder = (list: any[], startIndex: number, endIndex: number) => {
    const result = Array.from(list)
    const [removed] = result.splice(startIndex, 1)
    result.splice(endIndex, 0, removed)

    return result
  }

  return (
    <Panel
      content={
        <div>
          <TabBar
            tabs={[
              { label: 'Legend', value: 'legend-tab' },
              {
                label: 'Analysis',
                value: 'analysis-tab',
              },
            ]}
            onTabClick={handleOnTabClick}
          />
          {selectedTabValue === 'legend-tab' ? (
            <div className='flex flex-col gap-2.5'>
              {Children.map(legentItems, (child, idx) =>
                cloneElement(
                  child as ReactElement,
                  {
                    onUpClick: () => {
                      const items = reorder(legentItems, idx, idx - 1)
                      setLegentItems(items)
                    },
                    onDownClick: () => {
                      const items = reorder(legentItems, idx, idx + 1)
                      setLegentItems(items)
                    },
                  } as any,
                ),
              )}
            </div>
          ) : null}
          {selectedTabValue === 'analysis-tab' ? (
            <div className='flex flex-col gap-2.5'>
              <AnalysisTab />
            </div>
          ) : null}
        </div>
      }
      variant='floating'
      width='380px'
    />
  )
}

export default LegendPanel
