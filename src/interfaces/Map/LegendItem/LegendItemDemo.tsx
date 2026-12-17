import React from 'react'

import {
  InlineMessage,
  LayerParameters,
  LegendItem,
  QualitativeAttribute,
  ScaleBar,
} from '../../../components'

export const LegendItemDemo = ({
  onDrag = () => {},
  onUpClick = () => {},
  onDownClick = () => {},
}: {
  onDrag?: VoidFunction
  onUpClick?: VoidFunction
  onDownClick?: VoidFunction
}) => (
  <div className='w-full'>
    <LegendItem
      layerName='Layer Name'
      dataUnit='Data Unit'
      onDrag={onDrag}
      onUpClick={onUpClick}
      onDownClick={onDownClick}
      onRemoveClick={() => {}}
      onInfoClick={() => {}}
      onOpacityChanged={() => {}}
    >
      <ScaleBar
        colors={['#EDF8FB', '#B2E2E2', '#66C2A4', '#2CA25F', '#006D2C']}
        values={['0%', '25%', '50%', '75%', '100%']}
      />
      <QualitativeAttribute
        type='raster'
        label='Attribute'
        caption='Caption'
        color='#238B45'
        onActionClick={() => {}}
        showActionButton
      />
      <QualitativeAttribute
        type='raster'
        label='Attribute'
        caption='Caption'
        color='#238B45'
      />
      <InlineMessage
        label='Label'
        caption='caption'
        variant='info-white'
        size='small'
      />
      <LayerParameters label='Adjust layer parameters'>
        <div>Component Placeholder</div>
        <div>Component Placeholder</div>
        <div>Component Placeholder</div>
      </LayerParameters>
    </LegendItem>
  </div>
)

export const LegendItemDemo2 = ({
  onDrag = () => {},
  onUpClick = () => {},
  onDownClick = () => {},
}: {
  onDrag?: VoidFunction
  onUpClick?: VoidFunction
  onDownClick?: VoidFunction
}) => (
  <div className='w-full'>
    <LegendItem
      layerName='Layer Name 2'
      dataUnit='Data Unit'
      onDrag={onDrag}
      onUpClick={onUpClick}
      onDownClick={onDownClick}
      onRemoveClick={() => {}}
      onInfoClick={() => {}}
      onOpacityChanged={() => {}}
    >
      <ScaleBar
        colors={['#EDF8FB', '#B2E2E2', '#66C2A4', '#2CA25F', '#006D2C']}
        values={['0%', '25%', '50%', '75%', '100%']}
      />
      <QualitativeAttribute
        type='raster'
        label='Attribute'
        caption='Caption'
        color='#238B45'
        onActionClick={() => {}}
        showActionButton
      />
      <QualitativeAttribute
        type='raster'
        label='Attribute'
        caption='Caption'
        color='#238B45'
      />
      <InlineMessage
        label='Label'
        caption='caption'
        variant='info-white'
        size='small'
      />
      <LayerParameters label='Adjust layer parameters'>
        <div>Component Placeholder</div>
        <div>Component Placeholder</div>
        <div>Component Placeholder</div>
      </LayerParameters>
    </LegendItem>
  </div>
)
export const LegendItemDemo3 = ({
  onDrag = () => {},
  onUpClick = () => {},
  onDownClick = () => {},
}: {
  onDrag?: VoidFunction
  onUpClick?: VoidFunction
  onDownClick?: VoidFunction
}) => (
  <div className='w-full'>
    <LegendItem
      layerName='Layer Name 3'
      dataUnit='Data Unit'
      onDrag={onDrag}
      onUpClick={onUpClick}
      onDownClick={onDownClick}
      onRemoveClick={() => {}}
      onInfoClick={() => {}}
      onOpacityChanged={() => {}}
    >
      <ScaleBar
        colors={['#EDF8FB', '#B2E2E2', '#66C2A4', '#2CA25F', '#006D2C']}
        values={['0%', '25%', '50%', '75%', '100%']}
      />
      <QualitativeAttribute
        type='raster'
        label='Attribute'
        caption='Caption'
        color='#238B45'
        onActionClick={() => {}}
        showActionButton
      />
      <QualitativeAttribute
        type='raster'
        label='Attribute'
        caption='Caption'
        color='#238B45'
      />
      <InlineMessage
        label='Label'
        caption='caption'
        variant='info-white'
        size='small'
      />
      <LayerParameters label='Adjust layer parameters'>
        <div>Component Placeholder</div>
        <div>Component Placeholder</div>
        <div>Component Placeholder</div>
      </LayerParameters>
    </LegendItem>
  </div>
)
