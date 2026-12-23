import { fireEvent, render } from '@testing-library/react'
import { axe } from 'jest-axe'

import UploadInput from '.'

jest.mock('@chakra-ui/react', () =>
  jest.requireActual('../../../testUtils').createChakraMock(),
)

const makeFile = (name: string, type = 'text/plain') =>
  new File(['content'], name, { type })

describe('UploadInput — accessibility', () => {
  it('renders label, caption, and dropzone with no violations', async () => {
    const { container } = render(
      <UploadInput label='Label' caption='Caption' value={[]} />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders an error state and has no violations', async () => {
    const { container } = render(
      <UploadInput
        label='Label'
        caption='Caption'
        errorMessage='Error Message'
        value={[]}
      />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders a single-file row with no violations', async () => {
    const { container } = render(
      <UploadInput
        label='Label'
        caption='Caption'
        value={[makeFile('report.pdf')]}
      />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })

  it('renders a multiple-files list with no violations', async () => {
    const { container } = render(
      <UploadInput
        multiple
        label='Label'
        caption='Caption'
        value={[makeFile('one.csv'), makeFile('two.png')]}
      />,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('UploadInput — rendering', () => {
  it('renders the dropzone with helper text and a choose file action', () => {
    const { getByText, getByRole } = render(
      <UploadInput label='Label' caption='Caption' value={[]} />,
    )

    expect(getByText('Click to upload or drag files here')).toBeTruthy()
    expect(getByRole('button', { name: 'Choose file' })).toBeTruthy()
  })

  it('renders the error message and keeps the dropzone interactive', () => {
    const { getByText, getByRole } = render(
      <UploadInput label='Label' errorMessage='Error Message' value={[]} />,
    )

    expect(getByText('Error Message')).toBeTruthy()
    expect(getByRole('button', { name: 'Choose file' })).toBeTruthy()
  })

  it('disables the choose file action when disabled', () => {
    const { getByRole } = render(
      <UploadInput label='Label' disabled value={[]} />,
    )

    expect(
      (getByRole('button', { name: 'Choose file' }) as HTMLButtonElement)
        .disabled,
    ).toBe(true)
  })

  it('hides the optional suffix by default and shows it with showOptionalLabel', () => {
    const hidden = render(<UploadInput label='Label' value={[]} />)
    expect(hidden.container.textContent).not.toContain('(optional)')

    const shown = render(
      <UploadInput label='Label' showOptionalLabel value={[]} />,
    )
    const suffix = shown.container.querySelector('[data-optional-suffix]')
    expect(suffix?.textContent).toBe('(optional)')
  })

  it('disables the remove action when disabled', () => {
    const { getByRole } = render(
      <UploadInput label='Label' disabled value={[makeFile('report.pdf')]} />,
    )

    expect(
      (getByRole('button', { name: 'Remove file' }) as HTMLButtonElement)
        .disabled,
    ).toBe(true)
  })

  it('overrides internal labels through the labels prop', () => {
    const dropzone = render(
      <UploadInput labels={{ dropzoneHelperText: 'Custom helper' }} />,
    )
    expect(dropzone.getByText('Custom helper')).toBeTruthy()

    const row = render(
      <UploadInput
        defaultValue={[makeFile('report.pdf')]}
        labels={{ removeFileLabel: 'Delete' }}
      />,
    )
    expect(row.getByRole('button', { name: 'Delete' })).toBeTruthy()
  })
})

describe('UploadInput — controlled onChange actions', () => {
  it('reports an add action with the proposed list when files are selected', () => {
    const onChange = jest.fn()
    const { container } = render(
      <UploadInput multiple value={[]} onChange={onChange} />,
    )

    const input = container.querySelector('input[type="file"]') as Element
    const file = makeFile('a.txt')
    fireEvent.change(input, { target: { files: [file] } })

    expect(onChange).toHaveBeenCalledTimes(1)
    const [next, action] = onChange.mock.calls[0]
    expect(action.type).toBe('add')
    expect(action.file).toBe(file)
    expect(action.files?.[0]).toBe(file)
    expect(next).toEqual([file])
  })

  it('proposes a single-entry list in single mode', () => {
    const onChange = jest.fn()
    const existing = makeFile('existing.txt')
    const { container } = render(
      <UploadInput value={[existing]} onChange={onChange} />,
    )

    const input = container.querySelector('input[type="file"]') as Element
    const file = makeFile('replacement.txt')
    fireEvent.change(input, { target: { files: [file, makeFile('b.txt')] } })

    const [next, action] = onChange.mock.calls[0]
    expect(action.type).toBe('add')
    expect(next).toEqual([file])
  })

  it('leaves action.file undefined when several files are added at once', () => {
    const onChange = jest.fn()
    const first = makeFile('a.txt')
    const second = makeFile('b.txt')
    const { container } = render(
      <UploadInput multiple value={[]} onChange={onChange} />,
    )

    const input = container.querySelector('input[type="file"]') as Element
    fireEvent.change(input, { target: { files: [first, second] } })

    const [next, action] = onChange.mock.calls[0]
    expect(action.type).toBe('add')
    expect(action.file).toBeUndefined()
    expect(action.files).toEqual([first, second])
    expect(next).toEqual([first, second])
  })

  it('replaces the dropzone with the single-file row and reports remove', () => {
    const file = makeFile('report.pdf')
    const onChange = jest.fn()
    const { getByRole, getByText, queryByText } = render(
      <UploadInput value={[file]} onChange={onChange} />,
    )

    expect(queryByText('Click to upload or drag files here')).toBeNull()
    expect(getByText('report.pdf')).toBeTruthy()

    fireEvent.click(getByRole('button', { name: 'Remove file' }))
    expect(onChange.mock.calls[0][0]).toEqual([])
    expect(onChange.mock.calls[0][1].type).toBe('remove')
  })
})

describe('UploadInput — multiple files list', () => {
  const one = makeFile('one.csv')
  const two = makeFile('two.png')

  it('keeps previously selected files once when another file is picked', () => {
    const onChange = jest.fn()
    const { container, getAllByText } = render(
      <UploadInput multiple onChange={onChange} />,
    )
    const input = container.querySelector('input[type="file"]') as Element

    fireEvent.change(input, { target: { files: [one] } })
    fireEvent.change(input, { target: { files: [two] } })

    expect(getAllByText(one.name)).toHaveLength(1)
    expect(getAllByText(two.name)).toHaveLength(1)
    expect(onChange).toHaveBeenLastCalledWith([one, two], {
      type: 'add',
      file: two,
      files: [two],
    })
  })

  it('keeps the dropzone visible and renders the uploaded files list', () => {
    const { getByText, getAllByRole } = render(
      <UploadInput multiple value={[one, two]} />,
    )

    expect(getByText('Click to upload or drag files here')).toBeTruthy()
    expect(getByText('Uploaded files')).toBeTruthy()
    expect(getByText('one.csv')).toBeTruthy()
    expect(getByText('two.png')).toBeTruthy()
    expect(getAllByRole('button', { name: 'Remove file' })).toHaveLength(2)
  })

  it('reports a remove action with the filtered list when a row is removed', () => {
    const onChange = jest.fn()
    const { getAllByRole } = render(
      <UploadInput multiple value={[one, two]} onChange={onChange} />,
    )

    const [firstRemove] = getAllByRole('button', { name: 'Remove file' })
    fireEvent.click(firstRemove)

    expect(onChange).toHaveBeenCalledTimes(1)
    const [next, action] = onChange.mock.calls[0]
    expect(action.type).toBe('remove')
    expect(action.file).toBe(one)
    expect(next).toEqual([two])
  })

  it('keeps the remaining row when same-name files have different types', () => {
    const first = new File(['content'], 'report', {
      type: 'text/plain',
      lastModified: 1,
    })
    const second = new File(['content'], 'report', {
      type: 'text/csv',
      lastModified: 1,
    })
    const { getAllByRole, getByRole } = render(
      <UploadInput multiple defaultValue={[first, second]} />,
    )
    const [, secondRow] = getAllByRole('listitem')
    const [firstRemove] = getAllByRole('button', { name: 'Remove file' })

    fireEvent.click(firstRemove)

    expect(getByRole('listitem')).toBe(secondRow)
  })
})

describe('UploadInput — uncontrolled usage', () => {
  it('renders the initial file row from defaultValue without wiring', () => {
    const { getByText, getByRole, queryByText } = render(
      <UploadInput label='Label' defaultValue={[makeFile('report.pdf')]} />,
    )

    expect(queryByText('Click to upload or drag files here')).toBeNull()
    expect(getByText('report.pdf')).toBeTruthy()
    expect(getByRole('button', { name: 'Remove file' })).toBeTruthy()
  })

  it('keeps the picked file internally and swaps the dropzone for the row', () => {
    const { container, getByText, queryByText } = render(<UploadInput />)

    expect(getByText('Click to upload or drag files here')).toBeTruthy()

    const input = container.querySelector('input[type="file"]') as Element
    fireEvent.change(input, { target: { files: [makeFile('picked.txt')] } })

    expect(queryByText('Click to upload or drag files here')).toBeNull()
    expect(getByText('picked.txt')).toBeTruthy()
  })

  it('clears the internal row when remove is clicked', () => {
    const { getByRole, queryByText } = render(
      <UploadInput defaultValue={[makeFile('report.pdf')]} />,
    )

    fireEvent.click(getByRole('button', { name: 'Remove file' }))
    expect(queryByText('report.pdf')).toBeNull()
  })

  it('accumulates and removes multiple files internally', () => {
    const { container, getByText, getAllByRole, queryByText } = render(
      <UploadInput multiple />,
    )

    const input = container.querySelector('input[type="file"]') as Element
    fireEvent.change(input, {
      target: { files: [makeFile('a.txt'), makeFile('b.txt')] },
    })

    expect(getByText('a.txt')).toBeTruthy()
    expect(getByText('b.txt')).toBeTruthy()

    const [firstRemove] = getAllByRole('button', { name: 'Remove file' })
    fireEvent.click(firstRemove)

    expect(queryByText('a.txt')).toBeNull()
    expect(getByText('b.txt')).toBeTruthy()
  })

  it('still reports actions to onChange while updating internal state', () => {
    const onChange = jest.fn()
    const { container, getByText } = render(<UploadInput onChange={onChange} />)

    const input = container.querySelector('input[type="file"]') as Element
    fireEvent.change(input, { target: { files: [makeFile('a.txt')] } })

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange.mock.calls[0][1].type).toBe('add')
    expect(getByText('a.txt')).toBeTruthy()
  })

  it('prefers value over defaultValue when both are set', () => {
    const { getByText, queryByText } = render(
      <UploadInput
        value={[makeFile('controlled.txt')]}
        defaultValue={[makeFile('uncontrolled.txt')]}
      />,
    )

    expect(getByText('controlled.txt')).toBeTruthy()
    expect(queryByText('uncontrolled.txt')).toBeNull()
  })
})
