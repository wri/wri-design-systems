import { useState } from 'react'

import { UploadInput } from '../../..'
import DemoWrapper from '../../../UI/DemoWrapper'

const makeFile = (
  name: string,
  type = 'text/plain',
  content = 'file content',
) => new File([content], name, { type })

const UploadInputDemo = () => {
  const [singleFile, setSingleFile] = useState<File[]>([
    makeFile('File name.pdf', 'application/pdf'),
  ])

  return (
    <DemoWrapper title='Upload Input'>
      <div
        style={{
          width: '31.25rem',
          flexDirection: 'column',
          display: 'flex',
          gap: '1.25rem',
        }}
      >
        <UploadInput label='Label' caption='Caption' required />
        <UploadInput label='Label' caption='Caption' showOptionalLabel />
        <UploadInput
          label='Label'
          caption='Caption'
          errorMessage='Error Message'
          required
        />
        <UploadInput label='Label' caption='Caption' required disabled />
        <UploadInput
          label='Label'
          caption='Caption'
          required
          value={singleFile}
          onChange={(next) => setSingleFile(next)}
        />
        <UploadInput
          label='Label'
          caption='Caption'
          required
          multiple
          defaultValue={[
            makeFile('File name.csv', 'text/csv'),
            makeFile('File name.pdf', 'application/pdf'),
            makeFile('File name.png', 'image/png'),
          ]}
        />
      </div>
    </DemoWrapper>
  )
}

export default UploadInputDemo
