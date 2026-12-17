import type { Meta, StoryObj } from '@storybook/react'
import { useId, useState, type ReactNode } from 'react'
import {
  Tag,
  Panel,
  InlineMessage,
  Button,
  TextInput,
  CheckboxList,
  RadioList,
} from '../../components'

import {
  InfoIcon,
  WriLogoIcon,
  ChevronLeftIcon,
  ChevronDownIcon,
} from '../../components/icons'

const header = (
  <div className='flex justify-between items-center px-4 py-3 bg-neutral-200 sm:rounded-t-lg border-b'>
    <button
      type='button'
      className='flex justify-center items-center gap-1 underline text-neutral-800 cursor-pointer'
    >
      <ChevronLeftIcon />
      <span className='text-neutral-900'>Back</span>
    </button>

    <div className='hidden sm:block'>
      <Tag
        label='Progress saved to device'
        variant='success'
        icon={<InfoIcon />}
      />
    </div>
  </div>
)

type CollapsibleStepPanelProps = {
  label: string
  children: ReactNode
}

const CollapsibleStepPanel = ({
  label,
  children,
}: CollapsibleStepPanelProps) => {
  const [isOpen, setIsOpen] = useState(true)
  const contentId = useId()
  return (
    <div className='border border-gray-300 m-auto rounded-[10px] overflow-hidden mb-6 w-full '>
      <Panel
        width='full'
        header={
          <button
            type='button'
            aria-expanded={isOpen}
            aria-controls={contentId}
            onClick={() => setIsOpen((value) => !value)}
            className='flex w-full justify-between items-center px-4 py-3 sm:rounded-t-lg cursor-pointer'
          >
            <span className='text-neutral-900'>{label}</span>
            <span className='flex items-center gap-2'>
              <Tag label='In progress' variant='info-grey' />
              <ChevronDownIcon
                rotate={isOpen ? '180' : '0'}
                boxSize='16px'
                className='text-neutral-800'
              />
            </span>
          </button>
        }
        content={
          <div
            id={contentId}
            className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            aria-hidden={!isOpen}
            inert={!isOpen}
          >
            <div className='overflow-hidden'>
              <div className='p-6'>{children}</div>
            </div>
          </div>
        }
      />
    </div>
  )
}

const SinglePageFormMultipleSections = () => (
  <div className='max-w-140 w-full flex flex-col overflow-y-auto mx-auto'>
    <div>
      <div className='h-12 w-full px-4 sm:hidden flex items-center justify-between'>
        <WriLogoIcon height='32px' width='92px' />
        <Tag
          label='Progress saved to device'
          variant='success'
          icon={<InfoIcon />}
        />
      </div>
      <div className='hidden sm:block mx-auto w-fit sm:mb-12.5'>
        <WriLogoIcon height='64px' width='184px' />
      </div>
      <div className='border border-gray-300 m-auto rounded-none sm:rounded-[10px] overflow-hidden mb-6 w-full  '>
        <Panel
          width='full'
          header={<div>{header}</div>}
          content={
            <div className='p-6'>
              <h2 className='font-bold text-[30px] leading-7 py-2'>
                Page title
              </h2>
              <div className='py-2 text-md text-gray-700'>Page description</div>
              <p className='py-2 text-sm text-gray-700'>
                Fields marked with * are required.
              </p>
            </div>
          }
        />
      </div>
      <div className='bg-neutral-200 p-6 sm:bg-transparent sm:p-0'>
        <CollapsibleStepPanel label='Step 1'>
          <p className='text-3xl font-bold text-neutral-800 mb-1'>
            Section title
          </p>
          <p className='text-neutral-700 mb-3'>Section description</p>
          <p className='text-sm'>
            Fields marked with <span className='text-error-500'>*</span> are
            required.
          </p>
          <hr className='mt-5 mb-6 sm:mt-6 sm:mb-8' />

          <CheckboxList
            label='Label'
            caption='Caption'
            checkboxes={[
              {
                children: 'Checkbox 1',
                name: 'checkbox-1',
                value: 'checkbox-1',
              },
              {
                children: 'Checkbox 2',
                name: 'checkbox-2',
                value: 'checkbox-2',
              },
              {
                children: 'Checkbox 3',
                name: 'checkbox-3',
                value: 'checkbox-3',
              },
            ]}
            required
          />
          <hr className='my-6 sm:my-8' />
          <div className='max-w-72'>
            <TextInput
              label='Label'
              caption='Caption'
              placeholder='Placeholder'
              required
            />
          </div>
          <hr className='my-6 sm:my-8' />
          <RadioList
            label='Label'
            caption='Caption'
            name='radio-list-1'
            onCheckedChange={() => {}}
            radios={[
              {
                children: 'Radio 1',
                value: 'radio-1',
              },
              {
                children: 'Radio 2',
                value: 'radio-2',
              },
              {
                children: 'Radio 3',
                value: 'radio-3',
              },
            ]}
            required
          />
        </CollapsibleStepPanel>
        <CollapsibleStepPanel label='Step 2'>
          <p className='text-3xl font-bold text-neutral-800 mb-1'>
            Section title
          </p>
          <p className='text-neutral-700 mb-3'>Section description</p>
          <p className='text-sm'>
            Fields marked with <span className='text-error-500'>*</span> are
            required.
          </p>
          <hr className='mt-5 mb-6 sm:mt-6 sm:mb-8' />

          <CheckboxList
            label='Label'
            caption='Caption'
            checkboxes={[
              {
                children: 'Checkbox 1',
                name: 'checkbox-1',
                value: 'checkbox-1',
              },
              {
                children: 'Checkbox 2',
                name: 'checkbox-2',
                value: 'checkbox-2',
              },
              {
                children: 'Checkbox 3',
                name: 'checkbox-3',
                value: 'checkbox-3',
              },
            ]}
            required
          />
          <hr className='my-6 sm:my-8' />
          <div className='max-w-72'>
            <TextInput
              label='Label'
              caption='Caption'
              placeholder='Placeholder'
              required
            />
          </div>
          <hr className='my-6 sm:my-8' />
          <RadioList
            label='Label'
            caption='Caption'
            name='radio-list-2'
            onCheckedChange={() => {}}
            radios={[
              {
                children: 'Radio 1',
                value: 'radio-1',
              },
              {
                children: 'Radio 2',
                value: 'radio-2',
              },
              {
                children: 'Radio 3',
                value: 'radio-3',
              },
            ]}
            required
          />
        </CollapsibleStepPanel>
      </div>

      <div className='m-auto bg-neutral-200 px-6 sm:bg-transparent sm:px-0 pb-6'>
        <InlineMessage
          variant='error'
          label='There are errors in the form:'
          caption='• Input label'
        />
      </div>
      <div className='m-auto bg-neutral-200 px-6 sm:bg-transparent sm:px-0 pb-6'>
        <Button label='Save and Continue' variant='primary' />
      </div>
    </div>
  </div>
)

const meta = {
  title: 'Interfaces/Single Page Form/Collapsible Sections',
  component: SinglePageFormMultipleSections,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Single-page form where each section panel collapses and expands with a smooth height animation, and the entire panel header toggles it. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SinglePageFormMultipleSections>

export default meta
type Story = StoryObj<typeof meta>

export const CollapsibleSections: Story = {
  render: () => (
    <div className='min-h-screen bg-white lg:p-12 sm:pt-12'>
      <SinglePageFormMultipleSections />
    </div>
  ),
}
