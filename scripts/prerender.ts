import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { TOOLS, CATEGORY_META } from '../src/lib/tools.js'
import { BLOG_POSTS } from '../src/lib/blog.js'
import { PILLAR_PAGES } from '../src/lib/pillarPages.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = resolve(__filename, '..')
const DIST = resolve(__dirname, '../dist')
const HOSTNAME = 'https://ilike2pdf.vercel.app'

interface RouteInfo {
  route: string
  title: string
  description: string
  heading?: string
  contentHtml?: string
  jsonLd?: object[]
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildRoutes(): RouteInfo[] {
  const routes: RouteInfo[] = []

  // 1. Static Pages
  const staticPages: Record<string, { title: string; sub: string; desc: string }> = {
    '/about': { title: 'About iLike2PDF', sub: 'A free, private, browser-first document toolkit.', desc: 'Learn about iLike2PDF — a free, private, browser-first document toolkit with 100+ tools that run entirely in your browser.' },
    '/privacy': { title: 'Privacy Policy', sub: 'How iLike2PDF handles your data.', desc: 'iLike2PDF privacy policy — we collect no data, no files are uploaded, no tracking. Your files never leave your device.' },
    '/terms': { title: 'Terms of Use', sub: 'The simple rules for using iLike2PDF.', desc: 'Terms of use for iLike2PDF — free, open-source document tools provided as-is without warranty.' },
    '/contact': { title: 'Contact', sub: 'Questions, feedback or bug reports — reach out.', desc: 'Contact the iLike2PDF team — report bugs, request features, or ask questions via GitHub or email.' },
    '/faq': { title: 'Frequently Asked Questions', sub: 'Everything you might wonder about iLike2PDF.', desc: 'iLike2PDF FAQ — answers about file privacy, offline use, file size limits, password removal, and browser support.' },
    '/changelog': { title: 'Changelog', sub: 'What’s new and what’s coming.', desc: 'iLike2PDF changelog — track new features, improvements, and releases.' },
    '/shortcuts': { title: 'Keyboard Shortcuts', sub: 'Work faster with the keyboard.', desc: 'iLike2PDF keyboard shortcuts — Ctrl/Cmd+K for command palette, Esc to close dialogs.' },
    '/accessibility': { title: 'Accessibility', sub: 'Our commitment to WCAG 2.2 AA.', desc: 'iLike2PDF accessibility statement — WCAG 2.2 AA compliant, keyboard operable.' },
    '/offline-guide': { title: 'Offline Guide', sub: 'Use every tool with no connection.', desc: 'iLike2PDF offline guide — install the PWA and use document tools without an internet connection.' },
    '/pwa-install': { title: 'Install iLike2PDF', sub: 'Add iLike2PDF to your device like a native app.', desc: 'Install iLike2PDF as a Progressive Web App on desktop, iOS, or Android.' },
    '/licenses': { title: 'Open-Source Licenses', sub: 'The libraries that power iLike2PDF.', desc: 'iLike2PDF open-source licenses — MIT, Apache-2.0, ISC licenses for core libraries.' },
    '/disclaimer': { title: 'Disclaimer', sub: 'Important legal information.', desc: 'iLike2PDF disclaimer — tools are provided as-is for utility purposes.' },
    '/cookie-policy': { title: 'Cookie Policy', sub: 'Local storage and caching details.', desc: 'iLike2PDF cookie policy — we use localStorage for preferences and service worker caching.' },
  }

  for (const [r, p] of Object.entries(staticPages)) {
    routes.push({
      route: r,
      title: `${p.title} — iLike2PDF`,
      description: p.desc,
      heading: p.title,
      contentHtml: `<p>${escapeHtml(p.sub)}</p><p>${escapeHtml(p.desc)}</p>`,
    })
  }

  // 2. Categories
  for (const [cat, meta] of Object.entries(CATEGORY_META)) {
    const catTools = TOOLS.filter((t) => t.category === cat)
    const title = `${meta.label} Tools — iLike2PDF`
    const description = `${meta.description} Browse ${catTools.length} free browser-based ${meta.label.toLowerCase()} tools. No uploads, no tracking.`
    
    let toolsListHtml = `<h2>Available ${escapeHtml(meta.label)} Tools</h2><ul>`
    catTools.forEach((t) => {
      toolsListHtml += `<li><strong><a href="/tool/${t.slug}">${escapeHtml(t.name)}</a></strong>: ${escapeHtml(t.description)}</li>`
    })
    toolsListHtml += `</ul>`

    routes.push({
      route: `/category/${cat}`,
      title,
      description,
      heading: `${meta.label} Tools`,
      contentHtml: `<p>${escapeHtml(meta.description)}</p>${toolsListHtml}`,
    })
  }

  // 3. Tool Pages
  for (const tool of TOOLS) {
    const url = `${HOSTNAME}/tool/${tool.slug}`
    const title = `${tool.name} — iLike2PDF`
    const description = `${tool.description} Free, private, browser-based tool — no uploads, no tracking.`

    let contentHtml = `<p>${escapeHtml(tool.description)}</p>`

    if (tool.whatItDoes) {
      contentHtml += `<h2>What is ${escapeHtml(tool.name)}?</h2><p>${escapeHtml(tool.whatItDoes)}</p>`
    }

    if (tool.howToUse && tool.howToUse.length > 0) {
      contentHtml += `<h2>How to use ${escapeHtml(tool.name)}</h2><ol>`
      tool.howToUse.forEach((step) => {
        contentHtml += `<li>${escapeHtml(step)}</li>`
      })
      contentHtml += `</ol>`
    }

    if (tool.tips && tool.tips.length > 0) {
      contentHtml += `<h2>Tips for Best Results</h2><ul>`
      tool.tips.forEach((tip) => {
        contentHtml += `<li>${escapeHtml(tip)}</li>`
      })
      contentHtml += `</ul>`
    }

    if (tool.faq && tool.faq.length > 0) {
      contentHtml += `<h2>Frequently Asked Questions</h2><dl>`
      tool.faq.forEach((f) => {
        contentHtml += `<dt><strong>${escapeHtml(f.q)}</strong></dt><dd>${escapeHtml(f.a)}</dd>`
      })
      contentHtml += `</dl>`
    }

    const jsonLd: object[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: tool.name,
        url,
        description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web Browser',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    ]

    if (tool.faq && tool.faq.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: tool.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })
    }

    if (tool.howToUse && tool.howToUse.length > 0) {
      jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: `How to use ${tool.name}`,
        description: tool.description,
        step: tool.howToUse.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          text: s,
        })),
      })
    }

    routes.push({
      route: `/tool/${tool.slug}`,
      title,
      description,
      heading: tool.name,
      contentHtml,
      jsonLd,
    })
  }

  // 4. Blog List & Articles
  routes.push({
    route: '/blog',
    title: 'Blog — iLike2PDF',
    description: 'Guides, tutorials and articles about PDF tools, document security, image processing and online privacy.',
    heading: 'iLike2PDF Blog',
    contentHtml: `<p>Guides, tutorials and articles about document tools, security and privacy.</p><ul>` +
      BLOG_POSTS.map((p) => `<li><a href="/blog/${p.slug}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.description)}</li>`).join('') +
      `</ul>`,
  })

  for (const post of BLOG_POSTS) {
    let articleHtml = `<p>${escapeHtml(post.description)}</p>`
    post.sections.forEach((sec) => {
      articleHtml += `<h2>${escapeHtml(sec.heading)}</h2>`
      sec.content.forEach((p) => { articleHtml += `<p>${escapeHtml(p)}</p>` })
      if (sec.list) {
        articleHtml += `<ul>`
        sec.list.forEach((li) => { articleHtml += `<li>${escapeHtml(li)}</li>` })
        articleHtml += `</ul>`
      }
    })

    routes.push({
      route: `/blog/${post.slug}`,
      title: `${post.title} — iLike2PDF Blog`,
      description: post.description,
      heading: post.title,
      contentHtml: articleHtml,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          author: { '@type': 'Organization', name: 'iLike2PDF' },
        },
      ],
    })
  }

  // 5. Pillar Pages
  for (const [slug, p] of Object.entries(PILLAR_PAGES)) {
    let pillarHtml = `<p>${escapeHtml(p.intro)}</p>`
    p.sections.forEach((sec) => {
      pillarHtml += `<h2>${escapeHtml(sec.heading)}</h2>`
      sec.content.forEach((paragraph) => { pillarHtml += `<p>${escapeHtml(paragraph)}</p>` })
    })

    routes.push({
      route: `/guides/${slug}`,
      title: p.metaTitle,
      description: p.metaDescription,
      heading: p.h1,
      contentHtml: pillarHtml,
    })
  }

  return routes
}

