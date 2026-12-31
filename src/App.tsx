import ButtonDemo from './components/Forms/Actions/Button/ButtonDemo'
import CloseButtonDemo from './components/Forms/Actions/CloseButton/CloseButtonDemo'
import IconButtonDemo from './components/Forms/Actions/IconButton/IconButtonDemo'
import ToolbarDemo from './components/Forms/Actions/Toolbar/ToolbarDemo'
import MultiActionButtonDemo from './components/Forms/Actions/MultiActionButton/MultiActionButtonDemo'

import MenuDemo from './components/Overlays/Menu/MenuDemo'
import TooltipDemo from './components/Overlays/Tooltip/TooltipDemo'
import ModalDemo from './components/Overlays/Modal/ModalDemo'
import DialogDemo from './components/Overlays/Dialog/DialogDemo'
import PopoverDemo from './components/Overlays/Popover/PopoverDemo'
import MapPopUpDemo from './components/Overlays/MapPopUp/MapPopUpDemo'
import GuidedTourDemo from './components/Overlays/GuidedTour/GuidedTourDemo'

import CheckboxDemo from './components/Forms/Controls/Checkbox/CheckboxDemo'
import CheckboxOptionCardDemo from './components/Forms/Controls/CheckboxOptionCard/CheckboxOptionCardDemo'
import OptionCardDemo from './components/Forms/Controls/OptionCard/OptionCardDemo'
import RadioDemo from './components/Forms/Controls/Radio/RadioDemo'
import SliderDemo from './components/Forms/Controls/Slider/SliderDemo'
import GradientSliderDemo from './components/Forms/Controls/GradientSlider/GradientSliderDemo'
import SwitchDemo from './components/Forms/Controls/Switch/SwitchDemo'

import CheckboxListDemo from './components/Forms/Inputs/CheckboxList/CheckboxListDemo'
import InputWithUnitsDemo from './components/Forms/Inputs/InputWithUnits/InputWithUnitsDemo'
import PasswordDemo from './components/Forms/Inputs/Password/PasswordDemo'
import RadioListDemo from './components/Forms/Inputs/RadioList/RadioListDemo'
import SelectDemo from './components/Forms/Inputs/Select/SelectDemo'
import SliderInputDemo from './components/Forms/Inputs/SliderInput/SliderInputDemo'
import TextareaDemo from './components/Forms/Inputs/Textarea/TextareaDemo'
import TextInputDemo from './components/Forms/Inputs/TextInput/TextInputDemo'
import UploadInputDemo from './components/Forms/Inputs/UploadInput/UploadInputDemo'
import TagDemo from './components/Forms/Tag/TagDemo'
import FormContainerDemo from './components/Forms/FormContainer/FormContainerDemo'
import ComboboxDemo from './components/Forms/Inputs/Combobox/ComboboxDemo'

import BaseMapDemo from './components/Geospatial/BaseMap/BaseMapDemo'
import MapMarkerPresetsDemo from './components/Geospatial/MapMarker/MapMarkerPresetsDemo'
import MapMarkerDemo from './components/Geospatial/MapMarker/MapMarkerDemo'

import { LayerGroupDemo } from './components/Geospatial/Layers/LayerGroup/LayerGroupDemo'
import LayerItemDemo from './components/Geospatial/Layers/LayerItem/LayerItemDemo'
import LayerPanelDemo from './components/Geospatial/Layers/LayerPanel/LayerPanelDemo'

import LayerParametersDemo from './components/Geospatial/Legends/LayerParameters/LayerParametersDemo'
import { LegendItemDemo } from './components/Geospatial/Legends/LegendItem/LegendItemDemo'
import LegendPanelDemo from './components/Geospatial/Legends/LegendPanel/LegendPanelDemo'
import QualitativeAttributeDemo from './components/Geospatial/Legends/QualitativeAttribute/QualitativeAttributeDemo'
import OpacityControlDemo from './components/Geospatial/Legends/OpacityControl/OpacityControlDemo'
import ScaleBarDemo from './components/Geospatial/Legends/ScaleBar/ScaleBarDemo'

import ItemCountDemo from './components/DataDisplay/ItemCount/ItemCountDemo'
import TableDemo from './components/DataDisplay/Table/TableDemo'
import ListDemo from './components/DataDisplay/List/ListDemo'
import ExtendableCardDemo from './components/DataDisplay/ExtendableCard/ExtendableCardDemo'
import AnalysisWidgetDemo from './components/DataDisplay/AnalysisWidget/AnalysisWidgetDemo'

import PanelDemo from './components/Containers/Panel/PanelDemo'
import SheetDemo from './components/Containers/Sheet/SheetDemo'

