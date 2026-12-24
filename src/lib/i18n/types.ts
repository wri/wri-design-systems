import type { ReactNode } from 'react'

/**
 * Use for label keys that are rendered as visible JSX text (children of elements).
 * Consumers can pass strings, elements, or fragments.
 *
 * Keys used directly as `aria-label` / `aria-roledescription` or inside
 * template literals fed to ARIA attributes must stay typed as `string` — the
 * HTML spec requires those values to be plain strings.
 */
export type ReactNodeLabel = ReactNode

/**
 * Labels for CheckboxList internal UI strings.
 * Override any key to provide translations.
 */
export type CheckboxListLabels = {
  /**
   * Text on the toggle button when the list is collapsed.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Expand"
   */
  expandLabel: ReactNodeLabel
  /**
   * Text on the toggle button when the list is expanded.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Hide"
   */
  hideLabel: ReactNodeLabel
  /** Appended to the group aria-label when the field is required. Must be string (aria-label). Default: "Required." */
  requiredLabel: string
  /** Appended to the group aria-label when the field is optional. Must be string (aria-label). Default: "Optional" */
  optionalLabel: string
  /** Prefix prepended to error messages in the group aria-label. Must be string (aria-label). Default: "Error:" */
  errorPrefix: string
  /** Accessible label for the required (*) symbol. Must be string (aria-label). Default: "required" */
  requiredSymbolLabel: string
}

/**
 * Labels for Password internal UI strings.
 * Override any key to provide translations.
 */
export type PasswordLabels = {
  /** Button label when password is hidden. Must be string (passed to Button.label: string). Default: "Show" */
  showLabel: string
  /** Button label when password is visible. Must be string (passed to Button.label: string). Default: "Hide" */
  hideLabel: string
  /** Aria-label for the reveal button when password is hidden. Must be string (aria-label). Default: "Show password" */
  showPasswordLabel: string
  /** Aria-label for the reveal button when password is visible. Must be string (aria-label). Default: "Hide password" */
  hidePasswordLabel: string
  /**
   * Text prefix before the strength value.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Password Strength:"
   */
  strengthPrefix: ReactNodeLabel
  /**
   * Displayed label for each strength level — rendered as JSX children.
   * All five accept ReactNode.
   */
  strengthVeryWeak: ReactNodeLabel
  strengthWeak: ReactNodeLabel
  strengthMedium: ReactNodeLabel
  strengthStrong: ReactNodeLabel
  strengthVeryStrong: ReactNodeLabel
  /** Appended to a rule's aria-label when satisfied. Must be string (aria-label template). Default: "Requirement met." */
  requirementMet: string
  /** Appended to a rule's aria-label when not satisfied. Must be string (aria-label template). Default: "Requirement not met." */
  requirementNotMet: string
  /**
   * Dual-use: rendered as `<p>` text AND inside an aria-label template.
   * Must be string to satisfy the aria-label constraint.
   * Default: (min) => `Use a minimum of ${min} characters`
   */
  minLengthRule: (min: number) => string
  /** Dual-use (p + aria-label). Must be string. Default: "Use an uppercase letter" */
  uppercaseRule: string
  /** Dual-use (p + aria-label). Must be string. Default: "Use a lowercase letter" */
  lowercaseRule: string
  /** Dual-use (p + aria-label). Must be string. Default: "Use a number" */
  numberRule: string
  /** Dual-use (p + aria-label). Must be string. Default: "Use a special character" */
  specialCharRule: string
}

/**
 * Labels for TextInput internal UI strings.
 * Override any key to provide translations.
 */
export type TextInputLabels = {
  /** Accessible label for the required (*) indicator. Must be string (aria-label). Default: "required" */
  requiredSymbolLabel: string
  /**
   * Suffix appended after the field label when the field is optional.
   * Rendered as JSX child inside a <span> — accepts ReactNode.
   * Default: "(optional)"
   */
  optionalSuffix: ReactNodeLabel
}

