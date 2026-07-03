import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    adsbygoogle?: unknown[]
  }
}

interface AdSenseProps {
  slot: string
  format?: string
  className?: string
  style?: React.CSSProperties
}

let scriptLoaded = false

function loadAdSenseScript() {
  if (scriptLoaded || typeof document === 'undefined') return
  if (document.querySelector('script[data-adsbygoogle]')) {
    scriptLoaded = true
    return
  }
  const script = document.createElement('script')
  script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
  script.async = true
  script.setAttribute('data-adsbygoogle', '')
  document.head.appendChild(script)
  scriptLoaded = true
}

export function AdSense({ slot, format = 'auto', className = '', style }: AdSenseProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    loadAdSenseScript()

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
    <div ref={containerRef} className={`my-6 ${className}`} style={style}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
