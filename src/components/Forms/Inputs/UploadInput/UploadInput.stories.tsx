import React, { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { DesignSystemLocaleProvider } from '../../..'
import UploadInput from '.'

const makeFile = (
  name: string,
  type = 'text/plain',
  content = 'file content',
) => new File([content], name, { type })

const meta = {
  title: 'Forms/Inputs/Upload Input',
  component: UploadInput,
  parameters: {
    layout: 'centered',

    docs: {
      description: {
        component:
          'File upload input with a click / drag & drop dropzone. Works uncontrolled (`defaultValue`) or controlled (`value` + `onChange` — reports `add` / `remove` actions). In multiple mode an "Uploaded files" list renders below the dropzone.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story: any) => (
      <div style={{ width: '31.25rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { description: 'Field label', control: 'text' },
    caption: {
      description: 'Helper text shown below the label',
      control: 'text',
    },
    errorMessage: {
      description: 'Validation error message — shown when set',
      control: 'text',
    },
    required: {
      description: 'Marks the field as required',
      control: 'boolean',
    },
    showOptionalLabel: {
      description:
        'Shows the "(optional)" suffix for non-required fields — Default: false',
      control: 'boolean',
    },
    multiple: {
      description:
        'Allows selecting more than one file — Default: false. When false, the dropzone is replaced by the selected file row. When true, the dropzone stays visible with the "Uploaded files" list below.',
      control: 'boolean',
    },
    accept: {
      description: 'Restricts the accepted file types (MIME → extensions map)',
      control: false,
    },
    minFileSize: {
      description: 'Minimum file size in bytes',
      control: 'number',
    },
    maxFileSize: {
      description: 'Maximum file size in bytes',
      control: 'number',
    },
    value: {
      description:
        'Controlled list of selected files — when set, the component is fully controlled',
      control: false,
    },
    defaultValue: {
      description:
        'Initial files for uncontrolled usage — ignored when `value` is provided',
      control: false,
    },
    onChange: {
      description:
        "Reports user actions: 'add' | 'remove' — consumers own the upload lifecycle",
      control: false,
    },
    disabled: { description: 'Disables the input', control: 'boolean' },
    labels: {
      description: 'Override internal UI labels for i18n',
      control: false,
    },
  },
} satisfies Meta<typeof UploadInput>

export default meta
type Story = StoryObj<typeof meta>

export const Initial: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    required: true,
  },
}

export const OptionalInput: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    showOptionalLabel: true,
  },
}

export const WithError: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    errorMessage: 'Error Message',
    required: true,
  },
}

export const Disabled: Story = {
  args: {
    label: 'Label',
    caption: 'Caption',
    required: true,
    disabled: true,
  },
}

export const MultipleFiles: Story = {
  render: (args) => {
    const [files, setFiles] = useState<File[]>([
      makeFile('File name.csv', 'text/csv'),
      makeFile('File name.pdf', 'application/pdf'),
      makeFile('File name.png', 'image/png'),
      makeFile('File name.jpg', 'image/jpeg'),
      makeFile('File name.xlsx', 'application/vnd.ms-excel'),
    ])

    return (
      <UploadInput
        {...args}
        multiple
        value={files}
        onChange={(next) => setFiles(next)}
      />
    )
  },
  args: {
    label: 'Label',
    caption: 'Caption',
    required: true,
  },
}

export const AcceptedFileTypes: Story = {
  args: {
    label: 'Label',
    caption: 'Only .png and .jpg files up to 5MB',
    accept: {
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
    },
    maxFileSize: 5 * 1024 * 1024,
    required: true,
  },
}

/**
 * Override specific labels via the `labels` prop for one-off translations.
 */
export const WithI18nLabels: Story = {
  args: {
    label: 'Etiqueta',
    caption: 'Subtítulo',
    labels: {
      dropzoneHelperText: 'Haga clic para subir o arrastre archivos aquí',
      chooseFileLabel: 'Elegir archivo',
      uploadedFilesLabel: 'Archivos subidos',
      removeFileLabel: 'Quitar archivo',
    },
  },
}
