import { GradientSlider } from '../../..'
import DemoWrapper from '../../../UI/DemoWrapper'

const CONTINUOUS_COLORS = ['#8fd1bd', '#57b087', '#2f8f5b', '#14693e']

const DISCRETE_BANDS = [
  { color: '#d3ecdf', max: 10 },
  { color: '#8fd1bd', max: 20 },
  { color: '#57b087', max: 30 },
  { color: '#2f8f5b', max: 40 },
  { color: '#14693e' },
]

const BOUNDARY_MARKS = [0, 10, 20, 30, 40, 50].map((value) => ({
  value,
  label: value,
}))

const GradientSliderDemo = () => (
  <DemoWrapper title='Gradient Slider'>
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        width: '17.5rem',
      }}
    >
      <GradientSlider
        variant='continuous'
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
        colors={CONTINUOUS_COLORS}
        valueMarks={BOUNDARY_MARKS}
        endpointDescriptions={{ start: 'Low', end: 'High' }}
        aria-label={['Lower threshold'] as string[]}
      />
      <GradientSlider
        variant='discrete'
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
        bands={DISCRETE_BANDS}
        valueMarks={BOUNDARY_MARKS}
        endpointDescriptions={{ start: 'Low', end: 'High' }}
        aria-label={['Lower threshold'] as string[]}
      />
      <GradientSlider
        variant='discrete'
        min={0}
        max={50}
        filterMode='range'
        value={[15, 35]}
        bands={DISCRETE_BANDS}
        valueMarks={BOUNDARY_MARKS}
        step={5}
        endpointDescriptions={{ start: 'Low', end: 'High' }}
        aria-label={
          ['Minimum selected value', 'Maximum selected value'] as string[]
        }
      />
      <GradientSlider
        variant='discrete'
        min={0}
        max={50}
        filterMode='upperThreshold'
        value={[30]}
        bands={DISCRETE_BANDS}
        valueMarks={BOUNDARY_MARKS}
        endpointDescriptions={{ start: 'Low', end: 'High' }}
        aria-label={['Upper threshold'] as string[]}
      />
      <GradientSlider
        variant='discrete'
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
        bands={DISCRETE_BANDS}
        valueMarks={BOUNDARY_MARKS}
        step={2.5}
        showMinorTicks
        endpointDescriptions={{ start: 'Low', end: 'High' }}
        aria-label={['Lower threshold'] as string[]}
      />
      <div style={{ width: '13.75rem' }}>
        <GradientSlider
          variant='discrete'
          min={0}
          max={50}
          filterMode='lowerThreshold'
          value={[20]}
          bands={DISCRETE_BANDS}
          valueMarks={BOUNDARY_MARKS}
          showMinorTicks
          step={2.5}
          endpointDescriptions={{ start: 'Low', end: 'High' }}
          aria-label={['Lower threshold'] as string[]}
        />
      </div>
      <GradientSlider
        variant='discrete'
        min={0}
        max={50}
        filterMode='lowerThreshold'
        value={[20]}
        bands={DISCRETE_BANDS}
        valueMarks={BOUNDARY_MARKS}
        endpointDescriptions={{ start: 'Low', end: 'High' }}
        disabled
        aria-label={['Disabled gradient slider'] as string[]}
      />
    </div>
  </DemoWrapper>
)

export default GradientSliderDemo
