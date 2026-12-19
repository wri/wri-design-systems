// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import AppNavbar from '../shared/AppNavbar'
import { AppFooter } from '../shared/AppFooter'
import { HeroSection } from './HeroSection'
import { KeyFactorsSection } from './KeyFactorsSection'
import { TargetAudienceSection } from './TargetAudienceSection'
import { ProcessSection } from './ProcessSection'
import { CTASection } from './CTASection'

const LandingPageComposition = () => (
  <div className='flex flex-col min-h-screen'>
    <AppNavbar />
    <div className='flex flex-col flex-1'>
      <HeroSection />
      <KeyFactorsSection />
      <TargetAudienceSection />
      <ProcessSection />
      <CTASection />
    </div>
    <AppFooter />
  </div>
)

const meta = {
  title: 'Interfaces/Landing Page',
  component: LandingPageComposition,
  decorators: [
    (Story) => (
      <div style={{ width: '1440px', flexShrink: 0, margin: '0 auto' }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Marketing landing page composed of hero, key factors, target audience, process, and call-to-action sections with shared app chrome. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
} satisfies Meta<typeof LandingPageComposition>

export default meta
type Story = StoryObj<typeof meta>

export const LandingPage: Story = {
  render: () => <LandingPageComposition />,
}
