import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'

export const dynamic = 'force-static'
export const revalidate = 600

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 20,
    overrideAccess: false,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
    },
  })

  return (
    <div className="pt-24 pb-24">
      <div className="container mb-16">
        <div className="prose dark:prose-invert max-w-none">
          <h1>Admissions Guides</h1>
          <p>Step-by-step guides for university admissions, entry tests, and application processes. Learn how to navigate the admission journey successfully.</p>
        </div>
      </div>

      <div className="container">
        {posts.docs && posts.docs.length > 0 ? (
          <CollectionArchive posts={posts.docs} />
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted">No admission guides available yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Admissions Guides - Study With Usman',
    description: 'Complete guides for university admissions, entry tests, application tips, and admission processes.',
    openGraph: {
      title: 'Admissions Guides - Study With Usman',
      description: 'Learn how to successfully apply to universities with our comprehensive guides',
      type: 'website',
      url: '/admissions',
    },
  }
}