/** Labels for Combobox internal UI strings. */
export type ComboboxLabels = {
  /** Accessible label for the required (*) indicator. Must be string (aria-label). Default: "required" */
  requiredSymbolLabel: string
  /** Suffix appended after the field label when optional. Rendered as JSX child. Default: "(optional)" */
  optionalSuffix: ReactNodeLabel
  /** Fallback aria-label on the combobox input when label/placeholder are not provided. Default: "Combobox input" */
  defaultInputAriaLabel: string
  /** aria-label on the clear selection trigger. Default: "Clear selection" */
  clearSelectionLabel: string
  /** aria-label on the open/close options trigger. Default: "Toggle options" */
  toggleOptionsLabel: string
  /** Visible text shown when no results match. Rendered as JSX child. Default: "No items found" */
  noItemsFoundLabel: ReactNodeLabel
  /** Builds the visible text for the create-new-option row. Default: (inputValue) => `Create “${inputValue}”` */
  createOptionLabel: (inputValue: string) => ReactNodeLabel
  /** Badge shown next to options created during the current session. Default: "NEW" */
  newOptionLabel: ReactNodeLabel
  /** Default input placeholder. Default: "Type to search" */
  placeholderLabel: string
  /**
   * Visually hidden text announced while the dropdown is loading. Rendered as
   * JSX child of the loading status element. Default: "Loading"
   */
  loadingLabel: ReactNodeLabel
}

// ---------------------------------------------------------------------------
// Tier A — Simple Components
// ---------------------------------------------------------------------------

/** Labels for CloseButton internal UI strings. */
export type CloseButtonLabels = {
  /** Fallback aria-label when none is provided via props. Default: "Close" */
  closeLabel: string
}

/** Labels for Toast internal UI strings. */
export type ToastLabels = {
  /** aria-label on the dismiss button. Default: "Dismiss" */
  dismissLabel: string
}

/** Labels for AlertBanner internal UI strings. */
export type AlertBannerLabels = {
  /** aria-label on the close action button. Default: "Close alert" */
  closeAlertLabel: string
}

/** Labels for Badge internal UI strings. */
export type BadgeLabels = {
  /** Builds aria-label text for the notification count. Default: (count) => `${count} unread ${count === 1 ? 'message' : 'messages'}` */
  unreadMessagesLabel: (count: number) => string
}

/** Labels for Avatar internal UI strings. */
export type AvatarLabels = {
  /** Builds aria-label text for the notification count. Default: (count) => `${count} unread ${count === 1 ? 'message' : 'messages'}` */
  unreadMessagesLabel: (count: number) => string
}

/** Labels for ProgressBar internal UI strings. */
export type ProgressBarLabels = {
  /** Builds aria-label text for progress value. Default: (progress) => `Progress: ${progress}%` */
  progressAriaLabel: (progress: number) => string
}

/** Labels for InlineMessage internal UI strings. */
export type InlineMessageLabels = {
  /** aria-roledescription on the root element. Default: "Note" */
  roleDescription: string
}

/** Labels for MapPopUp internal UI strings. */
export type MapPopUpLabels = {
  /** aria-label on the popup dialog container. Default: "Map popup dialog" */
  dialogAriaLabel: string
  /** aria-label on the close button. Default: "Close" */
  closeLabel: string
}

/** Labels for GuidedTour internal UI strings. */
export type GuidedTourLabels = {
  /** Builds the step counter shown at the top of the container. Default: (current, total) => `${current} of ${total}` */
  stepCounterLabel: (current: number, total: number) => string
  /** Label on the Back button, hidden on the first step. Default: "Back" */
  backButtonLabel: string
  /** Label on the Next button shown on middle steps. Default: "Next" */
  nextButtonLabel: string
  /** Label on the primary button shown on the introductory step. Default: "Start tour" */
  startLabel: string
  /** Label on the primary button shown on the last step. Default: "Start exploring" */
  endLabel: string
  /** aria-label on the close button. Default: "Close tour" */
  closeButtonLabel: string
  /** aria-label on the tour dialog container. Default: "Guided tour dialog" */
  dialogAriaLabel: string
}

/** Labels for MapMarker internal UI strings. */
export type MapMarkerLabels = {
  /** aria-label builder for cluster markers when count is provided. Default: (count) => `Cluster of ${count} locations` */
  clusterAriaLabel: (count: number) => string
  /** aria-label for simple pin marker variant. Default: "Map pin location" */
  pinAriaLabel: string
  /** fallback aria-label for non-pin markers. Default: "Map point" */
  pointAriaLabel: string
}

/** Labels for AnalysisWidget internal UI strings. */
export type AnalysisWidgetLabels = {
  /** aria-label on the collapsible section trigger. Default: "Toggle section" */
  toggleSectionLabel: string
}

