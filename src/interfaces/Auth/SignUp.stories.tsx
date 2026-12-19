// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { Button, Password, SSOButtons, TextInput } from '../../components'

const AuthDecoration = () => (
  <div className='h-52.75 sm:h-85.75 1121:h-full w-full bg-primary-100 1121:bg-transparent flex items-end 1121:items-center justify-center 1121:justify-end border border-b-neutral-300 1121:border-none'>
    <div className='h-46 sm:h-77.75 1121:h-124.5 w-71.25 sm:w-140 1121:w-162.5 1200:w-175 border border-neutral-300 border-b-0 1121:border-none rounded-t-md 1121:rounded-none bg-neutral-300' />
  </div>
)

const SignUpComposition = () => (
  <div className='w-full flex flex-col-reverse 1121:flex-row items-center justify-between gap-8 1121:gap-6 mb-12 1121:mb-0 1121:py-20 1121:pl-5 1200:pl-10'>
    <div className='max-w-110 w-full px-3 sm:px-5'>
      <div>
        <p className='text-3xl font-bold mb-2'>Create an account</p>
        <div className='flex gap-4 mb-6'>
          <a
            href='./?path=/story/interfaces-auth-sign-in--sign-in'
            target='_top'
            className='text-base underline text-primary-700 font-bold'
          >
            Already have an account?
          </a>
        </div>

        <div className='flex flex-col gap-4'>
          <TextInput label='Email address' required />
          <Password label='Password' required />
        </div>

        <p className='text-sm text-neutral-700 mt-5'>
          By creating an account, I agree to the{' '}
          <a href='/' className='underline'>
            World Resources Institute User Agreement
          </a>
          , which incorporates by reference the{' '}
          <a href='/' className='underline'>
            AI Product-Specific Terms
          </a>
          , and acknowledge the{' '}
          <a href='/' className='underline'>
            Privacy Policy
          </a>
          .
        </p>
        <div className='mt-5'>
          <Button label='Create account' />
        </div>
      </div>
      <div className='flex items-center justify-between gap-2 mt-8 mb-4'>
        <div className='h-px flex-1 bg-neutral-400' />
        <p className='text-sm text-neutral-700'>Or continue with</p>
        <div className='h-px flex-1 bg-neutral-400' />
      </div>
      <div className='w-full flex items-center justify-between gap-1'>
        <SSOButtons.Google />
        <SSOButtons.Facebook />
        <SSOButtons.Microsoft />
      </div>
    </div>
    <AuthDecoration />
  </div>
)

const meta = {
  title: 'Interfaces/Auth/Sign Up',
  component: SignUpComposition,
  decorators: [
    (Story) => (
      <div style={{ width: '1300px', flexShrink: 0, margin: '0 auto' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Sign-up interface with email/password fields, legal terms copy with inline links, SSO options, and a decorative brand panel. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
} satisfies Meta<typeof SignUpComposition>

export default meta
type Story = StoryObj<typeof meta>

export const SignUp: Story = {
  render: () => (
    <div className='min-w-300 max-w-360 mx-auto pb-5'>
      <SignUpComposition />
    </div>
  ),
}
