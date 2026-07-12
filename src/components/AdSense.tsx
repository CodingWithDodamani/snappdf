import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

interface AdSenseProps {
  slot: string
  format?: string
  label?: string
  className?: string
  style?: React.CSSProperties
}

/**
 * AdSense ad unit component.
 *
 * The AdSense library script is loaded lazily — only when this component
 * mounts on a page with substantial publisher content.  This ensures no
 * ad request is ever made on 404, error, loading, or navigation-only
 * screens, keeping the site compliant with AdSense Program Policies
 * ("Google-served ads on screens without publisher-content").
 */

const AD_CLIENT = 'ca-pub-3810237107815743'
const SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`

let scriptLoaded = false
let scriptLoading = false
const resolvers: (() => void)[] = []

function ensureAdSenseScript(): Promise<void> {
  if (scriptLoaded) return Promise.resolve()
  if (scriptLoading) {
    return new Promise((resolve) => {
      resolvers.push(resolve)
    })
  }
  scriptLoading = true
  return new Promise((resolve) => {
    resolvers.push(resolve)

    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.crossOrigin = 'anonymous'
    script.onload = () => {
      scriptLoaded = true
      scriptLoading = false
      while (resolvers.length > 0) {
        resolvers.shift()?.()
      }
    }
    script.onerror = () => {
      scriptLoading = false
      // Resolve anyway to avoid blocking execution for waiting components
      while (resolvers.length > 0) {
        resolvers.shift()?.()
      }
    }
    document.head.appendChild(script)
  })
}

export function AdSense({ slot, format = 'auto', label, className = '', style }: AdSenseProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let cancelled = false

    ensureAdSenseScript().then(() => {
      if (cancelled || !containerRef.current || !window.adsbygoogle) return
      try {
        ;(window.adsbygoogle as unknown[]).push({})
      } catch {
        // AdSense not ready yet
      }
    })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div ref={containerRef} className={className} style={style}>
      {label && (
        <p className="text-[10px] text-ink-400 dark:text-ink-500 text-center mb-1 uppercase tracking-wider font-medium">
          {label}
        </p>
      )}
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
