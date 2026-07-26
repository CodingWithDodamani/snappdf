import { useMemo } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { getBlogPost, BLOG_POSTS } from '@/lib/blog'
import { AdSense } from '@/components/AdSense'

const HOSTNAME = 'https://ilike2pdf.vercel.app'

export default function BlogArticle() {
  const { slug } = useParams()
  const post = slug ? getBlogPost(slug) : undefined

  const adjacentPosts = useMemo(() => {
    if (!post) return { prev: null, next: null }
    const idx = BLOG_POSTS.findIndex((p) => p.slug === post.slug)
    return {
      prev: idx > 0 ? BLOG_POSTS[idx - 1] : null,
      next: idx < BLOG_POSTS.length - 1 ? BLOG_POSTS[idx + 1] : null,
    }
  }, [post])

  if (!post) return <Navigate to="/blog" replace />

  const url = `${HOSTNAME}/blog/${post.slug}`

  return (
    <>
      <Helmet>
        <title>{post.title} — iLike2PDF Blog</title>
        <meta name="description" content={post.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={`${post.title} — iLike2PDF Blog`} />
        <meta property="og:description" content={post.description} />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content="iLike2PDF" />
        <meta property="og:image" content={`${HOSTNAME}/og-image.png`} />
        <meta property="article:published_time" content={post.date} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${post.title} — iLike2PDF Blog`} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={`${HOSTNAME}/og-image.png`} />
        {post.keywords && post.keywords.length > 0 && (
          <meta name="keywords" content={post.keywords.join(', ')} />
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          image: `${HOSTNAME}/og-image.png`,
          author: { '@type': 'Organization', name: 'iLike2PDF' },
          publisher: { '@type': 'Organization', name: 'iLike2PDF', logo: { '@type': 'ImageObject', url: `${HOSTNAME}/ilike2pdf-logo.webp` } },
          mainEntityOfPage: url,
        }) }} />
      </Helmet>
      <div className="mx-auto max-w-3xl px-5 sm:px-6 py-14">
        {/* Back link */}
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-brand-500 transition mb-6">
          <ArrowLeft className="h-4 w-4" /> All articles
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-300">
              {post.category.charAt(0).toUpperCase() + post.category.slice(1)}
            </span>
            <span className="flex items-center gap-1 text-xs text-ink-400">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1 text-xs text-ink-400">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-lg text-ink-500 dark:text-ink-400 leading-relaxed">
            {post.description}
          </p>
          <div className="flex items-center gap-2 mt-3 text-xs text-ink-400">
            <span className="font-medium text-ink-600 dark:text-ink-300">By iLike2PDF Team</span>
            <span>·</span>
            <span>Last updated {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </header>

        {/* Key Takeaway */}
        {post.sections.length > 0 && post.sections[0].content.length > 0 && (
          <div className="card p-5 mb-10 border-brand-500/30 bg-brand-500/5">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">Key Takeaway</p>
            <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">{post.sections[0].content[0]}</p>
          </div>
        )}

        {/* Table of Contents (desktop) */}
        <nav className="hidden lg:block card p-5 mb-10">
          <h2 className="text-sm font-bold uppercase tracking-wider text-ink-400 mb-3">Table of Contents</h2>
          <ul className="space-y-1.5">
            {post.sections.map((section, i) => (
              <li key={i}>
                <a
                  href={`#section-${i}`}
                  className="text-sm text-ink-600 dark:text-ink-300 hover:text-brand-500 transition"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Related Tool CTA */}
        {post.relatedTool && (
          <div className="card p-5 mb-10 border-brand-500/30 bg-brand-500/5">
            <p className="text-sm text-ink-500 mb-2">Try it yourself with:</p>
            <Link
              to={`/tool/${post.relatedTool}`}
              className="inline-flex items-center gap-2 font-semibold text-brand-600 dark:text-brand-300 hover:underline"
            >
              {post.relatedToolLabel} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}

        {/* Article Content */}
        <article className="space-y-10">
          {post.sections.map((section, i) => (
            <motion.section
              key={i}
              id={`section-${i}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <h2 className="text-xl font-bold mb-3">{section.heading}</h2>
              {section.content.map((paragraph, j) => (
                <p key={j} className="text-ink-600 dark:text-ink-300 leading-relaxed mb-3">
                  {paragraph}
                </p>
              ))}
              {section.list && (
                <ul className="space-y-2 mt-3">
                  {section.list.map((item, k) => (
                    <li key={k} className="flex gap-2 text-ink-600 dark:text-ink-300">
                      <span className="text-brand-500 mt-1.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.section>
          ))}
        </article>

        {/* AdSense: compliant — blog article page has substantial publisher content: full article with header, key takeaway, table of contents, multi-section body, and adjacent post navigation */}
        <AdSense slot="0000000003" format="auto" />

        {/* Adjacent Posts */}
        <div className="flex items-center justify-between gap-4 mt-12 pt-8 border-t border-ink-200/60 dark:border-white/[0.06]">
          {adjacentPosts.prev ? (
            <Link
              to={`/blog/${adjacentPosts.prev.slug}`}
              className="group flex items-center gap-2 text-sm text-ink-500 hover:text-brand-500 transition"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition" />
              <span className="hidden sm:inline">{adjacentPosts.prev.title}</span>
              <span className="sm:hidden">Previous</span>
            </Link>
          ) : <div />}
          {adjacentPosts.next ? (
            <Link
              to={`/blog/${adjacentPosts.next.slug}`}
              className="group flex items-center gap-2 text-sm text-ink-500 hover:text-brand-500 transition"
            >
              <span className="hidden sm:inline">{adjacentPosts.next.title}</span>
              <span className="sm:hidden">Next</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </Link>
          ) : <div />}
        </div>
      </div>
    </>
  )
}
