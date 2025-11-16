import { cn } from '@/utilities/ui'
import React from 'react'

import { UniversityCard } from '@/components/UniversityCard'
import type { Media } from '@/payload-types'

export type UniversityArchiveProps = {
  universities: Array<{
    id?: string | null
    slug: string
    name: string
    location?: string | null
    overview?: Record<string, unknown>
    featuredImage?: string | number | Media | null | undefined
  }>
}

export const UniversityArchive: React.FC<UniversityArchiveProps> = (props) => {
  const { universities } = props

  return (
    <div className={cn('container')}>
      <div>
        <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-y-4 gap-x-4 lg:gap-y-8 lg:gap-x-8 xl:gap-x-8">
          {universities?.map((university, index) => {
            if (typeof university === 'object' && university !== null) {
              return (
                <div className="col-span-4" key={university.id || index}>
                  <UniversityCard doc={university} />
                </div>
              )
            }

            return null
          })}
        </div>
      </div>
    </div>
  )
}
