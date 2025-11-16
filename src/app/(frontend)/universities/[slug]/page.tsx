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
  const universities = await payload.find({
    collection: 'universities',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = universities.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function UniversityPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/universities/' + decodedSlug
  const university = await queryUniversityBySlug({ slug: decodedSlug })

  if (!university) return <PayloadRedirects url={url} />

  const { name, location, overview, programs, admissionCriteria, feeStructure, featuredImage } =
    university

  return (
    <article className="pt-16 pb-16">
      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      {/* Hero Section with Featured Image */}
      <div className="relative w-full h-96 mb-12">
        {featuredImage && typeof featuredImage !== 'string' && (
          <Media resource={featuredImage} fill imgClassName="object-cover" priority />
        )}
        <div className="absolute inset-0 bg-black/40 flex items-end">
          <div className="container pb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{name}</h1>
            {location && <p className="text-xl text-gray-200">📍 {location}</p>}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-8 pt-8">
        <div className="container max-w-4xl">
          {/* Overview Section */}
          {overview && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Overview</h2>
              <div className="prose dark:prose-invert max-w-none">
                <RichText data={overview} enableGutter={false} />
              </div>
            </section>
          )}

          {/* Programs Section */}
          {programs && programs.length > 0 && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Programs Offered</h2>
              <ul className="list-disc list-inside space-y-2">
                {programs.map((item, idx) => (
                  <li key={idx} className="text-lg">
                    {item.program}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Admission Criteria Section */}
          {admissionCriteria && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Admission Criteria</h2>
              <div className="prose dark:prose-invert max-w-none bg-gray-50 dark:bg-gray-900 p-6 rounded-lg">
                <RichText data={admissionCriteria} enableGutter={false} />
              </div>
            </section>
          )}

          {/* Fee Structure Section */}
          {feeStructure && (
            <section className="mb-12">
              <h2 className="text-3xl font-bold mb-4">Fee Structure</h2>
              <div className="prose dark:prose-invert max-w-none bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
                <RichText data={feeStructure} enableGutter={false} />
              </div>
            </section>
          )}

          {/* CTA Section */}
          <section className="mt-16 pt-8 border-t">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-8 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Apply?</h3>
              <p className="mb-6">Visit the official website to learn more and start your application.</p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                Learn More
              </button>
            </div>
          </section>
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const university = await queryUniversityBySlug({ slug: decodedSlug })

  if (!university) {
    return {
      title: 'University Not Found',
    }
  }

  return {
    title: `${university.name} - Study With Usman`,
    description: university.overview ? 'University profile and admission information' : `Learn about ${university.name}`,
    openGraph: {
      title: `${university.name} - Study With Usman`,
      description: `Explore ${university.name} - programs, admission criteria, and fee structure.`,
      type: 'website',
      url: `/universities/${university.slug}`,
    },
  }
}

const queryUniversityBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'universities',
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