import BreadcrumbDemo from './components/Navigation/Breadcrumb/BreadcrumbDemo'
import FooterDemo from './components/Navigation/Footer/FooterDemo'
import MobileTabBarDemo from './components/Navigation/MobileTabBar/MobileTabBarDemo'
import NavbarDemo from './components/Navigation/Navbar/NavbarDemo'
import LayerSidebarDemo from './components/Navigation/NavigationRail/LayerSidebar/LayerSidebarDemo'
import PaginationDemo from './components/Navigation/Pagination/PaginationDemo'
import TabBarDemo from './components/Navigation/TabBar/TabBarDemo'
import SearchDemo from './components/Navigation/Search/SearchDemo'

import AvatarDemo from './components/Status/Avatar/AvatarDemo'
import BadgeDemo from './components/Status/Badge/BadgeDemo'
import InlineMessageDemo from './components/Status/InlineMessage/InlineMessageDemo'
import AlertBannerDemo from './components/Status/AlertBanner/AlertBannerDemo'
import ProgressBarDemo from './components/Status/ProgressBar/ProgressBarDemo'
import StepProgressIndicatorDemo from './components/Status/StepProgressIndicator/StepProgressIndicatorDemo'
import ToastDemo from './components/Status/Toast/ToastDemo'
import { Toast } from './components'
import DemoWrapper from './components/UI/DemoWrapper'
import RichTextEditorDemo from './components/Forms/Inputs/RichTextEditor/RichTextEditorDemo'
import MobileSearchDemo from './components/Navigation/MobileSearch/MobileSearchDemo'
import BlockquoteDemo from './components/DataDisplay/Blockquote/BlockquoteDemo'
import DatePickerDemo from './components/Forms/Inputs/DatePicker/DatePickerDemo'
import DataVisualizationCardDemo from './components/DataDisplay/DataVisualizationCard/DataVisualizationCardDemo'

const App = () => (
  <div className='App'>
    <NavbarDemo />

    <div style={{ display: 'flex' }}>
      <LayerSidebarDemo />

      <main className='ds-app-container'>
        <h1
          style={{
            fontSize: '30px',
            lineHeight: '40px',
            fontWeight: 'bold',
            marginBottom: '20px',
          }}
        >
          Welcome to WRI DS
        </h1>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 25,
          }}
        >
          <ButtonDemo />
          <CloseButtonDemo />
          <IconButtonDemo />
          <ToolbarDemo />
          <MultiActionButtonDemo />
          <TooltipDemo />

          <CheckboxDemo />
          <CheckboxOptionCardDemo />
          <OptionCardDemo />
          <RadioDemo />
          <SliderDemo />
          <GradientSliderDemo />
          <SwitchDemo />

          <CheckboxListDemo />
          <InputWithUnitsDemo />
          <PasswordDemo />
          <RadioListDemo />
          <SelectDemo />
          <RichTextEditorDemo />
          <SliderInputDemo />
          <TextareaDemo />
          <TextInputDemo />
          <UploadInputDemo />
          <ComboboxDemo />
          <DatePickerDemo />

          <FormContainerDemo />
          <TagDemo />
          <SearchDemo />
          <MobileSearchDemo />

          <BaseMapDemo />
          <MapMarkerDemo />
          <MapMarkerPresetsDemo />
          <MapPopUpDemo />
          <GuidedTourDemo />

          <div
            style={{
              width: '100%',
              maxWidth: '350px',
              display: 'flex',
              flexDirection: 'column',
              gap: '50px',
            }}
          >
            <DemoWrapper title='Layer Group'>
              <LayerGroupDemo />
            </DemoWrapper>
            <DemoWrapper title='Layer Item'>
              <LayerItemDemo />
            </DemoWrapper>
            <DemoWrapper title='Layer Panel'>
              <div style={{ height: '600px' }}>
                <LayerPanelDemo />
              </div>
            </DemoWrapper>
          </div>

          <LayerParametersDemo />
          <DemoWrapper title='Legend Item'>
            <div style={{ width: '320px' }}>
              <LegendItemDemo />
            </div>
          </DemoWrapper>
          <LegendPanelDemo />
          <QualitativeAttributeDemo />
          <OpacityControlDemo />
          <ScaleBarDemo />

          <ItemCountDemo />
          <PaginationDemo />
          <TableDemo />
          <ListDemo />
          <ExtendableCardDemo />
          <AnalysisWidgetDemo />
          <BlockquoteDemo />
          <DataVisualizationCardDemo />

          <PanelDemo />
          <SheetDemo />

          <BreadcrumbDemo />
          <MobileTabBarDemo />
          <TabBarDemo />

          <MenuDemo />
          <ModalDemo />
          <DialogDemo />
          <PopoverDemo />

          <AvatarDemo />
          <BadgeDemo />
          <InlineMessageDemo />
          <AlertBannerDemo />
          <ProgressBarDemo />
          <StepProgressIndicatorDemo />
          <ToastDemo />
        </div>
      </main>
    </div>
    <FooterDemo />
    <Toast />
  </div>
)

export default App
