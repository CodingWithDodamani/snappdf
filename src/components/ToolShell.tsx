import { Link } from 'react-router-dom'
import { ChevronRight, Shield, WifiOff } from 'lucide-react'
import type { ToolDef } from '@/lib/types'
import { CATEGORY_META } from '@/lib/tools'
import { AdSense } from './AdSense'

export function ToolShell({ tool, children }: { tool: ToolDef; children: React.ReactNode }) {
  const Icon = tool.icon
  const meta = CATEGORY_META[tool.category]
  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pt-5 pb-8">
      <nav className="flex items-center gap-1.5 text-[11px] text-ink-500 mb-3" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-brand-500 transition-colors">Home</Link>
        <ChevronRight className="h-3 w-3 text-ink-400" aria-hidden />
        <Link to={`/category/${tool.category}`} className="hover:text-brand-500 transition-colors">{meta.label}</Link>
        <ChevronRight className="h-3 w-3 text-ink-400" aria-hidden />
        <span className="text-ink-700 dark:text-ink-300 font-medium" aria-current="page">{tool.name}</span>
      </nav>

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

      <p className="text-xs text-ink-500 dark:text-ink-400 leading-relaxed mb-4">{tool.description}</p>

      <AdSense slot="0000000002" format="728x90" label="Advertisement" className="mb-5" />

      <div className="lg:grid lg:grid-cols-[300px_1fr_300px] lg:gap-5">
        <aside className="hidden lg:block" aria-label="Advertisement">
          <div className="sticky top-24">
            <AdSense slot="0000000005" format="auto" label="Advertisement" />
          </div>
        </aside>

        <div className="min-w-0 flex justify-center">
          <div className="w-full max-w-4xl">
            {children}
          </div>
        </div>

        <aside className="hidden lg:block" aria-label="Advertisement">
          <div className="sticky top-24">
            <AdSense slot="0000000006" format="auto" label="Advertisement" />
          </div>
        </aside>
      </div>
    </div>
  )
}
