import type { Metadata } from 'next/types'

import { UniversityArchive } from '@/components/UniversityArchive'
import { UniversityComparison } from '@/components/UniversityComparison'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const universities = await payload.find({
    collection: 'universities',
    depth: 1,
    limit: 12,
    overrideAccess: false,
    select: {
      name: true,
      slug: true,
      location: true,
      meta: true,
      programs: true,
    },
  })

  // Get all universities for comparison (no limit)
  const allUniversities = await payload.find({
    collection: 'universities',
    depth: 1,
    limit: 100,
    overrideAccess: false,
    pagination: false,
    select: {
      name: true,
      slug: true,
      location: true,
      programs: true,
    },
  })

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Universities</h1>
          <p>Explore university profiles, admission criteria, programs, and fee structures.</p>
        </div>
      </div>

      {/* Comparison Section */}
      {allUniversities.docs && allUniversities.docs.length > 0 && (
        <UniversityComparison universities={allUniversities.docs} />
      )}

      <div className="container my-16 border-t pt-16">
        <h2 className="text-3xl font-bold mb-8">All Universities</h2>

        <div className="mb-8">
          <PageRange
            collection="posts"
            currentPage={universities.page}
            limit={12}
            totalDocs={universities.totalDocs}
          />
        </div>

        <UniversityArchive universities={universities.docs} />

        <div className="mt-12">
          {universities.totalPages > 1 && universities.page && (
            <Pagination page={universities.page} totalPages={universities.totalPages} />
          )}
        </div>
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Universities - Study With Usman',
    description: 'Explore Pakistani universities, admission criteria, programs, and comparisons.',
    openGraph: {
      title: 'Universities - Study With Usman',
      description: 'Explore Pakistani universities, admission criteria, programs, and comparisons.',
      type: 'website',
      url: '/universities',
    },
  }
}
