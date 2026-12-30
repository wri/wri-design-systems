export type DataVisualizationCardProps = {
  /** Optional header content rendered above the card body */
  header?: React.ReactNode
  /** Main card body content */
  content: React.ReactNode
  /** Optional footer content rendered below the card body */
  footer?: React.ReactNode
  /** Removes the 1rem left/right content padding. Defaults to `false` */
  noXPadding?: boolean
}
