/** @jsxImportSource @emotion/react */
/* eslint-disable react/no-unknown-property */

import React from 'react'

import {
  FileUpload,
  type FileUploadFileAcceptDetails,
  type FileUploadFileRejectDetails,
} from '@chakra-ui/react'
import Button from '../../Actions/Button'
import FieldWrapper from '../FieldWrapper'
import { TrashIcon } from '../../../icons/Trash'
import { UploadIcon } from '../../../icons/Upload'
import { useLabels } from '../../../../lib/i18n/useLabels'
import {
  uploadDropzoneIconStyles,
  uploadDropzoneStyles,
  uploadFileItemStyles,
  uploadFileListStyles,
  uploadFileListWrapperStyles,
  uploadFileNameStyles,
  uploadFilesHeadingStyles,
  uploadHelperTextStyles,
  uploadRootStyles,
  uploadSingleFileNameStyles,
  uploadSingleFileRowStyles,
} from './styled'
import type { UploadInputChangeAction, UploadInputProps } from './types'

/** Effectively unlimited — multiple mode does not cap the file count. */
const UNLIMITED_FILES = 9999

const UploadInput = ({
  label,
  caption,
  errorMessage,
  required,
  disabled,
  showOptionalLabel = false,
  multiple = false,
  accept,
  minFileSize,
  maxFileSize,
  value: controlledFiles,
  defaultValue = [],
  onChange,
  labels,
  ...rest
}: UploadInputProps) => {
  const l = useLabels('UploadInput', labels)
  const [innerFiles, setInnerFiles] = React.useState<File[]>(defaultValue)
  const isControlled = controlledFiles !== undefined
  const value = isControlled ? controlledFiles : innerFiles
  const [rejectionMessage, setRejectionMessage] = React.useState<string | null>(
    null,
  )
  const displayedError = errorMessage || rejectionMessage || undefined

  const commit = (next: File[], action: UploadInputChangeAction) => {
    if (!isControlled) {
      setInnerFiles(next)
    }

    onChange?.(next, action)
  }

  const emitRemove = (file: File) => {
    commit(
      value.filter((entry) => entry !== file),
      { type: 'remove', file },
    )
  }

  const handleFilesAccepted = (details: FileUploadFileAcceptDetails) => {
    setRejectionMessage(null)
    // Chakra reports the full accepted list, with new files appended in multiple mode.
    const next = details.files ?? []
    const files = multiple ? next.slice(value.length) : next.slice(0, 1)
    if (files.length === 0) return

    commit(multiple ? next : files, {
      type: 'add',
      file: multiple && files.length > 1 ? undefined : files[0],
      files,
    })
  }

  const handleFilesRejected = (details: FileUploadFileRejectDetails) => {
    const errors = new Set(
      details.files.flatMap(({ errors: fileErrors }) => fileErrors),
    )
    const messages = Array.from(errors, (error) => {
      switch (error) {
        case 'FILE_TOO_LARGE':
          return l.fileTooLargeLabel
        case 'FILE_TOO_SMALL':
          return l.fileTooSmallLabel
        case 'FILE_INVALID_TYPE':
          return l.fileInvalidTypeLabel
        case 'FILE_EXISTS':
          return l.fileExistsLabel
        case 'TOO_MANY_FILES':
          return l.tooManyFilesLabel(multiple ? UNLIMITED_FILES : 1)
        default:
          return l.fileRejectedLabel
      }
    })
    setRejectionMessage([...new Set(messages)].join(' ') || null)
  }

  const showSingleFile = !multiple && value.length > 0

  const renderRemoveButton = (file: File) => (
    <Button
      variant='secondary'
      size='small'
      label={l.removeFileLabel}
      leftIcon={<TrashIcon />}
      disabled={disabled}
      onClick={() => emitRemove(file)}
    />
  )

  return (
    <FieldWrapper
      className='ds-upload-input-container'
      label={label}
      caption={caption}
      errorMessage={displayedError}
      required={required}
      disabled={disabled}
      showOptionalLabel={showOptionalLabel}
      labels={{
        requiredSymbolLabel: l.requiredSymbolLabel,
        optionalSuffix: l.optionalSuffix,
      }}
      semantics='field'
    >
      <FileUpload.Root
        accept={accept}
        minFileSize={minFileSize}
        maxFileSize={maxFileSize}
        maxFiles={multiple ? UNLIMITED_FILES : 1}
        disabled={disabled}
        invalid={Boolean(displayedError)}
        acceptedFiles={value}
        onFileAccept={handleFilesAccepted}
        onFileReject={handleFilesRejected}
        css={uploadRootStyles}
        {...rest}
      >
        <FileUpload.HiddenInput
          aria-label={
            (typeof label === 'string' && label) || l.fileInputAriaLabel
          }
        />
        {showSingleFile ? (
          <div css={uploadSingleFileRowStyles(disabled)}>
            <span css={uploadSingleFileNameStyles(disabled)}>
              {value[0].name}
            </span>
            {renderRemoveButton(value[0])}
          </div>
        ) : (
          <>
            <FileUpload.Dropzone css={uploadDropzoneStyles(disabled)}>
              <UploadIcon css={uploadDropzoneIconStyles(disabled)} />
              <p css={uploadHelperTextStyles(disabled)}>
                {l.dropzoneHelperText}
              </p>
              <FileUpload.Trigger asChild>
                <Button
                  variant='secondary'
                  label={l.chooseFileLabel}
                  disabled={disabled}
                />
              </FileUpload.Trigger>
            </FileUpload.Dropzone>
            {multiple && value.length > 0 ? (
              <div css={uploadFileListWrapperStyles}>
                <p css={uploadFilesHeadingStyles}>{l.uploadedFilesLabel}</p>
                <ul css={uploadFileListStyles}>
                  {value.map((file) => (
                    <li
                      key={JSON.stringify([
                        file.name,
                        file.size,
                        file.type,
                        file.lastModified,
                      ])}
                      css={uploadFileItemStyles}
                    >
                      <span css={uploadFileNameStyles(disabled)}>
                        {file.name}
                      </span>
                      {renderRemoveButton(file)}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </>
        )}
      </FileUpload.Root>
    </FieldWrapper>
  )
}

export default UploadInput
