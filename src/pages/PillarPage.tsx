import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ChevronDown, ArrowUpRight, ArrowRight } from 'lucide-react'
import { FileText, Image, QrCode, Terminal, Wrench } from 'lucide-react'
import { PILLAR_PAGES } from '@/lib/pillarPages'
import { getTool, CATEGORY_META } from '@/lib/tools'
import { ToolCard } from '@/components/ToolCard'
import { AdSense } from '@/components/AdSense'

const HOSTNAME = 'https://ilike2pdf.vercel.app'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText, Image, QrCode, Terminal, Wrench,
}

export default function PillarPage() {
  const { slug } = useParams()
  const pillar = slug ? PILLAR_PAGES[slug] : undefined
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  if (!pillar) return <Navigate to="/" replace />

  const category = CATEGORY_META[pillar.category]
  const tools = pillar.toolSlugs.map(s => getTool(s)).filter(Boolean)

  const Icon = ICONS[pillar.icon] ?? FileText

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: category?.label ?? pillar.category, to: `/category/${pillar.category}` },
    { label: pillar.h1 },
  ]

  return (
    <>
      <Helmet>
        <title>{pillar.metaTitle}</title>
        <meta name="description" content={pillar.metaDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${HOSTNAME}/${pillar.slug}`} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pillar.metaTitle} />
        <meta property="og:description" content={pillar.metaDescription} />
        <meta property="og:url" content={`${HOSTNAME}/${pillar.slug}`} />
        <meta property="og:site_name" content="iLike2PDF" />
        <meta property="og:image" content={`${HOSTNAME}/og-image.png`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pillar.metaTitle} />
        <meta name="twitter:description" content={pillar.metaDescription} />
        <meta name="twitter:image" content={`${HOSTNAME}/og-image.png`} />
        <meta name="keywords" content={pillar.keywords.join(', ')} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: pillar.metaTitle,
          description: pillar.metaDescription,
          url: `${HOSTNAME}/${pillar.slug}`,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: tools.map((t, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: `${HOSTNAME}/tool/${t!.slug}`,
              name: t!.name,
            })),
          },
        }) }} />
        {pillar.faq.length > 0 && (
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: pillar.faq.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }) }} />
        )}
      </Helmet>

      <div className="relative">
        {/* Hero */}
        <section className="relative grain">
          <div className="absolute inset-0 bg-mesh opacity-50 dark:opacity-80" aria-hidden />
          <div aria-hidden className="absolute inset-0 bg-grid-light dark:bg-grid-dark bg-grid [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,#000_30%,transparent_100%)]" />
          <div className="relative section pt-10 pb-8 text-center">
            <span className={`relative inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${pillar.gradient} text-white shadow-glow-sm`}>
              <span className="absolute inset-0 rounded-2xl bg-shine opacity-30" aria-hidden />
              <Icon className="relative h-7 w-7" />
            </span>

            {/* Breadcrumbs */}
            <nav className="flex items-center justify-center gap-1.5 mt-4 text-xs text-ink-400" aria-label="Breadcrumb">
              {breadcrumbs.map((b, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <span>/</span>}
                  {b.to ? (
                    <Link to={b.to} className="hover:text-brand-500 transition">{b.label}</Link>
                  ) : (
                    <span className="text-ink-600 dark:text-ink-300 font-medium">{b.label}</span>
                  )}
                </span>
              ))}
            </nav>

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight mt-3">{pillar.h1}</h1>
            <p className="text-ink-500 dark:text-ink-400 mt-2 max-w-2xl mx-auto text-sm leading-relaxed">{pillar.intro}</p>
          </div>
        </section>

        {/* AdSense: compliant — pillar/guide page has substantial publisher content: hero with breadcrumbs, full tools grid, multi-section article guide, FAQ accordion, related tools, and CTA */}
        <AdSense slot="0000000002" format="auto" />

        {/* Tools Grid */}
        <section className="section py-10">
          <h2 className="text-xl font-bold mb-6">All {category?.label ?? pillar.category} Tools</h2>
          <div className="grid gap-3 sm:grid-cols-2 tl:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
            {tools.map((t, i) => t && <ToolCard key={t.slug} tool={t} index={i} />)}
          </div>
        </section>

        {/* Article Content */}
        <section className="section py-10 max-w-3xl">
          <h2 className="text-2xl font-bold mb-6">Complete Guide to {category?.label ?? pillar.category} Tools</h2>
          {pillar.sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="mb-10"
            >
              <h3 className="text-lg font-bold mb-3">{section.heading}</h3>
              {section.content.map((p, j) => (
                <p key={j} className="text-ink-600 dark:text-ink-300 leading-relaxed mb-3">{p}</p>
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
            </motion.div>
          ))}
        </section>

        {/* FAQ Section */}
        {pillar.faq.length > 0 && (
          <section className="section py-10 max-w-3xl">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {pillar.faq.map((f, i) => (
                <div key={i} className="card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left"
                    aria-expanded={openFaq === i}
                  >
                    <span className="font-semibold text-sm pr-4">{f.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-ink-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4">
                      <p className="text-sm text-ink-500 dark:text-ink-400 leading-relaxed">{f.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="section py-10 text-center">
          <Link
            to={`/category/${pillar.category}`}
            className="inline-flex items-center gap-2 btn-primary"
          >
            Browse All {category?.label ?? pillar.category} Tools <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {/* Related tools */}
        <section className="section py-10">
          <h2 className="text-xl font-bold mb-6">Related Tools</h2>
          <div className="grid gap-3 sm:grid-cols-2 tl:grid-cols-3 lg:grid-cols-4">
            {tools.slice(0, 4).map((t) => t && (
              <Link
                key={t.slug}
                to={`/tool/${t.slug}`}
                className="card p-4 hover:border-brand-500/50 transition group"
              >
                <div className="flex items-start gap-3">
                  <div className={`grid place-items-center h-10 w-10 rounded-xl bg-gradient-to-br ${pillar.gradient} text-white shadow-glow-sm shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm group-hover:text-brand-500 transition">{t.name}</h3>
                    <p className="text-xs text-ink-400 mt-1 line-clamp-2">{t.short}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-300 group-hover:text-brand-500 transition mt-3" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
