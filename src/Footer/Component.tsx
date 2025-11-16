import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'
import { Mail, Linkedin, Twitter, Facebook } from 'lucide-react'

import type { Footer } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Main Footer Content */}
      <div className="container max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">U</span>
              </div>
              <span className="font-bold text-lg">Study With Usman</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your complete education hub for university admissions, scholarships, and test preparation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Quick Links</h3>
            <nav className="flex flex-col gap-3">
              <Link href="/" className="text-gray-400 hover:text-white transition text-sm">
                Home
              </Link>
              <Link href="/universities" className="text-gray-400 hover:text-white transition text-sm">
                Universities
              </Link>
              <Link href="/scholarships" className="text-gray-400 hover:text-white transition text-sm">
                Scholarships
              </Link>
              <Link href="/admissions" className="text-gray-400 hover:text-white transition text-sm">
                Admissions
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Resources</h3>
            <nav className="flex flex-col gap-3">
              <Link href="/test-prep" className="text-gray-400 hover:text-white transition text-sm">
                Test Prep
              </Link>
              <Link href="/blog" className="text-gray-400 hover:text-white transition text-sm">
                Blog
              </Link>
              <Link href="/search" className="text-gray-400 hover:text-white transition text-sm">
                Search
              </Link>
              <Link href="/admin" className="text-gray-400 hover:text-white transition text-sm">
                Admin
              </Link>
            </nav>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">Connect</h3>
            <div className="flex gap-3 mb-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-blue-400 rounded-lg flex items-center justify-center transition"
                title="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition"
                title="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@studywithusman.com"
                className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-lg flex items-center justify-center transition"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm">contact@studywithusman.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            <p>© {currentYear} Study With Usman. All rights reserved.</p>
            <p className="text-xs mt-1">Building the future of education, one student at a time.</p>
          </div>

          <div className="flex items-center gap-4">
            <ThemeSelector />
            <nav className="flex gap-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition">
                Privacy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Terms
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                Sitemap
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* Gradient Bottom Accent */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
    </footer>
  )
}
