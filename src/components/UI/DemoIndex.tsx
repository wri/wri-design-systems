/* eslint-disable react/no-unknown-property */
/** @jsxImportSource @emotion/react */

import { css } from '@emotion/react'
import { useState } from 'react'
import { InputGroup } from '@chakra-ui/react'
import Search from '../Navigation/Search'
import { ListItemProps } from '../DataDisplay/List/types'
import { getThemedColor } from '../../lib/theme'
import TextInput from '../Forms/Inputs/TextInput'
import CloseButton from '../Forms/Actions/CloseButton'
import IconButton from '../Forms/Actions/IconButton'

const demoIndexContainerStyles = css`
  padding: 20px;
  margin-bottom: 100px;
`

const demoIndexTitleStyles = css`
  font-size: 20px;
  line-height: 28px;
  font-weight: 700;
  color: ${getThemedColor('neutral', 800)};
  margin-bottom: 20px;
`

const demoIndexButtonStyles = (isSelected: boolean) => css`
  cursor: pointer;
  border-radius: 4px;
  padding: 3px 6px;
  font-size: 14px;

  ${isSelected
    ? `
    font-weight: 700;
    color: ${getThemedColor('primary', 600)};
  `
    : `
    font-weight: 400;
    color: ${getThemedColor('neutral', 700)};
  `}

  &:hover {
    text-decoration: underline;
    color: ${getThemedColor('primary', 600)};
  }

  &:focus-visible {
    outline: 2px solid ${getThemedColor('primary', 700)};
    box-shadow: 0px 2px 4px -2px #0000001a;
    box-shadow: 0px 4px 6px -1px #0000001a;
    box-shadow:
      0 0 0 2px ${getThemedColor('neutral', 100)},
      rgba(0, 0, 0, 0.05) 0px 2px 2px 4px;
  }
`

const components = [
  'Avatar',
  'Button',
  'Close Button',
  'Icon Button',
  'Toolbar',
  'Multi Action Button',
  'Tooltip',
  'Checkbox',
  'Checkbox Option Card',
  'Option Card',
  'Radio',
  'Slider',
  'Gradient Slider',
  'Switch',
  'Checkbox List',
  'Input With Units',
  'Password',
  'Radio List',
  'Select',
  'Slider Input',
  'Textarea',
  'Text Input',
  'Upload Input',
  'Tag',
  'Form Container',
  'Base Map',
  'Map Marker',
  'Map Marker Presets',
  'Map Pop Up',
  'Layer Group',
  'Layer Item',
  'Layer Panel',
  'Layer Parameters',
  'Legend Item',
  'Legend Panel',
  'Qualitative Attribute',
  'Opacity Control',
  'Scale Bar',
  'Item Count',
  'Blockquote',
  'Pagination',
  'Table',
  'List',
  'Extendable Card',
  'Analysis Widget',
  'Data Visualization Card',
  'Panel',
  'Sheet',
  'Breadcrumb',
  'Mobile Tab Bar',
  'Tab Bar',
  'Menu',
  'Modal',
  'Dialog',
  'Popover',
  'Badge',
  'Inline Message',
  'Alert Banner',
  'Progress Bar',
  'Step Progress Indicator',
  'Toast',
  'Search',
  'Mobile Search',
  'Combobox',
  'Date Picker',
  'Rich Text Editor',
  'Guided Tour',
]

const DemoIndex = () => {
  const [selectedComponentId, setSelectedComponentId] = useState('')
  const [filterText, setFilterText] = useState('')

  const componentOptions = components.map((component) => ({
    id: component.toLowerCase().replaceAll(' ', '-'),
    label: component,
  }))

  const filteredComponentes = componentOptions.filter(({ id }) =>
    id.toLowerCase().includes(filterText.toLowerCase()),
  )

  const handleSelect = (option: ListItemProps) => {
    const { id } = option
    if (!id) {
      return
    }
    setSelectedComponentId(id)

    const element = document.getElementById(id)
    if (element) {
      const yOffset = -60
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <div css={demoIndexContainerStyles}>
      <h2 css={demoIndexTitleStyles}>Components Index</h2>

      <Search
        options={componentOptions}
        placeholder='Search a component'
        displayResults='none'
        onSelect={(option) => handleSelect(option as ListItemProps)}
        onChange={setFilterText}
      />

      <div style={{ marginTop: 12 }}>
        {filteredComponentes.map((component) => (
          <div key={component.id}>
            <button
              type='button'
              css={demoIndexButtonStyles(selectedComponentId === component.id)}
              onClick={() => handleSelect(component)}
            >
              {component.label}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DemoIndex
