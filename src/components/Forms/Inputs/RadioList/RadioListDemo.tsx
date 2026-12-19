import { useState } from 'react'
import { RadioList } from '../../..'
import DemoWrapper from '../../../UI/DemoWrapper'

const RadioListDemo = () => {
  const [value, selectValue] = useState('radio-2')
  const [errorValue, selectErrorValue] = useState('radio-2')

  return (
    <DemoWrapper title='Radio List'>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          width: '22.875rem',
        }}
      >
        <RadioList
          label='Label'
          caption='Caption'
          name='radio-list-1'
          value={value}
          radios={[
            {
              children: 'Radio 1',
              value: 'radio-1',
            },
            {
              children: 'Radio 2',
              value: 'radio-2',
            },
            {
              children: 'Radio 3',
              value: 'radio-3',
            },
          ]}
          onCheckedChange={(_, selectedValue) => {
            selectValue(selectedValue)
          }}
          required
        />
        <RadioList
          label='Label'
          caption='Caption'
          name='radio-list-optional'
          showOptionalLabel
          radios={[
            {
              children: 'Radio 1',
              value: 'radio-1',
            },
            {
              children: 'Radio 2',
              value: 'radio-2',
            },
            {
              children: 'Radio 3',
              value: 'radio-3',
            },
          ]}
        />
        <RadioList
          label='Label'
          caption='Caption'
          name='radio-list-2'
          value={errorValue}
          errorMessage='Error Message'
          radios={[
            {
              children: 'Radio 1',
              value: 'radio-1',
            },
            {
              children: 'Radio 2',
              value: 'radio-2',
            },
            {
              children: 'Radio 3',
              value: 'radio-3',
            },
          ]}
          onCheckedChange={(_, selectedValue) => {
            selectErrorValue(selectedValue)
          }}
          required
        />
        <RadioList
          label='Label'
          caption='Caption'
          name='radio-list-3'
          radios={[
            {
              children: 'Radio 1',
              value: 'radio-1',
            },
            {
              children: 'Radio 2',
              value: 'radio-2',
            },
            {
              children: 'Radio 3',
              value: 'radio-3',
            },
          ]}
          horizontal
          required
        />
        <RadioList
          label='Label'
          caption='Caption'
          name='radio-list-4'
          radios={[
            {
              children: 'Radio 1',
              value: 'radio-1',
            },
            {
              children: 'Radio 2',
              value: 'radio-2',
            },
            {
              children: 'Radio 3',
              value: 'radio-3',
            },
          ]}
          variant='card'
          required
        />
        <RadioList
          label='Label'
          caption='Caption'
          name='radio-list-3'
          radios={[
            {
              children: 'Radio 1',
              value: 'radio-1',
            },
            {
              children: 'Radio 2',
              value: 'radio-2',
            },
            {
              children: 'Radio 3',
              value: 'radio-3',
            },
          ]}
          variant='card'
          errorMessage='Error Message'
          required
        />
      </div>
    </DemoWrapper>
  )
}

export default RadioListDemo
