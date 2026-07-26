import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, ChevronDown, Shield, WifiOff, CheckCircle2, Lightbulb, BookOpen } from 'lucide-react'
import type { ToolDef } from '@/lib/types'
import { CATEGORY_META } from '@/lib/tools'
import { AdSense } from './AdSense'

export function ToolShell({ tool, children }: { tool: ToolDef; children: React.ReactNode }) {
  const Icon = tool.icon
  const meta = CATEGORY_META[tool.category]
  const faq = tool.faq
  const whatItDoes = tool.whatItDoes
  const howToUse = tool.howToUse
  const tips = tool.tips
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const hasSubstantiveContent = Boolean(
    whatItDoes ||
    (howToUse && howToUse.length > 0) ||
    (tips && tips.length > 0) ||
    (faq && faq.length > 0)
  )

  return (
    <div className="mx-auto max-w-4xl px-5 sm:px-6 pt-5 pb-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-[11px] text-ink-500 mb-3" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3 text-ink-400" aria-hidden />
        <Link to={`/category/${tool.category}`} className="hover:text-brand-500 transition-colors">{meta.label}</Link>
        <ChevronRight className="h-3 w-3 text-ink-400" aria-hidden />
        <span className="text-ink-700 dark:text-ink-300 font-medium" aria-current="page">{tool.name}</span>
      </nav>

      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${meta.gradient} text-white shrink-0`}>
            <Icon className="h-4 w-4" />
          </div>
          <h1 className="font-display text-lg sm:text-xl font-extrabold tracking-tight">{tool.name}</h1>
        </div>
        <div className="flex items-center gap-1.5">
          {tool.offline === false && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/15 rounded-full px-2 py-0.5 shrink-0">
              <WifiOff className="h-3 w-3" /> Needs Internet
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 rounded-full px-2 py-0.5 shrink-0">
            <Shield className="h-3 w-3" /> 100% Private
          </span>
        </div>
      </div>

      <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed mb-6">{tool.description}</p>

      {/* Main Tool UI Widget */}
      <main className="mb-10 flex justify-center">
        <div className="w-full max-w-4xl">
          {children}
        </div>
      </main>

      {/* Substantive Publisher Content Section */}
      {hasSubstantiveContent && (
        <>
          <article className="mt-12 space-y-8 pt-8 border-t border-ink-200/60 dark:border-white/10 text-ink-700 dark:text-ink-200">
            {whatItDoes && (
              <section>
                <h2 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-brand-500" /> What is {tool.name}?
                </h2>
                <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed">{whatItDoes}</p>
              </section>
            )}

            {howToUse && howToUse.length > 0 && (
              <section>
                <h2 className="font-display text-lg font-bold mb-3 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" /> How to use {tool.name}
                </h2>
                <ol className="grid gap-2.5 text-sm">
                  {howToUse.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-ink-50/70 dark:bg-ink-850/60 border border-ink-200/40 dark:border-white/5">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-400 text-xs font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <span className="text-ink-600 dark:text-ink-300 leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {tips && tips.length > 0 && (
              <section className="card p-4 bg-amber-500/5 border-amber-500/20">
                <h3 className="font-display text-sm font-bold mb-2 text-amber-700 dark:text-amber-400 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-500" /> Tips for Best Results
                </h3>
                <ul className="space-y-1.5 text-xs text-ink-600 dark:text-ink-300">
                  {tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-500">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {faq && faq.length > 0 && (
              <section>
                <h2 className="font-display text-lg font-bold mb-2 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-brand-500" /> Frequently Asked Questions
                </h2>
                <dl className="space-y-4">
                  {faq.map((item) => (
                    <div key={item.question}>
                      <dt className="font-medium text-ink-600 dark:text-ink-300">{item.question}</dt>
                      <dd className="text-sm text-ink-500 dark:text-ink-400">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </article>

          {/* AdSense: Compliant placement — rendered ONLY below substantial text content */}
          <div className="my-10 text-center">
            <AdSense slot="YOUR_AD_SLOT_HERE" format="auto" label="Advertisement" className="my-4" />
          </div>
        </>
      )}
    </div>
  )
}