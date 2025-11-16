import type { Metadata } from 'next/types'

import { ScholarshipArchive } from '@/components/ScholarshipArchive'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const scholarships = await payload.find({
    collection: 'scholarships',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      country: true,
      deadline: true,
    },
  })

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Scholarships</h1>
          <p>Explore national and international scholarships available for Pakistani students.</p>
        </div>
      </div>

      <div className="container mb-8">
        <PageRange
          collection="posts"
          currentPage={scholarships.page}
          limit={12}
          totalDocs={scholarships.totalDocs}
        />
      </div>

      <ScholarshipArchive scholarships={scholarships.docs} />

      <div className="container">
        {scholarships.totalPages > 1 && scholarships.page && (
          <Pagination page={scholarships.page} totalPages={scholarships.totalPages} />
        )}
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Scholarships - Study With Usman',
    description: 'Find national and international scholarships for students. Updated scholarship opportunities, eligibility criteria, and deadlines.',
    openGraph: {
      title: 'Scholarships - Study With Usman',
      description: 'Explore scholarship opportunities for Pakistani students',
      type: 'website',
      url: '/scholarships',
    },
  }
}
