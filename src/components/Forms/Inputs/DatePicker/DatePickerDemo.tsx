import { parseDate } from '@internationalized/date'
import DatePicker from '.'
import DemoWrapper from '../../../UI/DemoWrapper'

const DatePickerDemo = () => (
  <DemoWrapper title='Date Picker'>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        flexWrap: 'wrap',
        width: '18.75rem',
      }}
    >
      <DatePicker label='Label' />
      <DatePicker label='Label' size='small' />
      <DatePicker label='Label' variant='range' />
      <DatePicker
        label='Label'
        min={parseDate('2026-12-10')}
        max={parseDate('2026-12-20')}
      />
    </div>
  </DemoWrapper>
)

export default DatePickerDemo