/** Labels for Table internal UI strings. */
export type TableLabels = {
  /** aria-label on the ascending sort icon button. Default: "Ascending" */
  ascendingLabel: string
  /** aria-label on the descending sort icon button. Default: "Descending" */
  descendingLabel: string
  /** aria-label on the header checkbox that selects all rows. Default: "Select all rows" */
  selectAllRowsLabel: string
  /** aria-label template for each row checkbox. Default: (name, id) => (name || id ? `Select row ${name || id}` : 'Select row') */
  selectRowLabel: (name?: string, id?: string | number) => string
}

/** Labels for Button internal UI strings. */
export type ButtonLabels = {
  /** aria-label applied to the button during loading state. Default: "Loading" */
  loadingLabel: string
}

/** Labels for MultiActionButton internal UI strings. */
export type MultiActionButtonLabels = {
  /** aria-label on the dropdown trigger. Default: (label) => `Open ${label} options` */
  openOptionsLabel: (label: string) => string
  /** aria-label on the whole control when disabled. Default: (label) => `${label} action button with menu, disabled` */
  disabledAriaLabel: (label: string) => string
}

/** Labels for BaseMap internal UI strings. */
export type BaseMapLabels = {
  /**
   * Visible label text inside the active Tag badge.
   * Passed directly to Tag.label (string).
   * Default: "Active"
   */
  activeLabel: string
}

/** Labels for Search internal UI strings. */
export type SearchLabels = {
  /** placeholder attribute on the filter input. Default: "Filter" */
  filterPlaceholder: string
  /** aria-label on the filter input. Default: "Search filter" */
  filterAriaLabel: string
}

/** Labels for MobileSearch internal UI strings. */
export type MobileSearchLabels = {
  /** aria-label on the search input. Must be string (aria-label). Default: "Search" */
  inputAriaLabel: string
  /** Label on the cancel button. Passed to Button.label (string). Default: "Cancel" */
  cancelLabel: string
  /** Heading shown above the list when no query is typed. Default: "Recent searches" */
  recentSearchesTitle: string
  /** Heading template shown when there are filtered results. (count) => string. Default: (n) => `Showing ${n} matching results` */
  matchingResultsTitle: (count: number) => string
  /** Label text inside the InlineMessage shown when no query. Default: "Label" */
  infoLabel: string
}

/** Labels for MobileTabBar internal UI strings. */
export type MobileTabBarLabels = {
  /** Builds screen-reader status text for tab position. Default: (index, total) => `tab ${index} of ${total}` */
  tabPositionStatus: (index: number, total: number) => string
  /** Screen-reader status when the tab is selected. Default: "selected" */
  selectedStatus: string
  /** Screen-reader status when the tab is not selected. Default: "not selected" */
  notSelectedStatus: string
  /** Screen-reader status appended when the tab is disabled. Default: "disabled" */
  disabledStatus: string
}

/** Labels for Switch internal UI strings. */
export type SwitchLabels = {
  /** Fallback aria-label when no aria-label prop is provided. Default: (name) => name */
  defaultAriaLabel: (name: string) => string
}

/** Labels for Tag internal UI strings. */
export type TagLabels = {
  /** aria-label builder for the close trigger. Default: (label) => `${label} tag close button` */
  closeButtonAriaLabel: (label: string) => string
}

/** Labels for Menu internal UI strings. */
export type MenuLabels = {
  /** Fallback aria-label for the menu content when no trigger label is provided. Default: "Menu" */
  menuAriaLabel: string
  /** Builds aria-label for submenu content. Default: (label) => `${label} submenu` */
  submenuAriaLabel: (label: string) => string
  /** Prefix used for command aria-label text. Default: "Shortcut" */
  shortcutPrefix: string
}

/** Labels for Modal internal UI strings. */
export type ModalLabels = {
  /** aria-label on the dialog content. Default: "Modal dialog" */
  dialogAriaLabel: string
}

/** Labels for Dialog internal UI strings. */
export type DialogLabels = {
  /** Fallback aria-label on the dialog content. Default: "Dialog" */
  dialogAriaLabel: string
  /** aria-label on the close button. Default: "Close" */
  closeLabel: string
}

/** Labels for Sheet internal UI strings. */
export type SheetLabels = {
  /** aria-label for the grabber button when collapsed/minimized. Default: "Expand sheet" */
  expandSheetLabel: string
  /** aria-label for the grabber button at intermediate snap points. Default: "Make full screen" */
  makeFullScreenLabel: string
  /** aria-label for the grabber button when fully expanded. Default: "Expanded sheet" */
  expandedSheetLabel: string
}

