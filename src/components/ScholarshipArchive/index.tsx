import { cn } from '@/utilities/ui'
import React from 'react'

import { ScholarshipCard } from '@/components/ScholarshipCard'
import type { Media } from '@/payload-types'

export type ScholarshipArchiveProps = {
  scholarships: Array<{
    id?: string | null
    slug: string
    title: string
    country?: string | null
    deadline?: string | null
  }>
}

export const ScholarshipArchive: React.FC<ScholarshipArchiveProps> = (props) => {
  const { scholarships } = props

  return (
    <div className={cn('container')}>
      <div>
        <div className="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-12 gap-y-4 gap-x-4 lg:gap-y-8 lg:gap-x-8 xl:gap-x-8">
          {scholarships?.map((scholarship, index) => {
            if (typeof scholarship === 'object' && scholarship !== null) {
              return (
                <div className="col-span-4" key={scholarship.id || index}>
                  <ScholarshipCard doc={scholarship} />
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