function prerender() {
  const templatePath = resolve(DIST, 'index.html')
  if (!existsSync(templatePath)) {
    console.error('dist/index.html not found! Run vite build first.')
    process.exit(1)
  }

  const baseHtml = readFileSync(templatePath, 'utf-8')
  const routes = buildRoutes()

  console.log(`Pre-rendering ${routes.length} static routes for AdSense compliance...`)

  let successCount = 0

  for (const info of routes) {
    const fullUrl = `${HOSTNAME}${info.route}`

    // Replace Title
    let html = baseHtml.replace(
      /<title>.*?<\/title>/i,
      `<title>${escapeHtml(info.title)}</title>`
    )

    // Replace Description Meta Tag
    html = html.replace(
      /<meta name="description" content=".*?" \/>/i,
      `<meta name="description" content="${escapeHtml(info.description)}" />`
    )

    // Replace Canonical Link
    html = html.replace(
      /<link rel="canonical" href=".*?" \/>/i,
      `<link rel="canonical" href="${fullUrl}" />`
    )

    // Replace OG Title & Description
    html = html.replace(
      /<meta property="og:title" content=".*?" \/>/i,
      `<meta property="og:title" content="${escapeHtml(info.title)}" />`
    ).replace(
      /<meta property="og:description" content=".*?" \/>/i,
      `<meta property="og:description" content="${escapeHtml(info.description)}" />`
    ).replace(
      /<meta property="og:url" content=".*?" \/>/i,
      `<meta property="og:url" content="${fullUrl}" />`
    )

    // Inject JSON-LD Schema
    let jsonLdScripts = ''
    if (info.jsonLd) {
      info.jsonLd.forEach((schema) => {
        jsonLdScripts += `\n    <script type="application/ld+json">${JSON.stringify(schema)}</script>`
      })
    }

    if (jsonLdScripts) {
      html = html.replace('</head>', `${jsonLdScripts}\n  </head>`)
    }

    // Inject Crawlable Pre-rendered Content into <div id="root">
    const prerenderedBody = `
      <div id="root">
        <header style="max-width: 900px; margin: 0 auto; padding: 20px;">
          <nav><a href="/">Home</a> | <a href="/category/pdf">PDF Tools</a> | <a href="/category/image">Image Tools</a> | <a href="/about">About</a> | <a href="/faq">FAQ</a></nav>
          <h1>${escapeHtml(info.heading ?? info.title)}</h1>
        </header>
        <main style="max-width: 900px; margin: 0 auto; padding: 20px;">
          ${info.contentHtml ?? ''}
        </main>
      </div>`

    html = html.replace('<div id="root"></div>', prerenderedBody)

    // Write file to target directory
    const relPath = info.route === '/' ? '' : info.route.replace(/^\//, '')
    const targetDir = resolve(DIST, relPath)
    mkdirSync(targetDir, { recursive: true })
    writeFileSync(resolve(targetDir, 'index.html'), html, 'utf-8')
    successCount++
  }

  console.log(`Pre-rendering finished: successfully generated ${successCount} static HTML routes in dist/`)
}

prerender()
