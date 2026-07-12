import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'
import { BLOG_POSTS, BLOG_CATEGORIES, type BlogCategory } from '@/lib/blog'
import { AdSense } from '@/components/AdSense'

const HOSTNAME = 'https://ilike2pdf.vercel.app'

const CATEGORY_COLORS: Record<BlogCategory, string> = {
  privacy: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  security: 'bg-red-500/10 text-red-600 dark:text-red-400',
  tutorials: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  guides: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
}

export default function BlogList() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'all'>('all')

  const posts = useMemo(() => {
    if (activeCategory === 'all') return BLOG_POSTS
    return BLOG_POSTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <>
      <Helmet>
        <title>Blog — iLike2PDF</title>
        <meta name="description" content="Guides, tutorials and articles about PDF tools, document security, image processing and online privacy. Learn how to use iLike2PDF effectively." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${HOSTNAME}/blog`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Blog — iLike2PDF" />
        <meta property="og:description" content="Guides, tutorials and articles about PDF tools, document security, image processing and online privacy." />
        <meta property="og:url" content={`${HOSTNAME}/blog`} />
        <meta property="og:site_name" content="iLike2PDF" />
        <meta property="og:image" content={`${HOSTNAME}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Blog — iLike2PDF" />
        <meta name="twitter:description" content="Guides, tutorials and articles about PDF tools, document security, image processing and online privacy." />
        <meta name="twitter:image" content={`${HOSTNAME}/og-image.png`} />
      </Helmet>
      <div className="mx-auto max-w-5xl px-5 sm:px-6 py-14">
        <header className="mb-10">
          <div className="flex items-center gap-4 mb-3">
            <span className="relative grid h-14 w-14 place-items-center rounded-3xl bg-gradient-to-br from-brand-600 to-accent-500 text-white shadow-glow-sm">
              <span className="absolute inset-0 rounded-3xl bg-shine opacity-30" aria-hidden />
              <BookOpen className="relative h-7 w-7" />
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">Blog</h1>
          </div>
          <p className="text-ink-500 dark:text-ink-400">
            Guides, tutorials and articles about document tools, security and privacy.
          </p>
        </header>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
              activeCategory === 'all'
                ? 'bg-brand-500 text-white'
                : 'bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-200 dark:hover:bg-ink-700'
            }`}
          >
            All ({BLOG_POSTS.length})
          </button>
          {BLOG_CATEGORIES.map((cat) => {
            const count = BLOG_POSTS.filter((p) => p.category === cat.key).length
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activeCategory === cat.key
                    ? 'bg-brand-500 text-white'
                    : 'bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300 hover:bg-ink-200 dark:hover:bg-ink-700'
                }`}
              >
                {cat.label} ({count})
              </button>
            )
          })}
        </div>

        {/* AdSense: compliant — blog listing page with category filters and article cards constitutes substantial publisher content */}
        {posts.length > 0 && <AdSense slot="0000000004" format="auto" />}

        {/* Article Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {posts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link
                to={`/blog/${post.slug}`}
                className="card group block p-6 h-full hover:border-brand-500/50 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold ${CATEGORY_COLORS[post.category]}`}>
                    {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
                  </span>
                  {post.relatedTool && (
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-semibold bg-ink-100 dark:bg-ink-800 text-ink-500">
                      {post.relatedToolLabel}
                    </span>
                  )}
                </div>
                <h2 className="font-bold text-lg mb-2 group-hover:text-brand-500 transition leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-ink-500 dark:text-ink-400 mb-4 line-clamp-2">
                  {post.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3 text-xs text-ink-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink-400 group-hover:text-brand-500 group-hover:translate-x-1 transition" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-20">
            <BookOpen className="h-12 w-12 text-ink-300 mx-auto mb-4" />
            <p className="text-ink-500">No articles in this category yet.</p>
          </div>
        )}
      </div>
    </>
  )
}
