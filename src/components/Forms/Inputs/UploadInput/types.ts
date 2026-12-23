import { FileUploadRootProps as ChakraFileUploadProps } from '@chakra-ui/react'
import type { UploadInputLabels } from '../../../../lib/i18n/types'

export type { UploadInputLabels }

/**
 * User interaction that triggered an `onChange` call.
 * The component only reports its own interactions — `add` (dropzone) and
 * `remove` (a file row). Upload progress / cancel / retry handling lives
 * entirely in the consumer.
 */
export type UploadInputChangeAction = {
  type: 'add' | 'remove'
  /** The added file when exactly one is added, or the removed file */
  file?: File
  /** All newly added files, populated on every `add` */
  files?: File[]
}

export type UploadInputProps = Omit<
  ChakraFileUploadProps,
  | 'size'
  | 'variant'
  | 'colorPalette'
  | 'children'
  | 'acceptedFiles'
  | 'defaultAcceptedFiles'
  | 'onFileChange'
  | 'onFileAccept'
  | 'onFileReject'
  | 'maxFiles'
  | 'onChange'
  | 'defaultValue'
> & {
  /** Field label rendered above the dropzone */
  label?: string
  /** Helper text rendered below the label */
  caption?: string
  /** Error message rendered below the caption */
  errorMessage?: string
  /** Marks the field as required and shows the required indicator */
  required?: boolean
  /** Disables the dropzone and file actions */
  disabled?: boolean
  /** Shows the "(optional)" suffix for non-required fields Defaults to `false` */
  showOptionalLabel?: boolean
  /** Allow selecting more than one file. Defaults to `false` */
  multiple?: boolean
  /** Restrict the accepted file types, e.g. `{'image/png': ['.png']}` */
  accept?: ChakraFileUploadProps['accept']
  /** Minimum file size in bytes */
  minFileSize?: number
  /** Maximum file size in bytes */
  maxFileSize?: number
  /** Controlled list of selected files. When set, the component is fully controlled */
  value?: File[]
  /** Initial files for uncontrolled usage. Ignored when `value` is provided. Defaults to `[]` */
  defaultValue?: File[]
  /**
   * Reports user interactions. The component never mutates `value` —
   * - `add` — files were picked or dropped (`files` contains the new files
   *   and `file` is set when exactly one file was added)
   * - `remove` — "Remove file" was clicked on a row
   */
  onChange?: (files: File[], action: UploadInputChangeAction) => void
  /** Override internal UI labels for internationalization support */
  labels?: Partial<UploadInputLabels>
}
