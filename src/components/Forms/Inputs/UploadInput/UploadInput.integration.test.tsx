import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import { fireEvent, render, screen } from '@testing-library/react'

import UploadInput from '.'

it('appends a second selection and reports only the added file in the action', async () => {
  const onChange = jest.fn()
  const { container } = render(
    <ChakraProvider value={defaultSystem}>
      <UploadInput multiple onChange={onChange} />
    </ChakraProvider>,
  )
  const input = container.querySelector('input[type="file"]')!
  const first = new File(['first'], 'first.txt')
  const second = new File(['second'], 'second.txt')

  fireEvent.input(input, { target: { files: [first] } })
  await screen.findByText(first.name)
  fireEvent.input(input, { target: { files: [second] } })
  await screen.findByText(second.name)

  expect(screen.getAllByText(first.name)).toHaveLength(1)
  expect(onChange).toHaveBeenLastCalledWith([first, second], {
    type: 'add',
    file: second,
    files: [second],
  })
})

it('shows distinct errors for oversized and already selected files', async () => {
  const { container } = render(
    <ChakraProvider value={defaultSystem}>
      <UploadInput multiple maxFileSize={5} />
    </ChakraProvider>,
  )
  const input = container.querySelector('input[type="file"]')!
  const valid = new File(['12345'], 'report.txt', { type: 'text/plain' })
  const oversized = new File(['123456'], 'large.txt', { type: 'text/plain' })

  fireEvent.input(input, { target: { files: [oversized] } })
  expect(
    await screen.findByText('This file exceeds the maximum allowed size.'),
  ).toBeInTheDocument()

  fireEvent.input(input, { target: { files: [valid] } })
  expect(await screen.findByText(valid.name)).toBeInTheDocument()
  expect(
    screen.queryByText('This file exceeds the maximum allowed size.'),
  ).toBeNull()

  fireEvent.input(input, { target: { files: [valid] } })
  expect(
    await screen.findByText('This file has already been selected.'),
  ).toBeInTheDocument()
  expect(screen.getAllByText(valid.name)).toHaveLength(1)
})

it('shows the too-small message for files below minFileSize', async () => {
  const { container } = render(
    <ChakraProvider value={defaultSystem}>
      <UploadInput minFileSize={10} />
    </ChakraProvider>,
  )
  const input = container.querySelector('input[type="file"]') as Element
  const undersized = new File(['tiny'], 'small.txt', { type: 'text/plain' })

  fireEvent.input(input, { target: { files: [undersized] } })
  expect(
    await screen.findByText('This file is below the minimum allowed size.'),
  ).toBeInTheDocument()
})

it('shows the invalid-type message for files excluded by accept', async () => {
  const { container } = render(
    <ChakraProvider value={defaultSystem}>
      <UploadInput accept={{ 'image/png': ['.png'] }} />
    </ChakraProvider>,
  )
  const input = container.querySelector('input[type="file"]') as Element
  const wrongType = new File(['content'], 'notes.txt', { type: 'text/plain' })

  fireEvent.input(input, { target: { files: [wrongType] } })
  expect(
    await screen.findByText('This file type is not allowed.'),
  ).toBeInTheDocument()
})
