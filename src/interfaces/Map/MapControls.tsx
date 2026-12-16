import { MapControlsToolbar } from '../../components'

const MapControls = () => (
  <div className='flex flex-col items-start gap-3'>
    <MapControlsToolbar
      onZoomInClick={() => {}}
      onZoomOutClick={() => {}}
      onExpandClick={() => {}}
      onShareClick={() => {}}
      onPrintClick={() => {}}
      onSettingsClick={() => {}}
      onQuestionClick={() => {}}
      vertical
      showExpandedToggle
    />
  </div>
)

export default MapControls
