'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React from 'react'

export type ScholarshipCardProps = {
  className?: string
  doc?: {
    slug: string
    title: string
    country?: string | null
    deadline?: string | null
  }
}

export const ScholarshipCard: React.FC<ScholarshipCardProps> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc } = props

  if (!doc) return null

  const { slug, title, country, deadline } = doc

  const deadlineDate = deadline ? new Date(deadline) : null
  const isExpired = deadlineDate && deadlineDate < new Date()
  const daysLeft = deadlineDate
    ? Math.ceil((deadlineDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : null

  const href = `/scholarships/${slug}`

  return (
    <article
      className={cn(
        'border border-border rounded-lg overflow-hidden bg-card hover:cursor-pointer shadow-md hover:shadow-lg transition-shadow',
        className,
      )}
      ref={card.ref}
    >
      <div className="p-4 pb-3">
        {/* Status Badge */}
        <div className="mb-3 flex items-center gap-2">
          {isExpired ? (
            <span className="inline-block px-2 py-1 rounded bg-red-100 text-red-700 text-xs font-medium">
              Closed
            </span>
          ) : daysLeft !== null && daysLeft > 0 ? (
            <span className="inline-block px-2 py-1 rounded bg-green-100 text-green-700 text-xs font-medium">
              {daysLeft} days left
            </span>
          ) : null}
          {country && (
            <span className="inline-block px-2 py-1 rounded bg-blue-100 text-blue-700 text-xs font-medium">
              {country}
            </span>
          )}
        </div>

        {/* Title */}
        <div className="prose dark:prose-invert">
          <h3>
            <Link className="not-prose hover:text-primary" href={href} ref={link.ref}>
              {title}
            </Link>
          </h3>
        </div>

        {/* Deadline */}
        {deadlineDate && (
          <p className="text-sm text-muted mb-3">
            📅 {deadlineDate.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
          </p>
        )}

        {/* Action Link */}
        <Link
          href={href}
          className={`inline-block font-medium hover:underline text-sm ${
            isExpired ? 'text-gray-400' : 'text-primary'
          }`}
        >
          Learn More →
        </Link>
      </div>
    </article>
  )
}
