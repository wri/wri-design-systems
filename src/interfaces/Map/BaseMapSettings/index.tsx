import { useEffect, useRef, useState } from 'react'
import { Button, getThemedColor } from '../../../components'
import { ChevronDownIcon, MapIcon } from '../../../components/icons'
import BaseMapContent from './BaseMapContent'

const BaseMapSettings = () => {
  const [selectedOption, setSelectedOption] = useState({
    id: 'arcgis-hybrid',
    label: 'Mapbox Light',
    caption: 'Subtle map that provides basic geographic context.',
    imageUrl:
      'https://carto.com/help/images/building-maps/basemaps/dark_labels.png',
    active: true,
  })
  const [isOpenBaseMap, setIsOpenBaseMap] = useState(false)
  const baseMapContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (baseMapContainerRef.current) {
      baseMapContainerRef.current.inert = !isOpenBaseMap
    }
  }, [isOpenBaseMap])

  return (
    <div className='h-125 flex flex-col justify-end'>
      <div
        ref={baseMapContainerRef}
        className={`overflow-hidden transition-[height] duration-300 ease-in-out ${isOpenBaseMap ? 'h-100' : 'h-0'}`}
        aria-hidden={!isOpenBaseMap}
      >
        <BaseMapContent
          defaultOption={selectedOption}
          onSelectedOption={setSelectedOption}
        />
      </div>

      <Button
        style={{ width: '260px' }}
        variant='secondary'
        leftIcon={<MapIcon />}
        aria-label={`Base map: ${selectedOption?.label}`}
        rightIcon={
          isOpenBaseMap ? <ChevronDownIcon rotate='180' /> : <ChevronDownIcon />
        }
        onClick={() => setIsOpenBaseMap(!isOpenBaseMap)}
      >
        <p className='w-50 font-bold truncate text-left text-neutral-800'>
          {`Base map: ${selectedOption?.label}`}
        </p>
      </Button>
    </div>
  )
}

export default BaseMapSettings
