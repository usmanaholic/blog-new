import type { Metadata } from 'next/types'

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
          <h1>Test Preparation</h1>
          <p>Comprehensive test preparation resources including study tips, past papers, MCQ practice, and strategies for entry tests.</p>
        </div>
      </div>

      {/* Quick Resources Grid */}
      <div className="container mb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <ResourceCard
            icon="📝"
            title="Study Tips"
            description="Proven strategies for effective studying"
          />
          <ResourceCard icon="📚" title="Past Papers" description="Previous years' question papers" />
          <ResourceCard
            icon="✅"
            title="MCQ Practice"
            description="Interactive multiple choice questions"
          />
          <ResourceCard
            icon="⚡"
            title="Quick Tips"
            description="Last-minute exam preparation"
          />
        </div>
      </div>

      <div className="container">
        <h2 className="text-3xl font-bold mb-8">Featured Resources</h2>
        {posts.docs && posts.docs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.docs.slice(0, 6).map((post) => (
              <div key={post.slug} className="border rounded-lg p-4 hover:shadow-lg transition">
                <h3 className="font-bold mb-2">{post.title}</h3>
                <p className="text-sm text-muted mb-4">{post.meta?.description}</p>
                <a
                  href={`/posts/${post.slug}`}
                  className="text-primary font-medium hover:underline"
                >
                  Read More →
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted">Test prep resources coming soon!</p>
          </div>
        )}
      </div>
    </div>
  )
}

function ResourceCard({
  icon,
  title,
  description,
}: {
  icon: string
  title: string
  description: string
}) {
  return (
    <div className="border rounded-lg p-4 text-center hover:shadow-md transition">
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="font-bold mb-1">{title}</h3>
      <p className="text-sm text-muted">{description}</p>
    </div>
  )
}

export function generateMetadata(): Metadata {
  return {
    title: 'Test Preparation - Study With Usman',
    description: 'Complete test prep resources: study tips, past papers, MCQ practice, and exam strategies for entry tests.',
    openGraph: {
      title: 'Test Preparation - Study With Usman',
      description: 'Master entry tests with our comprehensive preparation resources',
      type: 'website',
      url: '/test-prep',
    },
  }
}
