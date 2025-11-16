'use client'

import React, { useState } from 'react'
import { Menu, X, Search } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  
  const defaultNavItems = [
    { label: 'Home', href: '/' },
    { label: 'Universities', href: '/universities' },
    { label: 'Scholarships', href: '/scholarships' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Test Prep', href: '/test-prep' },
    { label: 'Blog', href: '/blog' },
  ]

  const navItems = data?.navItems && data.navItems.length > 0 
    ? data.navItems 
    : defaultNavItems.map(item => ({ link: item }))

  const isActive = (href: string) => pathname === href

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-1">
            {(navItems as any[]).map((item, i) => {
          // Normalize possible shapes from Payload globals or our defaults.
          // Payload global `navItems` entries are typically { link: { url, label } }
          // Our default items are { label, href } and we also accept { href }.
          const linkObj = item?.link ?? item
          const rawHref = linkObj?.url ?? linkObj?.href ?? linkObj?.value ?? linkObj?.slug ?? item?.href
          // Ensure Link always receives a string (never undefined). Fall back to '/'.
          const href = typeof rawHref === 'string' && rawHref.length > 0 ? rawHref : '/'
          const label = linkObj?.label ?? item?.label ?? href

          return (
            <Link
              key={i}
              href={href}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive(href)
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {label}
            </Link>
          )
        })}

        {/* Search Icon */}
        <Link
          href="/search"
          className="ml-2 p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
          title="Search"
        >
          <Search className="w-5 h-5" />
        </Link>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center gap-2">
        <Link
          href="/search"
          className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
        >
          <Search className="w-5 h-5" />
        </Link>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-xl">
          <div className="container max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2">
            {(navItems as any[]).map((item, i) => {
              const href = item.link?.url || item.href
              const label = item.link?.label || item.label
              
              return (
                <Link
                  key={i}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(href)
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}
