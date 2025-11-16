import type { Metadata } from 'next'
import Image from 'next/image'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import Link from 'next/link'

import { UniversityCard } from '@/components/UniversityCard'
import { ScholarshipCard } from '@/components/ScholarshipCard'
import { Card } from '@/components/Card'

export const metadata: Metadata = {
  title: 'Study With Usman - Education Hub | Guides • Scholarships • Universities',
  description:
    'Your complete education hub. Explore university guides, discover scholarships, prepare for tests, and get admission tips. All in one place.',
  openGraph: {
    title: 'Study With Usman - Education Hub',
    description:
      'Guides, scholarships, test prep, and university comparisons for Pakistani students',
    type: 'website',
    url: 'https://studywithusman.com',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
  },
}

async function getHomeData() {
  try {
    const payload = await getPayload({ config: configPromise })

    const [universities, scholarships, posts] = await Promise.all([
      payload.find({
        collection: 'universities',
        limit: 3,
        depth: 1,
        select: {
          name: true,
          slug: true,
          location: true,
          programs: true,
          featuredImage: true,
        },
      }),
      payload.find({
        collection: 'scholarships',
        limit: 4,
        depth: 1,
        select: {
          title: true,
          slug: true,
          country: true,
          deadline: true,
        },
      }),
      payload.find({
        collection: 'posts',
        limit: 3,
        depth: 1,
        select: {
          title: true,
          slug: true,
          categories: true,
          meta: true,
        },
      }),
    ])

    return {
      universities: universities || { docs: [], totalDocs: 0 },
      scholarships: scholarships || { docs: [], totalDocs: 0 },
      posts: posts || { docs: [], totalDocs: 0 },
    }
  } catch (error) {
    console.error('Error fetching home data:', error)
    return {
      universities: { docs: [], totalDocs: 0 },
      scholarships: { docs: [], totalDocs: 0 },
      posts: { docs: [], totalDocs: 0 },
    }
  }
}

