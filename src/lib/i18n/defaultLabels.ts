import type {
  CheckboxListLabels,
  PasswordLabels,
  TextInputLabels,
  ComboboxLabels,
  CloseButtonLabels,
  ToastLabels,
  AlertBannerLabels,
  BadgeLabels,
  AvatarLabels,
  ProgressBarLabels,
  InlineMessageLabels,
  MapPopUpLabels,
  GuidedTourLabels,
  MapMarkerLabels,
  AnalysisWidgetLabels,
  TableLabels,
  ButtonLabels,
  MultiActionButtonLabels,
  BaseMapLabels,
  SearchLabels,
  MobileSearchLabels,
  MobileTabBarLabels,
  SwitchLabels,
  TagLabels,
  MenuLabels,
  ModalLabels,
  DialogLabels,
  SheetLabels,
  RadioListLabels,
  SelectLabels,
  NavigationRailLabels,
  NavbarLabels,
  LegendItemLabels,
  ToolbarLabels,
  OpacityControlLabels,
  TextareaLabels,
  PaginationLabels,
  ItemCountLabels,
  LayerGroupLabels,
  LayerItemLabels,
  QualitativeAttributeLabels,
  MapControlsToolbarLabels,
  StepProgressIndicatorLabels,
  RichTextEditorLabels,
  UploadInputLabels,
  DatePickerLabels,
} from './types'

type DefaultLabels = {
  CheckboxList: Required<CheckboxListLabels>
  Password: Required<PasswordLabels>
  TextInput: Required<TextInputLabels>
  Combobox: Required<ComboboxLabels>
  CloseButton: Required<CloseButtonLabels>
  Toast: Required<ToastLabels>
  AlertBanner: Required<AlertBannerLabels>
  Badge: Required<BadgeLabels>
  Avatar: Required<AvatarLabels>
  ProgressBar: Required<ProgressBarLabels>
  InlineMessage: Required<InlineMessageLabels>
  MapPopUp: Required<MapPopUpLabels>
  GuidedTour: Required<GuidedTourLabels>
  MapMarker: Required<MapMarkerLabels>
  AnalysisWidget: Required<AnalysisWidgetLabels>
  Table: Required<TableLabels>
  Button: Required<ButtonLabels>
  MultiActionButton: Required<MultiActionButtonLabels>
  BaseMap: Required<BaseMapLabels>
  Search: Required<SearchLabels>
  MobileSearch: Required<MobileSearchLabels>
  MobileTabBar: Required<MobileTabBarLabels>
  Switch: Required<SwitchLabels>
  Tag: Required<TagLabels>
  Menu: Required<MenuLabels>
  Modal: Required<ModalLabels>
  Dialog: Required<DialogLabels>
  Sheet: Required<SheetLabels>
  RadioList: Required<RadioListLabels>
  Select: Required<SelectLabels>
  NavigationRail: Required<NavigationRailLabels>
  Navbar: Required<NavbarLabels>
  LegendItem: Required<LegendItemLabels>
  Toolbar: Required<ToolbarLabels>
  OpacityControl: Required<OpacityControlLabels>
  Textarea: Required<TextareaLabels>
  Pagination: Required<PaginationLabels>
  ItemCount: Required<ItemCountLabels>
  LayerGroup: Required<LayerGroupLabels>
  LayerItem: Required<LayerItemLabels>
  QualitativeAttribute: Required<QualitativeAttributeLabels>
  MapControlsToolbar: Required<MapControlsToolbarLabels>
  StepProgressIndicator: Required<StepProgressIndicatorLabels>
  RichTextEditor: Required<RichTextEditorLabels>
  UploadInput: Required<UploadInputLabels>
  DatePicker: Required<DatePickerLabels>
}

/**
 * Default English labels for all design system components.
 * These serve as fallbacks when no labels are provided via props or context.
 */
