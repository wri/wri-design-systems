# Upload Input

File upload input with a click / drag & drop dropzone, built on [Chakra UI's File Upload](https://chakra-ui.com/docs/components/file-upload).

## Usage

```tsx
import { UploadInput } from '@worldresources/wri-design-systems'

// Uncontrolled — the component keeps its own state
<UploadInput label='Label' caption='Caption' required />

// Uncontrolled with initial files
<UploadInput multiple defaultValue={[myFile, otherFile]} />

// Controlled — mirror the list in your own state
const [files, setFiles] = useState<File[]>([])

<UploadInput
  label='Label'
  caption='Caption'
  required
  multiple
  value={files}
  onChange={(next, action) => {
    setFiles(next)
    if (action.type === 'add') action.files?.forEach((file) => startUpload(file))
  }}
/>
```

Files are plain `File` objects. `onChange` receives the proposed next list and an `UploadInputChangeAction`. Controlled consumers update `value` with the proposed list.

| `action.type` | Fired when                                                 | Action fields                                                                              |
| ------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `add`         | One or more files are accepted from the picker or dropzone | `files` contains only the newly added files. `file` is set when exactly one file is added. |
| `remove`      | "Remove file" is clicked on a row                          | `file` contains the removed file.                                                          |

## Variants

- **Single (`multiple={false}`, default):** once a file is selected, the dropzone is replaced by a file row — `File name` + `Remove file` (trash icon).
- **Multiple (`multiple`):** the dropzone stays visible with an internal "Uploaded files" list below — one row per file (`File name` + `Remove file`), separated by hairline dividers. Upload progress / cancel / retry are consumer concerns and are not rendered by the component.

## Validation

The field displays a message for each distinct rejection reason. A non-empty `errorMessage` takes precedence. Override the default messages through `labels`.

| Label                    | Default message                                                  |
| ------------------------ | ---------------------------------------------------------------- |
| `fileTooLargeLabel`      | This file exceeds the maximum allowed size.                      |
| `fileTooSmallLabel`      | This file is below the minimum allowed size.                     |
| `fileInvalidTypeLabel`   | This file type is not allowed.                                   |
| `fileExistsLabel`        | This file has already been selected.                             |
| `tooManyFilesLabel(max)` | Only 1 file can be uploaded. / Only `max` files can be uploaded. |
| `fileRejectedLabel`      | This file could not be added.                                    |

## Labels

All internal strings are overridable through the `labels` prop (one-off) or app-wide via `DesignSystemLocaleProvider`. The rejection messages are listed in Validation above; the remaining keys:

| Label                 | Default                                           |
| --------------------- | ------------------------------------------------- |
| `dropzoneHelperText`  | Click to upload or drag files here                |
| `chooseFileLabel`     | Choose file                                       |
| `uploadedFilesLabel`  | Uploaded files                                    |
| `removeFileLabel`     | Remove file                                       |
| `requiredSymbolLabel` | `required` (aria-label of the required indicator) |
| `optionalSuffix`      | (optional)                                        |
| `fileInputAriaLabel`  | `File upload` (aria-label of the hidden input)    |

## Props

| Prop                | Type                                                       | Default | Description                                                        |
| ------------------- | ---------------------------------------------------------- | ------- | ------------------------------------------------------------------ |
| `value`             | `File[]`                                                   | —       | Controlled list of selected files                                  |
| `defaultValue`      | `File[]`                                                   | `[]`    | Initial files for uncontrolled usage (ignored when `value` is set) |
| `onChange`          | `(files: File[], action: UploadInputChangeAction) => void` | —       | Reports user actions                                               |
| `multiple`          | `boolean`                                                  | `false` | Allow selecting more than one file                                 |
| `label`             | `string`                                                   | —       | Field label above the dropzone                                     |
| `caption`           | `string`                                                   | —       | Helper text below the label                                        |
| `errorMessage`      | `string`                                                   | —       | Field error displayed below the caption                            |
| `required`          | `boolean`                                                  | `false` | Required indicator (`*`)                                           |
| `showOptionalLabel` | `boolean`                                                  | `false` | Shows "(optional)" suffix                                          |
| `disabled`          | `boolean`                                                  | `false` | Disables the dropzone and actions                                  |
| `accept`            | `ChakraFileUploadProps['accept']`                          | —       | Accepted file types, e.g. `{'image/png': ['.png']}`                |
| `minFileSize`       | `number`                                                   | —       | Minimum file size in bytes                                         |
| `maxFileSize`       | `number`                                                   | —       | Maximum file size in bytes                                         |
| `labels`            | `Partial<UploadInputLabels>`                               | —       | Override internal UI strings (i18n)                                |

`UploadInputProps` also inherits Chakra's `FileUploadRootProps` except for `size`, `variant`, `colorPalette`, `children`, `acceptedFiles`, `defaultAcceptedFiles`, `onFileChange`, `onFileAccept`, `onFileReject`, and `maxFiles`. The design system defines its own `onChange` and `defaultValue` props.