export default async function HomePage() {
  const { universities, scholarships, posts } = await getHomeData()

  return (
    
    <div className="min-h-screen">
      {/* Hero Section - Modern Redesign */}
      <section className="relative bg-gradient-to-br from-white via-slate-50 to-blue-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950 text-gray-900 dark:text-white overflow-hidden">
        {/* Background gradient blobs - animated */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
          <div
            className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
            style={{ animationDelay: '0.5s' }}
          ></div>
        </div>

        <div className="container max-w-7xl mx-auto relative z-10 py-16 md:py-28 px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content - Text */}
            <div>
              <div className="inline-block mb-6">
                <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-semibold">
                  Welcome to Your Future 🎓
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
                Study With{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Usman
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-lg">
                Your complete education hub for university admissions, scholarships, test preparation, and career
                guidance. All in one place.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/universities"
                  className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition transform hover:scale-105 active:scale-95"
                >
                  Explore Universities →
                </Link>
                <Link
                  href="/scholarships"
                  className="inline-flex items-center justify-center border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition"
                >
                  Find Scholarships
                </Link>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <div className="text-3xl font-bold text-blue-600">{universities.totalDocs || 50}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Universities</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600">{scholarships.totalDocs || 200}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Scholarships</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">{posts.totalDocs || 100}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Guides</div>
                </div>
              </div>
            </div>

            {/* Right Image - Hero Visual */}
            <div className="relative">
              <div className="relative">
                {/* Decorative rings */}
                <div className="absolute inset-0 rounded-2xl border-2 border-blue-600/20 transform scale-105"></div>
                <div className="absolute inset-0 rounded-2xl border-2 border-purple-600/20 transform scale-110"></div>
                {/* Hero Image */}
                <Image
                  src="/students-studying-together-in-modern-library-with.jpg"
                  alt="Students studying and learning"
                  className="w-full h-auto rounded-2xl object-cover shadow-2xl"
                  width={600}
                  height={400}
                  priority
                />
              

                {/* Overlay card with stat */}
                <div className="absolute -bottom-8 -right-8 bg-white dark:bg-gray-900 shadow-xl rounded-xl p-6 max-w-xs border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-2xl">
                      📈
                    </div>
                    <div>
                      <div className="font-semibold text-lg text-gray-900 dark:text-white">50K+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Students Helped</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="bg-gradient-to-r from-gray-50 to-blue-50/50 dark:from-gray-900 dark:to-gray-800 py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <QuickStatItem number={universities?.totalDocs || 50} label="Top Universities" icon="🏫" />
            <QuickStatItem number={scholarships?.totalDocs || 200} label="Active Scholarships" icon="💸" />
            <QuickStatItem number={posts?.totalDocs || 100} label="Expert Guides" icon="📚" />
            <QuickStatItem number="100%" label="Free Content" icon="🎁" />
          </div>
        </div>
      </section>

      {/* Hot Universities Section */}
      {universities.docs && universities.docs.length > 0 && (
        <section className="py-20">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="mb-12">
              <span className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-bold mb-4">
                TOP UNIVERSITIES
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
                Explore Top Universities
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
                Discover Pakistan&apos;s leading universities with detailed profiles, admission criteria, and program
                information.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {universities.docs.map((university) => (
                <UniversityCard key={university.slug} doc={university} />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/universities"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition"
              >
                View All Universities →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Hot Scholarships Section */}
      {scholarships.docs && scholarships.docs.length > 0 && (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50/30 dark:from-gray-900 dark:to-gray-800">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="mb-12">
              <span className="inline-block px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full text-sm font-bold mb-4">
                ACTIVE OPPORTUNITIES
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">Hot Scholarships</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
                Don&apos;t miss out! Find and apply to active scholarships from around the world.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {scholarships.docs.map((scholarship) => (
                <ScholarshipCard key={scholarship.slug} doc={scholarship} />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/scholarships"
                className="inline-block bg-purple-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-purple-700 transition"
              >
                Explore All Scholarships →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Guides Section */}
      {posts.docs && posts.docs.length > 0 && (
        <section className="py-20">
          <div className="container max-w-7xl mx-auto px-4">
            <div className="mb-12">
              <span className="inline-block px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-bold mb-4">
                EXPERT CONTENT
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">Featured Guides</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
                Learn from comprehensive guides on admissions, test prep, and career planning.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {posts.docs.map((post) => (
                <Card key={post.slug} doc={post} relationTo="posts" showCategories />
              ))}
            </div>

            <div className="text-center">
              <Link
                href="/blog"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition"
              >
                Read More Guides →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Key Features Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white dark:from-gray-900 dark:to-gray-800">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">Why Choose Us?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🎯"
              title="Complete Information"
              description="Everything you need about universities, scholarships, and test preparation in one place."
            />
            <FeatureCard
              icon="📖"
              title="Expert Guides"
              description="Step-by-step guides written by education experts to help you succeed."
            />
            <FeatureCard
              icon="🚀"
              title="Up-to-Date Content"
              description="Latest scholarship deadlines, admission requirements, and opportunity alerts."
            />
            <FeatureCard
              icon="💰"
              title="100% Free"
              description="No hidden costs. All content and tools are completely free to access."
            />
            <FeatureCard
              icon="📱"
              title="Mobile Friendly"
              description="Access everything from your phone, tablet, or computer anytime, anywhere."
            />
            <FeatureCard
              icon="🎓"
              title="Community Driven"
              description="Join thousands of students using our platform to achieve their goals."
            />
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section className="py-20">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <CTACard
              icon="📚"
              title="Admission Tips"
              description="Learn how to successfully apply to Pakistani universities"
              href="/admissions"
              color="blue"
            />
            <CTACard
              icon="✍️"
              title="Test Prep"
              description="Master entry tests with expert strategies and resources"
              href="/test-prep"
              color="purple"
            />
            <CTACard
              icon="💼"
              title="Career Guide"
              description="Plan your educational and career journey"
              href="/blog"
              color="green"
            />
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-lg mb-8 opacity-90">
              Subscribe to get latest scholarships, tips, and exclusive guides delivered to your inbox.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-opacity-90 transition"
            >
              Subscribe Now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

function QuickStatItem({
  number,
  label,
  icon,
}: {
  number: string | number
  label: string
  icon?: string
}) {
  return (
    <div className="text-center py-4">
      {icon && <div className="text-4xl mb-3">{icon}</div>}
      <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
        {number}
      </div>
      <div className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string
  title: string
  description: string
}) {
  return (
    <div className="text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-3">
        {title}
      </h3>
      <p className="text-gray-200">
        {description}
      </p>
    </div>
  )
}

function CTACard({
  icon,
  title,
  description,
  href,
  color,
}: {
  icon: string
  title: string
  description: string
  href: string
  color: 'blue' | 'purple' | 'green'
}) {
  const colorClasses = {
    blue: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300',
    purple:
      'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300',
    green:
      'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300',
  }

  const buttonClasses = {
    blue: 'bg-blue-600 hover:bg-blue-700 text-white',
    purple: 'bg-purple-600 hover:bg-purple-700 text-white',
    green: 'bg-green-600 hover:bg-green-700 text-white',
  }

  return (
    <Link href={href}>
      <div
        className={`border-2 rounded-xl p-8 transition hover:shadow-lg cursor-pointer ${colorClasses[color]}`}
      >
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-2xl font-bold mb-3">{title}</h3>
        <p className="mb-6 opacity-90">{description}</p>
        <button className={`w-full py-3 rounded-lg font-semibold transition ${buttonClasses[color]}`}>
          Learn More →
        </button>
      </div>
    </Link>
  )
}