export const defaultLabels: DefaultLabels = {
  CheckboxList: {
    expandLabel: 'Expand',
    hideLabel: 'Hide',
    requiredLabel: 'Required.',
    optionalLabel: 'Optional',
    errorPrefix: 'Error:',
    requiredSymbolLabel: 'required',
  },
  Password: {
    showLabel: 'Show',
    hideLabel: 'Hide',
    showPasswordLabel: 'Show password',
    hidePasswordLabel: 'Hide password',
    strengthPrefix: 'Password Strength:',
    strengthVeryWeak: 'Very Weak',
    strengthWeak: 'Weak',
    strengthMedium: 'Medium',
    strengthStrong: 'Strong',
    strengthVeryStrong: 'Very Strong',
    requirementMet: 'Requirement met.',
    requirementNotMet: 'Requirement not met.',
    minLengthRule: (min) => `Use a minimum of ${min} characters`,
    uppercaseRule: 'Use an uppercase letter',
    lowercaseRule: 'Use a lowercase letter',
    numberRule: 'Use a number',
    specialCharRule: 'Use a special character',
  },
  TextInput: {
    requiredSymbolLabel: 'required',
    optionalSuffix: '(optional)',
  },
  Combobox: {
    requiredSymbolLabel: 'required',
    optionalSuffix: '(optional)',
    defaultInputAriaLabel: 'Combobox input',
    clearSelectionLabel: 'Clear selection',
    toggleOptionsLabel: 'Toggle options',
    noItemsFoundLabel: 'No items found',
    createOptionLabel: (inputValue) => `Create “${inputValue}”`,
    newOptionLabel: 'NEW',
    placeholderLabel: 'Type to search',
    loadingLabel: 'Loading',
  },
  // Tier A
  CloseButton: {
    closeLabel: 'Close',
  },
  Toast: {
    dismissLabel: 'Dismiss',
  },
  AlertBanner: {
    closeAlertLabel: 'Close alert',
  },
  Badge: {
    unreadMessagesLabel: (count) =>
      `${count} unread ${count === 1 ? 'message' : 'messages'}`,
  },
  Avatar: {
    unreadMessagesLabel: (count) =>
      `${count} unread ${count === 1 ? 'message' : 'messages'}`,
  },
  ProgressBar: {
    progressAriaLabel: (progress) => `Progress: ${progress}%`,
  },
  InlineMessage: {
    roleDescription: 'Note',
  },
  MapPopUp: {
    dialogAriaLabel: 'Map popup dialog',
    closeLabel: 'Close',
  },
  GuidedTour: {
    stepCounterLabel: (current, total) => `${current} of ${total}`,
    backButtonLabel: 'Back',
    nextButtonLabel: 'Next',
    startLabel: 'Start tour',
    endLabel: 'Start exploring',
    closeButtonLabel: 'Close tour',
    dialogAriaLabel: 'Guided tour dialog',
  },
  MapMarker: {
    clusterAriaLabel: (count) => `Cluster of ${count} locations`,
    pinAriaLabel: 'Map pin location',
    pointAriaLabel: 'Map point',
  },
  AnalysisWidget: {
    toggleSectionLabel: 'Toggle section',
  },
  Table: {
    ascendingLabel: 'Ascending',
    descendingLabel: 'Descending',
    selectAllRowsLabel: 'Select all rows',
    selectRowLabel: (name?: string, id?: string | number) => {
      const key = name || id
      return key !== undefined && key !== null && `${key}` !== ''
        ? `Select row ${key}`
        : 'Select row'
    },
  },
  Button: {
    loadingLabel: 'Loading',
  },
  MultiActionButton: {
    openOptionsLabel: (label) => `Open ${label} options`,
    disabledAriaLabel: (label) => `${label} action button with menu, disabled`,
  },
  BaseMap: {
    activeLabel: 'Active',
  },
  Search: {
    filterPlaceholder: 'Filter',
    filterAriaLabel: 'Search filter',
  },
  MobileSearch: {
    inputAriaLabel: 'Search',
    cancelLabel: 'Cancel',
    recentSearchesTitle: 'Recent searches',
    matchingResultsTitle: (n) => `Showing ${n} matching results`,
    infoLabel: 'Label',
  },
  MobileTabBar: {
    tabPositionStatus: (index, total) => `tab ${index} of ${total}`,
    selectedStatus: 'selected',
    notSelectedStatus: 'not selected',
    disabledStatus: 'disabled',
  },
  Switch: {
    defaultAriaLabel: (name) => name,
  },
  Tag: {
    closeButtonAriaLabel: (label) => `${label} tag close button`,
  },
  Menu: {
    menuAriaLabel: 'Menu',
    submenuAriaLabel: (label) => `${label} submenu`,
    shortcutPrefix: 'Shortcut',
  },
  Modal: {
    dialogAriaLabel: 'Modal dialog',
  },
  Dialog: {
    dialogAriaLabel: 'Dialog',
    closeLabel: 'Close',
  },
  Sheet: {
    expandSheetLabel: 'Expand sheet',
    makeFullScreenLabel: 'Make full screen',
    expandedSheetLabel: 'Expanded sheet',
  },
  // Tier B
  RadioList: {
    requiredLabel: 'Required.',
    optionalLabel: 'Optional.',
    errorPrefix: 'Error:',
    requiredSymbolLabel: 'required',
  },
  Select: {
    defaultAriaLabel: 'Select input',
    requiredSuffix: ' required.',
    disabledSuffix: ' Disabled.',
  },
  NavigationRail: {
    showLabel: 'Show',
    hideLabel: 'Hide',
    sidebarLabel: 'Sidebar',
  },
  Navbar: {
    openMenuLabel: 'Open menu',
    closeLabel: 'Close',
    menuLabel: 'Menu',
    goBackLabel: 'Go back',
    closeMenuLabel: 'Close menu',
    closeButtonText: 'Close',
  },
  LegendItem: {
    dragAndDropLabel: 'Drag and drop',
    upLabel: 'Up',
    downLabel: 'Down',
    removeLabel: 'Remove',
    aboutDataLabel: 'About data',
  },
  Toolbar: {
    collapseLabel: 'Collapse',
    expandLabel: 'Expand',
    collapseAriaLabel: 'Collapse',
    expandAriaLabel: 'Expand',
  },
  OpacityControl: {
    opacityButtonLabel: 'Opacity',
    opacityHeading: 'Opacity',
    opacityAriaLabel: 'Opacity',
    percentSuffix: '%',
  },
  // Tier C
  Textarea: {
    requiredSymbolLabel: 'required',
    optionalSuffix: '(optional)',
    errorPrefix: 'Error:',
    enterAtLeastChars: (n) => `Enter at least ${n} characters`,
    minChars: (n) => `Min ${n} characters`,
    charsRemaining: (n) => `You have ${n} characters remaining`,
    maxChars: (n) => `Max ${n} characters`,
    needMoreChars: (n) => `You need ${n} more characters`,
    tooManyChars: (n) => `You have ${n} characters too many`,
  },
  Pagination: {
    previousLabel: 'Previous',
    nextLabel: 'Next',
    previousPageLabel: 'Previous page',
    nextPageLabel: 'Next page',
    paginationLabel: 'Pagination',
    pageLabel: (page) => `Page ${page}`,
  },
  ItemCount: {
    perPageLabel: 'Per Page',
    showingLabel: (start, end, total) => `Showing ${start}-${end} of ${total}`,
  },
  LayerGroup: {
    activeTagLabel: (count) => `${count} Active`,
    groupAriaLabel: (label, activeCount, caption) =>
      `${label}, ${activeCount} Active layers on the map${caption ? `, ${caption}` : ''}`,
  },
  LayerItem: {
    aboutDataLabel: 'About data',
  },
  QualitativeAttribute: {
    hideLabel: 'Hide',
    showLabel: 'Show',
    visibleText: 'visible',
    hiddenText: 'hidden',
    linePrefix: 'line,',
    currentlyTemplate: (label, caption, typeText, visibilityText) =>
      `${typeText} ${label}${caption ? `, ${caption}` : ''}. Currently ${visibilityText}.`,
  },
  MapControlsToolbar: {
    zoomInLabel: 'Zoom in',
    zoomOutLabel: 'Zoom out',
    expandLabel: 'Expand',
    shareLabel: 'Share',
    printLabel: 'Print',
    settingsLabel: 'Settings',
    helpLabel: 'Help',
    zoomInAriaLabel: 'Zoom in',
    zoomOutAriaLabel: 'Zoom out',
    expandAriaLabel: 'Expand',
    shareAriaLabel: 'Share',
    printAriaLabel: 'Print',
    settingsAriaLabel: 'Settings',
    helpAriaLabel: 'Help',
    toolbarAriaLabel: 'Map controls toolbar',
  },
  StepProgressIndicator: {
    currentStepLabel: (step, label, isCompleted) =>
      `Current Step ${step}${label ? ` ${label}` : ''}${isCompleted ? '. Completed' : ''}`,
  },
  RichTextEditor: {
    editorAriaLabel: 'Rich text editor',
    placeholder: 'Start typing...',
    undoTooltip: 'Undo',
    redoTooltip: 'Redo',
    textTypeTooltip: 'Text Type',
    fontSizeTooltip: 'Font Size',
    alignmentTooltip: 'Alignment',
    alignLeftOptionLabel: 'Align left',
    alignCenterOptionLabel: 'Align center',
    alignRightOptionLabel: 'Align right',
    alignJustifyOptionLabel: 'Justify',
    boldTooltip: 'Bold (B)',
    boldIconText: 'B',
    italicTooltip: 'Italic (I)',
    italicIconText: 'I',
    underlineTooltip: 'Underline (U)',
    underlineIconText: 'U',
    strikethroughTooltip: 'Strikethrough',
    strikethroughIconText: 'S',
    bulletListTooltip: 'Bullet List',
    orderedListTooltip: 'Ordered List',
    linkTooltip: 'Link',
    imageTooltip: 'Image',
    linkUrlPlaceholder: 'https://example.org',
    linkLabelPlaceholder: 'Label (optional)',
    linkPopoverTitle: 'Edit link',
    linkLabelAriaLabel: 'Text',
    linkApplyLabel: 'Save',
    linkCancelLabel: 'Cancel',
    linkRemoveLabel: 'Remove',
    linkInvalidUrlMessage: 'Please enter a valid URL',
    linkUrlLabel: 'Link',
  },
  UploadInput: {
    requiredSymbolLabel: 'required',
    optionalSuffix: '(optional)',
    dropzoneHelperText: 'Click to upload or drag files here',
    chooseFileLabel: 'Choose file',
    uploadedFilesLabel: 'Uploaded files',
    removeFileLabel: 'Remove file',
    fileRejectedLabel: 'This file could not be added.',
    fileTooLargeLabel: 'This file exceeds the maximum allowed size.',
    fileTooSmallLabel: 'This file is below the minimum allowed size.',
    fileInvalidTypeLabel: 'This file type is not allowed.',
    fileExistsLabel: 'This file has already been selected.',
    tooManyFilesLabel: (max) =>
      max === 1
        ? 'Only 1 file can be uploaded.'
        : `Only ${max} files can be uploaded.`,
    fileInputAriaLabel: 'File upload',
  },
  DatePicker: {
    requiredSymbolLabel: 'required',
    optionalSuffix: '(optional)',
    dateInputAriaLabel: 'Date',
    startDate: 'Start date',
    endDate: 'End date',
    todayLabel: 'Today',
    separatorLabel: '–',
    prevMonthLabel: 'Previous month',
    nextMonthLabel: 'Next month',
    monthSelectLabel: 'Month',
    yearSelectLabel: 'Year',
    toggleCalendarLabel: 'Toggle calendar',
    clearSelectionLabel: 'Clear selection',
  },
}
