import { formatForCharts, formatMoney } from '../shared/utils/numerics'
import Loader from './Loader'

const formatStatisticValue = (
  value: number | null,
  useFormatMoney?: boolean,
  unit?: string,
) => {
  if (value === null) return '--'
  if (useFormatMoney) return formatMoney(value)
  return formatForCharts(value, unit)
}

const StatisticCard = ({
  label,
  value,
  unit,
  caption,
  isLoading,
  useFormatMoney,
}: {
  label: string
  value: number | null
  unit?: string
  caption?: string
  isLoading?: boolean
  useFormatMoney?: boolean
}) => (
  <div className='w-full rounded-lg border border-neutral-300 bg-white p-4 shadow-md'>
    <p className='mb-4 font-bold text-neutral-900'>{label}</p>
    {isLoading ? (
      <Loader />
    ) : (
      <p className='text-primary-800 text-3xl font-bold'>
        {formatStatisticValue(value, useFormatMoney, unit)}
      </p>
    )}
    {caption && <p className='mt-3 text-xs text-neutral-700'>{caption}</p>}
  </div>
)

export default StatisticCard
