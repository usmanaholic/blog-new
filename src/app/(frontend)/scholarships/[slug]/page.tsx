import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import { Media } from '@/components/Media'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const scholarships = await payload.find({
    collection: 'scholarships',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = scholarships.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function ScholarshipPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = '/scholarships/' + decodedSlug
  const scholarship = await queryScholarshipBySlug({ slug: decodedSlug })

  if (!scholarship) return <PayloadRedirects url={url} />

  const { title, country, deadline, eligibility, description, applyLink, featuredImage } =
    scholarship

  const deadlineDate = deadline ? new Date(deadline) : null
  const isExpired = deadlineDate && deadlineDate < new Date()

  return (
    <article className="pt-16 pb-16">
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      {/* Hero Section with Featured Image */}
      <div className="relative w-full h-80 mb-12">
        {featuredImage && typeof featuredImage !== 'string' && (
          <Media resource={featuredImage} fill imgClassName="object-cover" priority />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="container pb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{title}</h1>
            {country && <p className="text-xl text-gray-200">🌍 {country}</p>}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 pt-8">
        <div className="container max-w-4xl">
          {/* Status Badge & Deadline */}
          <div className="mb-8 flex flex-wrap gap-4">
            {deadlineDate && (
              <div
                className={`px-4 py-2 rounded-lg font-medium ${
                  isExpired ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}
              >
                {isExpired ? '❌ Application Closed' : `⏰ Deadline: ${deadlineDate.toLocaleDateString()}`}
              </div>
            )}
            {country && (
              <div className="px-4 py-2 rounded-lg bg-blue-100 text-blue-800 font-medium">
                {country}
              </div>
            )}
          </div>

          {/* Description Section */}
          {description && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-4">About This Scholarship</h2>
              <div className="prose dark:prose-invert max-w-none">
                <RichText data={description} enableGutter={false} />
              </div>
            </section>
          )}

          {/* Eligibility Section */}
          {eligibility && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Eligibility Criteria</h2>
              <div className="prose dark:prose-invert max-w-none bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
                <RichText data={eligibility} enableGutter={false} />
              </div>
            </section>
          )}

          {/* Apply Section */}
          <section className="mt-16 pt-8 border-t">
            <div
              className={`${
                isExpired
                  ? 'bg-gradient-to-r from-gray-400 to-gray-500'
                  : 'bg-gradient-to-r from-blue-500 to-blue-600'
              } text-white p-8 rounded-lg text-center`}
            >
              <h3 className="text-2xl font-bold mb-4">
                {isExpired ? 'Application Period Ended' : 'Ready to Apply?'}
              </h3>
              <p className="mb-6">
                {isExpired
                  ? 'This scholarship application period has ended. Check back for next year.'
                  : 'Click the button below to visit the official application portal.'}
              </p>
              {!isExpired && applyLink && (
                <a
                  href={applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
                >
                  Apply Now →
                </a>
              )}
            </div>
          </section>
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const scholarship = await queryScholarshipBySlug({ slug: decodedSlug })

  if (!scholarship) {
    return {
      title: 'Scholarship Not Found',
    }
  }

  return {
    title: `${scholarship.title} - Study With Usman`,
    description: `Apply for ${scholarship.title} scholarship. Learn about eligibility criteria and application requirements.`,
    openGraph: {
      title: `${scholarship.title} - Study With Usman`,
      description: `Scholarship opportunity: ${scholarship.title}`,
      type: 'website',
      url: `/scholarships/${scholarship.slug}`,
    },
  }
}

const queryScholarshipBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'scholarships',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