// ---------------------------------------------------------------------------
// Tier B — Medium Components
// ---------------------------------------------------------------------------

/** Labels for RadioList internal UI strings. */
export type RadioListLabels = {
  /** " Required." appended to the group aria-label. Default: "Required." */
  requiredLabel: string
  /** " Optional." appended to the group aria-label. Default: "Optional." */
  optionalLabel: string
  /** "Error:" prefix prepended to error in group aria-label. Default: "Error:" */
  errorPrefix: string
  /** aria-label on the required (*) indicator. Default: "required" */
  requiredSymbolLabel: string
}

/** Labels for Select internal UI strings. */
export type SelectLabels = {
  /** Fallback aria-label when no label prop is provided. Default: "Select input" */
  defaultAriaLabel: string
  /** " required." appended to aria-label when required. Default: " required." */
  requiredSuffix: string
  /** " Disabled." appended to aria-label when disabled. Default: " Disabled." */
  disabledSuffix: string
}

/** Labels for NavigationRail internal UI strings. */
export type NavigationRailLabels = {
  /**
   * Visible toggle button text when sidebar is hidden.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Show"
   */
  showLabel: ReactNodeLabel
  /**
   * Visible toggle button text when sidebar is visible.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Hide"
   */
  hideLabel: ReactNodeLabel
  /**
   * Visible sidebar text label.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Sidebar"
   */
  sidebarLabel: ReactNodeLabel
}

/** Labels for Navbar internal UI strings. */
export type NavbarLabels = {
  /** aria-label on the hamburger/open-menu button. Default: "Open menu" */
  openMenuLabel: string
  /**
   * Visible button text for the close state of the hamburger toggle.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Close"
   */
  closeLabel: ReactNodeLabel
  /**
   * Visible button text for the menu state of the hamburger toggle.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Menu"
   */
  menuLabel: ReactNodeLabel
  /** aria-label on the back button in NavbarMobile. Default: "Go back" */
  goBackLabel: string
  /** aria-label on the close button in NavbarMobile submenu. Default: "Close menu" */
  closeMenuLabel: string
  /**
   * Visible "Close" text inside the mobile close button.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Close"
   */
  closeButtonText: ReactNodeLabel
}

/** Labels for LegendItem internal UI strings. */
export type LegendItemLabels = {
  /** aria-label on the drag handle icon button. Default: "Drag and drop" */
  dragAndDropLabel: string
  /** aria-label on the move-up icon button. Default: "Up" */
  upLabel: string
  /** aria-label on the move-down icon button. Default: "Down" */
  downLabel: string
  /**
   * Visible text on the remove button.
   * Passed directly to Button.label (string).
   * Default: "Remove"
   */
  removeLabel: string
  /**
   * Visible text on the info/about-data button.
   * Passed directly to Button.label (string).
   * Default: "About data"
   */
  aboutDataLabel: string
}

/** Labels for Toolbar internal UI strings. */
export type ToolbarLabels = {
  /**
   * Visible text on the collapse toggle button.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Collapse"
   */
  collapseLabel: ReactNodeLabel
  /**
   * Visible text on the expand toggle button.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Expand"
   */
  expandLabel: ReactNodeLabel
  /** aria-label on the collapse toggle button. Must be string. Default: "Collapse" */
  collapseAriaLabel: string
  /** aria-label on the expand toggle button. Must be string. Default: "Expand" */
  expandAriaLabel: string
}

/** Labels for OpacityControl internal UI strings. */
export type OpacityControlLabels = {
  /** Button.label prop — must be string. Default: "Opacity" */
  opacityButtonLabel: string
  /**
   * Visible heading in the popover.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Opacity"
   */
  opacityHeading: ReactNodeLabel
  /** aria-label on the slider/input. Default: "Opacity" */
  opacityAriaLabel: string
  /**
   * Visible "%" suffix next to the value.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "%"
   */
  percentSuffix: ReactNodeLabel
}

// ---------------------------------------------------------------------------
// Tier C — Complex Components
// ---------------------------------------------------------------------------

