import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Command, Sun, Moon, Monitor, Menu, X, Home, FileText, Image as ImageIcon,
  QrCode, Wrench, Terminal, Shield, WifiOff, User, BookOpen,
} from 'lucide-react'
import { CommandPalette } from './CommandPalette'
import { getTheme, setTheme, type ThemeMode } from '@/lib/storage'
import { cn } from '@/lib/utils'
import { PwaInstall } from './PwaInstall'

const NAV = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/category/pdf', label: 'PDF', icon: FileText },
  { to: '/category/image', label: 'Image', icon: ImageIcon },
  { to: '/category/qr', label: 'QR', icon: QrCode },
  { to: '/category/dev', label: 'Dev', icon: Terminal },
  { to: '/category/utility', label: 'Tools', icon: Wrench },
  { to: '/blog', label: 'Blog', icon: BookOpen },
  { to: '/about', label: 'About', icon: User },
]

export function Layout() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setThemeState] = useState<ThemeMode>(getTheme())
  const location = useLocation()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => { setMenuOpen(false); window.scrollTo({ top: 0 }) }, [location.pathname])

  const cycleTheme = () => {
    const next: ThemeMode = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'
    setTheme(next); setThemeState(next)
  }
  const refreshTheme = useCallback(() => setThemeState(getTheme()), [])

  return (
    <div className="min-h-dvh flex flex-col">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-4 focus:left-4 focus:bg-brand-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:font-semibold focus:shadow-lg">
        Skip to content
      </a>
      {/* Top nav */}
      <header className="sticky top-0 z-50 glass border-b border-ink-200/50 dark:border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 h-[4.5rem] flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5 font-display font-extrabold text-xl shrink-0 focus-ring rounded-xl">
            <img src="/ilike2pdf-logo.png" width="40" height="40" className="h-10 w-10 rounded-xl object-contain shadow-md" alt="iLike2PDF Logo" />
            <span className="tracking-tight">iLike<span className="gradient-text">2PDF</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5 ml-6">
            {NAV.map((n) => (
              <NavLink
                key={n.to} to={n.to} end={n.end}
                className={({ isActive }) => cn(
                  'px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5',
                  n.to === '/about'
                    ? 'gradient-text'
                    : isActive ? 'bg-brand-500/12 text-brand-600 dark:text-brand-300 shadow-inner-glow dark:shadow-inner-glow-dark' : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
                )}
              >
                <n.icon className="h-4 w-4" />{n.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={() => setPaletteOpen(true)}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-ink-200 dark:border-white/10 bg-white/60 dark:bg-ink-850/60 px-3.5 py-2 text-sm text-ink-500 hover:border-brand-400 hover:text-ink-700 dark:hover:text-ink-200 transition focus-ring shadow-sm"
              aria-label="Open command palette"
            >
              <Command className="h-3.5 w-3.5" /> <span className="font-medium">Search</span>
              <kbd className="text-[11px] font-semibold px-1.5 py-0.5 rounded-md bg-ink-100 dark:bg-ink-800">Ctrl+K</kbd>
            </button>
            <button onClick={() => setPaletteOpen(true)} className="sm:hidden btn-ghost btn-sm !p-2" aria-label="Search">
              <Command className="h-5 w-5" />
            </button>
            <button onClick={cycleTheme} className="btn-ghost btn-sm !p-2" aria-label={`Theme: ${theme}`}>
              {theme === 'dark' ? <Moon className="h-5 w-5" /> : theme === 'system' ? <Monitor className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            <Link to="/about" className="sm:hidden gradient-text text-sm font-bold px-2 py-1 rounded-lg">
              About
            </Link>
            <a href="https://github.com/CodingWithDodamani" target="_blank" rel="noreferrer" className="hidden sm:flex btn-ghost btn-sm !p-2" aria-label="GitHub">
              <svg width="20" height="20" viewBox="0 0 256 250" fill="currentColor"><path d="M128.001 0C57.317 0 0 57.307 0 128.001c0 56.554 36.676 104.535 87.535 121.46c6.397 1.185 8.746-2.777 8.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61 7.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902 19.621 13.19 19.621 13.19c11.417 19.568 29.945 13.911 37.249 10.64c1.149-8.272 4.466-13.92 8.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975 5-25.394 13.188-34.358c-1.329-3.224-5.71-16.242 1.24-33.874c0 0 10.749-3.44 35.21 13.121c10.21-2.836 21.16-4.258 32.038-4.307c10.878.049 21.837 1.47 32.066 4.307c24.431-16.56 35.165-13.12 35.165-13.12c6.967 17.63 2.584 30.65 1.255 33.873c8.207 8.964 13.173 20.383 13.173 34.358c0 49.163-29.944 59.988-58.447 63.157c4.591 3.972 8.682 11.762 8.682 23.704c0 17.126-.148 30.91-.148 35.126c0 3.407 2.304 7.398 8.792 6.14C219.37 232.5 256 184.537 256 128.002C256 57.307 198.691 0 128.001 0"/></svg>
            </a>
            <Link to="/category/pdf" className="hidden lg:inline-flex btn-primary btn-sm">Get started</Link>
            <button onClick={() => setMenuOpen((o) => !o)} className="md:hidden btn-ghost btn-sm !p-2" aria-label="Menu" aria-expanded={menuOpen}>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-ink-200/50 dark:border-white/10"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="px-4 py-3 grid gap-1">
                {NAV.map((n) => (
                  <NavLink key={n.to} to={n.to} end={n.end}
                    className={({ isActive }) => cn('px-3 py-3 rounded-lg text-sm font-medium flex items-center gap-2', isActive ? 'bg-brand-500/12 text-brand-600 dark:text-brand-300' : 'hover:bg-ink-100 dark:hover:bg-ink-800')}>
                    <n.icon className="h-4 w-4" />{n.label}
                  </NavLink>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1 pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 glass-strong border-t border-ink-200/60 dark:border-white/10 pb-[env(safe-area-inset-bottom)]" aria-label="Mobile navigation">
        <div className="grid grid-cols-6">
          {NAV.filter((n) => n.to !== '/about' && n.to !== '/blog').map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end}
              className={({ isActive }) => cn('flex flex-col items-center gap-0 py-2 text-[10px] font-medium transition focus-ring rounded-lg min-h-[44px] justify-center', isActive ? 'text-brand-500' : 'text-ink-500 dark:text-ink-400')}>
              {({ isActive }) => (<><n.icon className={cn('h-4 w-4', isActive && 'scale-110')} />{n.label}</>)}
            </NavLink>
          ))}
        </div>
      </nav>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} onThemeChange={refreshTheme} />
      <PwaInstall />
    </div>
  )
}

function Footer() {
  const cols = [
    { title: 'PDF', links: [['Merge PDF', '/tool/merge-pdf'], ['Split PDF', '/tool/split-pdf'], ['Compress PDF', '/tool/compress-pdf'], ['Image to PDF', '/tool/image-to-pdf']] },
    { title: 'Image', links: [['Resize', '/tool/resize-image'], ['Compress', '/tool/compress-image'], ['Convert', '/tool/convert-image'], ['Crop', '/tool/crop-image']] },
    { title: 'Product', links: [['About', '/about'], ['Blog', '/blog'], ['FAQ', '/faq'], ['Changelog', '/changelog'], ['Shortcuts', '/shortcuts']] },
    { title: 'Legal', links: [['Privacy', '/privacy'], ['Terms', '/terms'], ['Disclaimer', '/disclaimer'], ['Cookie Policy', '/cookie-policy'], ['Accessibility', '/accessibility'], ['Licenses', '/licenses']] },
  ]
  return (
    <footer className="relative border-t border-ink-200/60 dark:border-white/[0.06] mt-16 overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
      <div aria-hidden className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="relative section py-14">
        <div className="grid gap-10 md:grid-cols-6">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 font-display font-extrabold text-xl">
              <img src="/ilike2pdf-logo.png" width="40" height="40" className="h-10 w-10 rounded-xl object-contain shadow" alt="iLike2PDF Logo" />
              iLike<span className="gradient-text">2PDF</span>
            </Link>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-4 max-w-xs leading-relaxed">
               Free document tools that run entirely in your browser. Zero uploads. Zero tracking. Works offline.
              </p>
            <div className="flex items-center gap-2 mt-5">
              <span className="badge"><Shield className="h-3 w-3" /> 100% private</span>
              <span className="badge"><WifiOff className="h-3 w-3" /> Installable</span>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <a href="https://github.com/CodingWithDodamani" target="_blank" rel="noreferrer" className="text-ink-400 hover:text-brand-500 transition" aria-label="GitHub">
                <svg width="20" height="20" viewBox="0 0 256 250" fill="currentColor"><path d="M128.001 0C57.317 0 0 57.307 0 128.001c0 56.554 36.676 104.535 87.535 121.46c6.397 1.185 8.746-2.777 8.746-6.158c0-3.052-.12-13.135-.174-23.83c-35.61 7.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902 19.621 13.19 19.621 13.19c11.417 19.568 29.945 13.911 37.249 10.64c1.149-8.272 4.466-13.92 8.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975 5-25.394 13.188-34.358c-1.329-3.224-5.71-16.242 1.24-33.874c0 0 10.749-3.44 35.21 13.121c10.21-2.836 21.16-4.258 32.038-4.307c10.878.049 21.837 1.47 32.066 4.307c24.431-16.56 35.165-13.12 35.165-13.12c6.967 17.63 2.584 30.65 1.255 33.873c8.207 8.964 13.173 20.383 13.173 34.358c0 49.163-29.944 59.988-58.447 63.157c4.591 3.972 8.682 11.762 8.682 23.704c0 17.126-.148 30.91-.148 35.126c0 3.407 2.304 7.398 8.792 6.14C219.37 232.5 256 184.537 256 128.002C256 57.307 198.691 0 128.001 0"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/halludodamani/" target="_blank" rel="noreferrer" className="text-ink-400 hover:text-brand-500 transition" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor"><path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4c-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.91 39.91 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186zM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009s9.851-22.014 22.008-22.016c12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97zM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453"/></svg>
              </a>
              <a href="https://www.instagram.com/royal_hudga_hallu777/" target="_blank" rel="noreferrer" className="text-ink-400 hover:text-brand-500 transition" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor"><path d="M128 23.064c34.177 0 38.225.13 51.722.745c12.48.57 19.258 2.655 23.769 4.408c5.974 2.322 10.238 5.096 14.717 9.575s7.253 8.743 9.575 14.717c1.753 4.511 3.838 11.289 4.408 23.768c.615 13.498.745 17.546.745 51.723s-.13 38.226-.745 51.723c-.57 12.48-2.655 19.257-4.408 23.768c-2.322 5.974-5.096 10.239-9.575 14.718s-8.743 7.253-14.717 9.574c-4.511 1.753-11.289 3.839-23.769 4.408c-13.495.616-17.543.746-51.722.746s-38.228-.13-51.723-.746c-12.48-.57-19.257-2.655-23.768-4.408c-5.974-2.321-10.239-5.095-14.718-9.574c-4.479-4.48-7.253-8.744-9.574-14.718c-1.753-4.51-3.839-11.288-4.408-23.768c-.616-13.497-.746-17.545-.746-51.723s.13-38.225.746-51.722c.57-12.48 2.655-19.258 4.408-23.769c2.321-5.974 5.095-10.238 9.574-14.717c4.48-4.48 8.744-7.253 14.718-9.575c4.51-1.753 11.288-3.838 23.768-4.408c13.497-.615 17.545-.745 51.723-.745M128 0C93.237 0 88.878.147 75.226.77c-13.625.622-22.93 2.786-31.071 5.95c-8.418 3.271-15.556 7.648-22.672 14.764S9.991 35.738 6.72 44.155C3.555 52.297 1.392 61.602.77 75.226C.147 88.878 0 93.237 0 128s.147 39.122.77 52.774c.622 13.625 2.785 22.93 5.95 31.071c3.27 8.417 7.647 15.556 14.763 22.672s14.254 11.492 22.672 14.763c8.142 3.165 17.446 5.328 31.07 5.95c13.653.623 18.012.77 52.775.77s39.122-.147 52.774-.77c13.624-.622 22.929-2.785 31.07-5.95c8.418-3.27 15.556-7.647 22.672-14.763s11.493-14.254 14.764-22.672c3.164-8.142 5.328-17.446 5.95-31.07c.623-13.653.77-18.012.77-52.775s-.147-39.122-.77-52.774c-.622-13.624-2.786-22.929-5.95-31.07c-3.271-8.418-7.648-15.556-14.764-22.672S220.262 9.99 211.845 6.72c-8.142-3.164-17.447-5.328-31.071-5.95C167.122.147 162.763 0 128 0m0 62.27c-36.302 0-65.73 29.43-65.73 65.73s29.428 65.73 65.73 65.73c36.301 0 65.73-29.428 65.73-65.73c0-36.301-29.429-65.73-65.73-65.73m0 108.397c-23.564 0-42.667-19.103-42.667-42.667S104.436 85.333 128 85.333s42.667 19.103 42.667 42.667s-19.103 42.667-42.667 42.667m83.686-110.994c0 8.484-6.876 15.36-15.36 15.36s-15.36-6.876-15.36-15.36s6.877-15.36 15.36-15.36s15.36 6.877 15.36 15.36"/></svg>
              </a>
              <a href="https://www.youtube.com/@Dodamanicraftschannel" target="_blank" rel="noreferrer" className="text-ink-400 hover:text-brand-500 transition" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 256 180" fill="currentColor"><path d="M250.346 28.075A32.18 32.18 0 0 0 227.69 5.418C207.824 0 127.87 0 127.87 0S47.912.164 28.046 5.582A32.18 32.18 0 0 0 5.39 28.24c-6.009 35.298-8.34 89.084.165 122.97a32.18 32.18 0 0 0 22.656 22.657c19.866 5.418 99.822 5.418 99.822 5.418s79.955 0 99.82-5.418a32.18 32.18 0 0 0 22.657-22.657c6.338-35.348 8.291-89.1-.164-123.134"/><path d="m102.421 128.06l66.328-38.418l-66.328-38.418z"/></svg>
              </a>
              <a href="https://www.pinterest.com/dodamanihallu75/" target="_blank" rel="noreferrer" className="text-ink-400 hover:text-brand-500 transition" aria-label="Pinterest">
                <svg width="20" height="20" viewBox="0 0 256 256" fill="currentColor"><path d="M0 128.002c0 52.414 31.518 97.442 76.619 117.239c-.36-8.938-.064-19.668 2.228-29.393c2.461-10.391 16.47-69.748 16.47-69.748s-4.089-8.173-4.089-20.252c0-18.969 10.994-33.136 24.686-33.136c11.643 0 17.268 8.745 17.268 19.217c0 11.704-7.465 29.211-11.304 45.426c-3.207 13.578 6.808 24.653 20.203 24.653c24.252 0 40.586-31.149 40.586-68.055c0-28.054-18.895-49.052-53.262-49.052c-38.828 0-63.017 28.956-63.017 61.3c0 11.152 3.288 19.016 8.438 25.106c2.368 2.797 2.697 3.922 1.84 7.134c-.614 2.355-2.024 8.025-2.608 10.272c-.852 3.242-3.479 4.401-6.409 3.204c-17.884-7.301-26.213-26.886-26.213-48.902c0-36.361 30.666-79.961 91.482-79.961c48.87 0 81.035 35.364 81.035 73.325c0 50.213-27.916 87.726-69.066 87.726c-13.819 0-26.818-7.47-31.271-15.955c0 0-7.431 29.492-9.005 35.187c-2.714 9.869-8.026 19.733-12.883 27.421a127.9 127.9 0 0 0 36.277 5.249c70.684 0 127.996-57.309 127.996-128.005C256.001 57.309 198.689 0 128.005 0C57.314 0 0 57.309 0 128.002"/></svg>
              </a>
            </div>
          </div>
          {cols.map((c) => (
              <div key={c.title}>
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-ink-400 mb-4">{c.title}</h3>
                <ul className="space-y-2.5">
                  {c.links.map(([label, to]) => (
                    <li key={to}><Link to={to} className="text-sm text-ink-600 dark:text-ink-300 hover:text-brand-500 transition-colors">{label}</Link></li>
                  ))}
                </ul>
              </div>
          ))}
        </div>
        <div className="mt-12 pt-7 border-t border-ink-200/60 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-500">
          <p>© {new Date().getFullYear()} iLike2PDF. All rights reserved by Hallu Dodamani.</p>
          <p className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-emerald-500" /> Your files never leave your device.</p>
        </div>
      </div>
    </footer>
  )
}


