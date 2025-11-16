'use client'

import React, { useState } from 'react'
import Link from 'next/link'

export type CompareUniversity = {
  id?: string | null
  slug: string
  name: string
  location?: string | null
  programs?: Array<{ program: string }>
}

export const UniversityComparison: React.FC<{ universities: CompareUniversity[] }> = ({
  universities,
}) => {
  const [selectedUnis, setSelectedUnis] = useState<string[]>([])

  const handleSelect = (slug: string) => {
    setSelectedUnis((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug)
      } else if (prev.length < 3) {
        return [...prev, slug]
      } else {
        return [prev[1], prev[2], slug]
      }
    })
  }

  const compareData = universities.filter((u) => selectedUnis.includes(u.slug))

  return (
    <div className="container py-12">
      <h2 className="text-3xl font-bold mb-8">Compare Universities</h2>

      {/* Selection */}
      <div className="mb-8">
        <p className="text-sm text-muted mb-4">Select up to 3 universities to compare</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {universities.map((uni) => (
            <button
              key={uni.slug}
              onClick={() => handleSelect(uni.slug)}
              className={`p-3 rounded-lg border-2 transition ${
                selectedUnis.includes(uni.slug)
                  ? 'border-primary bg-blue-50 dark:bg-blue-950'
                  : 'border-gray-300 hover:border-primary'
              }`}
            >
              <div className="font-medium text-sm text-left">{uni.name}</div>
              <div className="text-xs text-muted">{uni.location}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      {compareData.length > 0 && (
        <div className="overflow-x-auto border rounded-lg">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-900">
                <th className="p-4 text-left font-bold">Criteria</th>
                {compareData.map((uni) => (
                  <th key={uni.slug} className="p-4 text-center font-bold">
                    <Link href={`/universities/${uni.slug}`} className="text-primary hover:underline">
                      {uni.name}
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t">
                <td className="p-4 font-medium">Location</td>
                {compareData.map((uni) => (
                  <td key={uni.slug} className="p-4 text-center">
                    {uni.location || 'N/A'}
                  </td>
                ))}
              </tr>
              <tr className="border-t">
                <td className="p-4 font-medium">Programs</td>
                {compareData.map((uni) => (
                  <td key={uni.slug} className="p-4">
                    <ul className="text-sm space-y-1">
                      {uni.programs?.slice(0, 3).map((p, idx) => (
                        <li key={idx}>• {p.program}</li>
                      ))}
                      {uni.programs && uni.programs.length > 3 && (
                        <li className="text-muted">+{uni.programs.length - 3} more</li>
                      )}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr className="border-t">
                <td className="p-4 font-medium">Action</td>
                {compareData.map((uni) => (
                  <td key={uni.slug} className="p-4 text-center">
                    <Link
                      href={`/universities/${uni.slug}`}
                      className="text-primary hover:underline font-medium"
                    >
                      View Details
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {selectedUnis.length === 0 && (
        <div className="text-center py-12 text-muted">
          <p>Select universities to compare them side-by-side</p>
        </div>
      )}
    </div>
  )
}