/** Labels for Textarea internal UI strings. */
export type TextareaLabels = {
  /** aria-label on the required (*) indicator. Default: "required" */
  requiredSymbolLabel: string
  /**
   * Visible "(optional)" suffix appended to the label.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "(optional)"
   */
  optionalSuffix: ReactNodeLabel
  /** "Error:" prefix in aria-label of error text. Default: "Error:" */
  errorPrefix: string
  /** Helper text: "Enter at least {n} characters". Default fn provided. */
  enterAtLeastChars: (n: number) => string
  /** Helper text: "{n} characters minimum". Default fn provided. */
  minChars: (n: number) => string
  /** Helper text: "{n} characters remaining". Default fn provided. */
  charsRemaining: (n: number) => string
  /** Helper text: "Max {n} characters". Default fn provided. */
  maxChars: (n: number) => string
  /** Error text when too few chars: "Need {n} more characters". Default fn provided. */
  needMoreChars: (n: number) => string
  /** Error text when too many chars: "{n} characters too many". Default fn provided. */
  tooManyChars: (n: number) => string
}

/** Labels for Pagination internal UI strings. */
export type PaginationLabels = {
  /**
   * Visible "Previous" button text.
   * Passed directly to Button.label (string).
   * Default: "Previous"
   */
  previousLabel: string
  /**
   * Visible "Next" button text.
   * Passed directly to Button.label (string).
   * Default: "Next"
   */
  nextLabel: string
  /** aria-label on the previous icon button. Default: "Previous page" */
  previousPageLabel: string
  /** aria-label on the next icon button. Default: "Next page" */
  nextPageLabel: string
  /** aria-label on the nav container. Default: "Pagination" */
  paginationLabel: string
  /** aria-label per page button, e.g. "Page 3". Default fn provided. */
  pageLabel: (page: number) => string
}

/** Labels for ItemCount internal UI strings. */
export type ItemCountLabels = {
  /**
   * Visible "Per Page" label text.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Per Page"
   */
  perPageLabel: ReactNodeLabel
  /**
   * Visible "Showing X-Y of Z" text.
   * Rendered as JSX child — accepts ReactNode.
   * Default fn provided.
   */
  showingLabel: (start: number, end: number, total: number) => ReactNode
}

/** Labels for LayerGroup internal UI strings. */
export type LayerGroupLabels = {
  /**
   * Visible Tag label: "{count} Active".
   * Passed directly to Tag.label (string) — must return string.
   * Default fn provided.
   */
  activeTagLabel: (count: number) => string
  /** Full aria-label builder for the group container. Default fn provided. */
  groupAriaLabel: (
    label: string,
    activeCount: number,
    caption?: string,
  ) => string
}

/** Labels for LayerItem internal UI strings. */
export type LayerItemLabels = {
  /** Default label on the optional info button. Default: "About data" */
  aboutDataLabel: string
}

/** Labels for QualitativeAttribute internal UI strings. */
export type QualitativeAttributeLabels = {
  /**
   * Visible "Hide" button text.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Hide"
   */
  hideLabel: ReactNodeLabel
  /**
   * Visible "Show" button text.
   * Rendered as JSX child — accepts ReactNode.
   * Default: "Show"
   */
  showLabel: ReactNodeLabel
  /** "visible" — used inside aria-label. Default: "visible" */
  visibleText: string
  /** "hidden" — used inside aria-label. Default: "hidden" */
  hiddenText: string
  /** "line," — type prefix in aria-label. Default: "line," */
  linePrefix: string
  /** Full aria-label builder. Default fn provided. */
  currentlyTemplate: (
    label: string,
    caption: string | undefined,
    typeText: string,
    visibilityText: string,
  ) => string
}

/** Labels for MapControlsToolbar internal UI strings. */
export type MapControlsToolbarLabels = {
  // Visible button text (string — passed to ToolbarItem.label: string)
  /** Default: "Zoom in" */
  zoomInLabel: string
  /** Default: "Zoom out" */
  zoomOutLabel: string
  /** Default: "Expand" */
  expandLabel: string
  /** Default: "Share" */
  shareLabel: string
  /** Default: "Print" */
  printLabel: string
  /** Default: "Settings" */
  settingsLabel: string
  /** Default: "Help" */
  helpLabel: string
  // Aria-labels (string)
  /** Default: "Zoom in" */
  zoomInAriaLabel: string
  /** Default: "Zoom out" */
  zoomOutAriaLabel: string
  /** Default: "Expand" */
  expandAriaLabel: string
  /** Default: "Share" */
  shareAriaLabel: string
  /** Default: "Print" */
  printAriaLabel: string
  /** Default: "Settings" */
  settingsAriaLabel: string
  /** Default: "Help" */
  helpAriaLabel: string
  // Container
  /** Default: "Map controls" */
  toolbarAriaLabel: string
}

