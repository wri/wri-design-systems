import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  LabelList,
  Cell,
  ReferenceLine,
  ReferenceArea,
  Legend,
} from 'recharts'
import { Chart, useChart, type UseChartProps } from '@chakra-ui/charts'
import { formatForCharts, formatMoney } from '../shared/utils/numerics'
import { getThemedColor } from '../../components'

const BarChart = ({
  data,
  series,
  useCurrencyFormat = false,
  usePercentageFormat = false,
  barCellKey,
  xlabel,
  ylabel,
  referenceValue,
  referenceLabel,
  showLegend,
}: {
  data: Record<string, string | number>[]
  series: UseChartProps<Record<string, string | number>>['series']
  useCurrencyFormat?: boolean
  usePercentageFormat?: boolean
  barCellKey?: string
  xlabel?: string
  ylabel?: string
  referenceValue?: number
  referenceLabel?: string
  showLegend?: boolean
}) => {
  const chart = useChart({
    data,
    series,
  })

  const formatReferenceValue = (value: number) => {
    if (useCurrencyFormat) return formatMoney(value)
    if (usePercentageFormat) return formatForCharts(value, '%')
    return String(value)
  }

  return (
    <ResponsiveContainer width='100%' height={350}>
      <Chart.Root maxH='sm' chart={chart}>
        <RechartsBarChart data={chart.data}>
          <CartesianGrid stroke={getThemedColor('neutral', 300)} vertical />
          <XAxis
            axisLine={false}
            tickLine={false}
            dataKey={chart.key('x')}
            label={{
              value: xlabel,
              position: 'insideBottom',
              offset: -5,
            }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            domain={[
              (dataMin: number) => {
                if (dataMin === 0) {
                  return 0
                }

                const magnitude =
                  10 ** Math.floor(Math.log10(Math.abs(dataMin)))
                let bump = Math.max(0, magnitude)
                if (barCellKey) {
                  bump = Math.abs(dataMin) * 1
                }

                return dataMin - bump
              },
              (dataMax: number) => {
                if (dataMax === 0) {
                  return 10
                }

                const magnitude = 10 ** Math.floor(Math.log10(dataMax))
                let bump = Math.max(10, magnitude)
                if (barCellKey && usePercentageFormat) {
                  bump = dataMax * 0.5
                } else if (barCellKey) {
                  bump = dataMax * 2
                }

                return dataMax + bump
              },
            ]}
            tickFormatter={
              usePercentageFormat
                ? (value: number) => formatForCharts(value, '%')
                : chart.formatNumber(
                    useCurrencyFormat
                      ? {
                          style: 'currency',
                          currency: 'USD',
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 2,
                          notation: 'compact',
                          unitDisplay: 'short',
                        }
                      : {
                          style: 'decimal',
                          minimumFractionDigits: 0,
                          maximumFractionDigits: 2,
                          notation: 'compact',
                          unitDisplay: 'short',
                        },
                  )
            }
            label={{
              value: ylabel,
              position: 'insideBottomLeft',
              angle: -90,
            }}
          />
          <Tooltip
            animationDuration={100}
            cursor={{ fill: getThemedColor('neutral', 200) }}
            content={
              <Chart.Tooltip
                formatter={
                  usePercentageFormat
                    ? (value: number) => formatForCharts(value, '%')
                    : chart.formatNumber(
                        useCurrencyFormat
                          ? {
                              style: 'currency',
                              currency: 'USD',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 2,
                              notation: 'compact',
                              unitDisplay: 'short',
                            }
                          : {
                              style: 'decimal',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 2,
                              notation: 'compact',
                              unitDisplay: 'short',
                            },
                      )
                }
              />
            }
          />
          {showLegend ? (
            <Legend
              content={
                <div className='flex items-center justify-center gap-1.5 md:gap-4 mt-2 flex-wrap'>
                  {series?.map((item) => (
                    <div
                      className='flex items-center gap-1.5 text-neutral-800'
                      key={item.name}
                    >
                      <div
                        className='h-4 w-4 rounded-full'
                        style={{
                          backgroundColor:
                            item.color ?? getThemedColor('secondary', 600),
                        }}
                      />
                      {item.label}
                    </div>
                  ))}
                </div>
              }
              wrapperStyle={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                marginTop: 10,
              }}
            />
          ) : null}
          {chart.series.map((item) => (
            <Bar
              key={item.name}
              isAnimationActive
              dataKey={chart.key(item.name)}
              fill={
                (chart.color(item.color) as string) ??
                getThemedColor('secondary', 600)
              }
              stackId={item.stackId}
              radius={barCellKey ? 4 : 0}
            >
              <LabelList
                dataKey={barCellKey ? chart.key(item.name) : ''}
                position='top'
                offset={10}
                formatter={(value) => {
                  if (useCurrencyFormat) return formatMoney(value as number)
                  if (usePercentageFormat)
                    return formatForCharts(value as number, '%')
                  return value
                }}
              />
              {referenceValue && referenceLabel && (
                <>
                  <ReferenceArea
                    y1={referenceValue * 1}
                    y2={referenceValue * 1}
                    fill='transparent'
                    label={{
                      value: `${referenceLabel}: ${formatReferenceValue(
                        referenceValue,
                      )}`,
                      position: 'insideTopLeft',
                      fill: getThemedColor('neutral', 900),
                    }}
                  />
                  <ReferenceLine
                    y={referenceValue}
                    stroke={getThemedColor('neutral', 900)}
                    strokeDasharray='3 3'
                  />
                </>
              )}
              {barCellKey &&
                chart.data.map((dataItem, index) => (
                  <Cell
                    // eslint-disable-next-line react/no-array-index-key -- recharts pairs <Cell> children with data points by position
                    key={index}
                    fill={
                      (dataItem[barCellKey ?? ''] as number) >= 0
                        ? getThemedColor('success', 500)
                        : getThemedColor('error', 500)
                    }
                  />
                ))}
            </Bar>
          ))}
        </RechartsBarChart>
      </Chart.Root>
    </ResponsiveContainer>
  )
}

export default BarChart
