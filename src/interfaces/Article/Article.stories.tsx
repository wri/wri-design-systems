// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React from 'react'

import type { Meta, StoryObj } from '@storybook/react'
import { Link as RouterLink } from 'react-router-dom'
import { Breadcrumb, Button, TextInput } from '../../components'

const loremOne = [
  'Lorem ipsum dolor sit amet consectetur. Amet turpis aenean nunc semper venenatis volutpat urna. Eget eget egestas tellus placerat. At egestas nibh mattis volutpat vestibulum. In lobortis risus hendrerit rhoncus. Integer nibh in adipiscing ut tempor interdum. Amet turpis semper sed dictum.',
  'Nunc fringilla porttitor condimentum elementum sodales. Pulvinar posuere massa. In ut condimentum posuere vehicula. Molestie elementum arcu malesuada at feugiat magnis tristique. Volutpat libero suspendisse donec. Ut ac sagittis morbi id id lorem. Quis non neque ac ut ac justo sed sed. Nunc pellentesque amet et in dignissim sed faucibus quis.',
].join(' ')

const loremTwo = [
  'Tempor non turpis nibh vitae praesent dignissim. Non in accumsan at pharetra fermentum ut in. Tristique elementum urna erat. Egestas neque cursus. Tincidunt arcu volutpat laoreet. Aliquet porttitor quisque accumsan egestas. Facilisis a fusce mauris eu velit morbi tortor. Vulputate odio pellentesque egestas facilisi. Nisl etiam curabitur viverra ultricies faucibus nulla felis facilisis est. Egestas lorem sit non velit quis. Pharetra velit pharetra ut sit. Commodo erat enim luctus commodo.',
].join(' ')

const ArticleFigure = ({ src, alt }: { src: string; alt: string }) => (
  <div className='my-4 sm:my-6'>
    <div className='rounded-sm border border-neutral-300 mb-3 overflow-hidden'>
      <img src={src} alt={alt} height={315} width={560} />
    </div>
    <p className='text-neutral-800 mb-4'>Caption</p>
  </div>
)

const ArticleComposition = () => {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
  }

  return (
    <div className='h-full w-full max-w-140 mx-auto py-8 sm:py-16 px-6 sm:px-0'>
      <Breadcrumb
        links={[
          {
            label: 'One',
            link: '#',
          },
        ]}
        linkRouter={RouterLink}
        separator='/'
      />
      <div className='mt-6'>
        <h1 className='text-3xl sm:text-4xl font-bold text-primary-800 mb-1 sm:mb-3'>
          Title
        </h1>
        <p className='text-lg text-neutral-700'>Introduction paragraph</p>
      </div>

      <ArticleFigure src='/images/article-image-1.jpg' alt='Article image 1' />

      <p className='text-lg text-neutral-700'>{loremOne}</p>

      <ArticleFigure src='/images/article-image-2.jpg' alt='Article image 2' />

      <p className='text-lg text-neutral-700 mb-6 sm:mb-10'>{loremTwo}</p>

      <div className='p-6 sm:pt-8 sm:px-6 sm:pb-7 rounded-sm border border-neutral-400 shadow-sm'>
        <form onSubmit={onSubmit}>
          <div role='banner'>
            <h2 className='text-2xl sm:text-3xl text-neutral-800 font-bold mb-1'>
              Register for newsletter
            </h2>
            <p className='text-neutral-700'>
              Enter a few details to keep up to date with our latest work.
            </p>
            <hr className='mt-6 mb-8' />
          </div>
          <div className=''>
            <div className='w-full sm:max-w-96'>
              <TextInput label='Full name' required />
            </div>
            <hr className='my-8' />
            <div className='w-full sm:max-w-96'>
              <TextInput label='Email address' type='email' required />
            </div>
          </div>
          <div className='pt-6' role='contentinfo'>
            <Button label='Submit' variant='primary' type='submit' />
          </div>
        </form>
      </div>
    </div>
  )
}

const meta = {
  title: 'Interfaces/Article',
  component: ArticleComposition,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Article page with breadcrumb navigation, typography, captioned figures, and an embedded newsletter signup form. Migrated from the wri-design-systems-interfaces showcase app.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ArticleComposition>

export default meta
type Story = StoryObj<typeof meta>

export const Article: Story = {
  render: () => <ArticleComposition />,
}