/** Labels for StepProgressIndicator internal UI strings. */
export type StepProgressIndicatorLabels = {
  /** Builds the aria-label per step. Default fn provided. */
  currentStepLabel: (
    step: number,
    label: string,
    isCompleted: boolean,
  ) => string
}

/** Labels for RichTextEditor internal UI strings. */
export type RichTextEditorLabels = {
  /** Default aria-label for the editor content region. */
  editorAriaLabel: string
  /** Default placeholder shown when editor is empty. */
  placeholder: string
  /** Tooltip / aria labels for controls. */
  undoTooltip: string
  redoTooltip: string
  textTypeTooltip: string
  fontSizeTooltip: string
  alignmentTooltip: string
  alignLeftOptionLabel: string
  alignCenterOptionLabel: string
  alignRightOptionLabel: string
  alignJustifyOptionLabel: string
  boldTooltip: string
  /** Short text rendered inside the bold control icon button (for example: B, N). */
  boldIconText: string
  italicTooltip: string
  /** Short text rendered inside the italic control icon button (for example: I, K). */
  italicIconText: string
  underlineTooltip: string
  /** Short text rendered inside the underline control icon button (for example: U, S). */
  underlineIconText: string
  strikethroughTooltip: string
  strikethroughIconText: string
  bulletListTooltip: string
  orderedListTooltip: string
  linkTooltip: string
  imageTooltip: string
  /** Placeholder text for link URL input in the link popover. */
  linkUrlPlaceholder: string
  /** Placeholder text for link label input in the link popover. */
  linkLabelPlaceholder: string
  /** Title shown at the top of the link popover. */
  linkPopoverTitle: string
  /** Label for the save action in the link popover. */
  linkApplyLabel: string
  /** Label for the cancel action in the link popover. */
  linkCancelLabel: string
  /** Label for remove action in link popover. */
  linkRemoveLabel: string
  /** Validation message when URL is invalid in link popover. */
  linkInvalidUrlMessage: string
  /** Visible label for the link text field in the link popover. */
  linkLabelAriaLabel: string
  /** Visible label for the link URL field in the link popover. */
  linkUrlLabel: string
}

/** Labels for UploadInput internal UI strings. */
export type UploadInputLabels = {
  /** Accessible label for the required (*) symbol. Must be string (aria-label). Default: "required" */
  requiredSymbolLabel: string
  /** Suffix shown for non-required fields when showOptionalLabel is true. Rendered as JSX child — accepts ReactNode. Default: "(optional)" */
  optionalSuffix: ReactNodeLabel
  /** Helper text shown inside the dropzone. Rendered as JSX child — accepts ReactNode. Default: "Click to upload or drag files here" */
  dropzoneHelperText: ReactNodeLabel
  /** Label on the button that opens the native file picker. Rendered as JSX child — accepts ReactNode. Default: "Choose file" */
  chooseFileLabel: ReactNodeLabel
  /** Heading above the list of uploaded files. Rendered as JSX child — accepts ReactNode. Default: "Uploaded files" */
  uploadedFilesLabel: ReactNodeLabel
  /** Label on the button that removes a file row. Rendered as JSX child — accepts ReactNode. Default: "Remove file" */
  removeFileLabel: ReactNodeLabel
  /** Fallback field error for a rejected file. Default: "This file could not be added." */
  fileRejectedLabel: string
  /** Field error for files above maxFileSize. */
  fileTooLargeLabel: string
  /** Field error for files below minFileSize. */
  fileTooSmallLabel: string
  /** Field error for file types excluded by accept. */
  fileInvalidTypeLabel: string
  /** Field error for an already selected file. */
  fileExistsLabel: string
  /** Message shown when more files than allowed are selected. Must be string (rendered as field error). Default: "Only ${max} file(s) can be uploaded." */
  tooManyFilesLabel: (max: number) => string
  /** Accessible label for the hidden file input. Must be string (aria-label). Default: "File upload" */
  fileInputAriaLabel: string
}

