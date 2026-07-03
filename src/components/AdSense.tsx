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

export function AdSense({ slot, format = 'auto', label, className = '', style }: AdSenseProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!containerRef.current || !window.adsbygoogle) return
      try {
        ;(window.adsbygoogle as unknown[]).push({})
      } catch {
        // AdSense not ready yet
      }
    }, 200)

    return () => clearTimeout(timer)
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
        data-ad-client="ca-pub-3810237107815743"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
