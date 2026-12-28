import { parseDate, toCalendarDate } from '@internationalized/date'
import { format, isValid, parse, parseISO } from 'date-fns'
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
      <DatePicker label='Select date range' variant='range' />
      <DatePicker
        label='Label'
        min={parseDate('2026-12-10')}
        max={parseDate('2026-12-20')}
      />
      <DatePicker
        label='Appointment date'
        locale='en-GB'
        placeholder='DD/MM/YY'
        defaultValue={[parseDate('2026-04-03')]}
        format={(date) =>
          format(parseISO(toCalendarDate(date).toString()), 'dd/MM/yy')
        }
        parse={(text) => {
          const date = parse(text, 'dd/MM/yy', new Date(2026, 0, 1))
          if (!isValid(date) || format(date, 'dd/MM/yy') !== text)
            return undefined
          return parseDate(format(date, 'yyyy-MM-dd'))
        }}
      />
      <DatePicker
        label='Travel dates'
        variant='range'
        rangeLabels={{ start: 'Depart', end: 'Return' }}
        placeholder={{ start: 'Departure date', end: 'Return date' }}
        caption='Enter dates as YYYY/MM/DD'
        format={(date) =>
          format(parseISO(toCalendarDate(date).toString()), 'yyyy/MM/dd')
        }
        parse={(text) => {
          const date = parse(text, 'yyyy/MM/dd', new Date(2026, 0, 1))
          if (!isValid(date) || format(date, 'yyyy/MM/dd') !== text)
            return undefined
          return parseDate(format(date, 'yyyy-MM-dd'))
        }}
      />
    </div>
  </DemoWrapper>
)

export default DatePickerDemo