/** Labels for DatePicker internal UI strings. */
export type DatePickerLabels = {
  /** Accessible label for the required (*) indicator. Must be string (aria-label). Default: "required" */
  requiredSymbolLabel: string
  /** Suffix appended after the field label when optional. Rendered as JSX child. Default: "(optional)" */
  optionalSuffix: ReactNodeLabel
  /** Accessible label for the single-date input. Must be string (aria-label). Default: "Date" */
  dateInputAriaLabel: string
  /** Accessible label for the range start input. Must be string (aria-label). Default: "Start date" */
  startDate: string
  /** Accessible label for the range end input. Must be string (aria-label). Default: "End date" */
  endDate: string
  /** Visible text of the footer button that jumps to the current month. Rendered as JSX child. Default: "Today" */
  todayLabel: ReactNodeLabel
  /** Separator rendered between the two inline inputs in range mode. Rendered as JSX child. Default: "–" */
  separatorLabel: ReactNodeLabel
  /** Accessible label for the previous-month arrow. Must be string (aria-label). Default: "Previous month" */
  prevMonthLabel: string
  /** Accessible label for the next-month arrow. Must be string (aria-label). Default: "Next month" */
  nextMonthLabel: string
  /** Accessible label for the month dropdown in the popup header. Must be string (aria-label). Default: "Month" */
  monthSelectLabel: string
  /** Accessible label for the year dropdown in the popup header. Must be string (aria-label). Default: "Year" */
  yearSelectLabel: string
  /** Accessible label for the calendar icon trigger on the input. Must be string (aria-label). Default: "Toggle calendar" */
  toggleCalendarLabel: string
  /** Accessible label for the button that clears the selected date or range. Default: "Clear selection" */
  clearSelectionLabel: string
}

/**
 * Top-level labels map for the design system.
 * Consumers can provide partial overrides for any component via
 * `DesignSystemLocaleProvider` or directly via each component's `labels` prop.
 *
 * Add new component entries here as i18n support is rolled out.
 */
export type DesignSystemLabels = {
  // Phase 1–2
  CheckboxList?: Partial<CheckboxListLabels>
  Password?: Partial<PasswordLabels>
  TextInput?: Partial<TextInputLabels>
  Combobox?: Partial<ComboboxLabels>
  // Tier A
  CloseButton?: Partial<CloseButtonLabels>
  Toast?: Partial<ToastLabels>
  AlertBanner?: Partial<AlertBannerLabels>
  Badge?: Partial<BadgeLabels>
  Avatar?: Partial<AvatarLabels>
  ProgressBar?: Partial<ProgressBarLabels>
  InlineMessage?: Partial<InlineMessageLabels>
  MapPopUp?: Partial<MapPopUpLabels>
  GuidedTour?: Partial<GuidedTourLabels>
  MapMarker?: Partial<MapMarkerLabels>
  AnalysisWidget?: Partial<AnalysisWidgetLabels>
  Table?: Partial<TableLabels>
  Button?: Partial<ButtonLabels>
  MultiActionButton?: Partial<MultiActionButtonLabels>
  BaseMap?: Partial<BaseMapLabels>
  Search?: Partial<SearchLabels>
  MobileSearch?: Partial<MobileSearchLabels>
  MobileTabBar?: Partial<MobileTabBarLabels>
  Switch?: Partial<SwitchLabels>
  Tag?: Partial<TagLabels>
  Menu?: Partial<MenuLabels>
  Modal?: Partial<ModalLabels>
  Dialog?: Partial<DialogLabels>
  Sheet?: Partial<SheetLabels>
  // Tier B
  RadioList?: Partial<RadioListLabels>
  Select?: Partial<SelectLabels>
  NavigationRail?: Partial<NavigationRailLabels>
  Navbar?: Partial<NavbarLabels>
  LegendItem?: Partial<LegendItemLabels>
  Toolbar?: Partial<ToolbarLabels>
  OpacityControl?: Partial<OpacityControlLabels>
  // Tier C
  Textarea?: Partial<TextareaLabels>
  Pagination?: Partial<PaginationLabels>
  ItemCount?: Partial<ItemCountLabels>
  LayerGroup?: Partial<LayerGroupLabels>
  LayerItem?: Partial<LayerItemLabels>
  QualitativeAttribute?: Partial<QualitativeAttributeLabels>
  MapControlsToolbar?: Partial<MapControlsToolbarLabels>
  StepProgressIndicator?: Partial<StepProgressIndicatorLabels>
  RichTextEditor?: Partial<RichTextEditorLabels>
  UploadInput?: Partial<UploadInputLabels>
  DatePicker?: Partial<DatePickerLabels>
}
