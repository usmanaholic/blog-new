'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React from 'react'

import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'

export type UniversityCardProps = {
  className?: string
  doc?: {
    slug: string
    name: string
    location?: string | null
    overview?: Record<string, unknown>
    featuredImage?: string | number | MediaType | null | undefined
  }
}

export const UniversityCard: React.FC<UniversityCardProps> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc } = props

  if (!doc) return null

  const { slug, name, location, featuredImage } = doc

  const href = `/universities/${slug}`

  return (
    <article
      className={cn(
        'border border-border rounded-lg overflow-hidden bg-card hover:cursor-pointer shadow-md hover:shadow-lg transition-shadow',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative w-full h-48 bg-gray-200">
        {!featuredImage && <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>}
        {featuredImage && typeof featuredImage !== 'string' && (
          <Media resource={featuredImage} size="33vw" />
        )}
      </div>
      <div className="p-4">
        <div className="prose dark:prose-invert">
          <h3>
            <Link className="not-prose hover:text-primary" href={href} ref={link.ref}>
              {name}
            </Link>
          </h3>
        </div>
        {location && (
          <p className="text-sm text-muted mb-3">
            📍 {location}
          </p>
        )}
        <Link
          href={href}
          className="inline-block text-primary font-medium hover:underline text-sm"
        >
          View Details →
        </Link>
      </div>
    </article>
  )
}
