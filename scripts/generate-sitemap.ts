import { SitemapStream, streamToPromise } from 'sitemap'
import { createWriteStream } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = resolve(__filename, '..')

const HOSTNAME = 'https://ilike2pdf.vercel.app'

// All tool slugs from src/lib/tools.ts (keep in sync)
const TOOL_SLUGS = [
  'image-to-pdf', 'pdf-to-image', 'compress-pdf', 'merge-pdf', 'split-pdf', 'rotate-pdf',
  'watermark-pdf', 'sign-pdf', 'pdf-to-text', 'organize-pdf', 'markdown-to-pdf', 'compare-pdf',
  'unlock-pdf', 'protect-pdf', 'extract-images', 'delete-pages', 'page-numbers', 'extract-pages',
  'pdf-metadata', 'pdf-page-size', 'pdf-crop', 'pdf-bookmarks', 'pdf-annotate', 'pdf-to-word',
  'pdf-compress-advanced',
  'resize-image', 'compress-image', 'convert-image', 'crop-image', 'passport-photo',
  'image-to-base64', 'remove-background', 'watermark-image', 'color-picker',
  'image-metadata', 'collage-maker', 'image-exif-editor', 'meme-generator', 'image-compress-batch',
  'background-remover', 'image-upscaler', 'heic-converter', 'color-palette', 'photo-to-sketch',
  'image-border', 'image-ocr', 'favicon-generator',
  'qr-generator', 'qr-scanner', 'qr-batch', 'qr-customizer', 'barcode-generator',
  'wifi-qr', 'vcard-qr', 'qr-to-pdf', 'qr-scanner-enhanced',
  'file-size', 'document-size', 'base64', 'text-counter', 'hash-generator', 'age-calculator',
  'text-to-speech', 'currency-converter', 'unit-converter', 'json-formatter', 'password-generator',
  'timestamp-converter', 'base-converter', 'lorem-ipsum', 'markdown-preview', 'color-converter',
  'regex-tester', 'uuid-generator', 'dice-roller', 'random-number', 'tip-calculator',
  'bmi-calculator', 'loan-calculator', 'roman-numeral', 'scientific-calculator', 'text-diff',
  'csv-viewer', 'css-gradient-generator', 'box-shadow-generator', 'svg-to-png', 'json-csv',
  'stopwatch', 'cron-generator', 'currency-chart', 'color-blindness', 'text-to-handwriting',
  'heatmap-generator',
  'signature-maker', 'increase-image-size', 'social-media-resizer', 'face-blur', 'resize-to-specific',
]

const POPULAR_SLUGS = new Set([
  'image-to-pdf', 'pdf-to-image', 'compress-pdf', 'merge-pdf', 'split-pdf', 'rotate-pdf',
  'watermark-pdf', 'sign-pdf', 'pdf-to-text', 'organize-pdf', 'markdown-to-pdf', 'compare-pdf',
  'unlock-pdf', 'protect-pdf', 'extract-images', 'delete-pages', 'page-numbers', 'extract-pages',
  'pdf-metadata', 'pdf-page-size', 'pdf-crop', 'pdf-bookmarks', 'pdf-annotate', 'pdf-to-word',
  'resize-image', 'compress-image', 'convert-image', 'crop-image', 'passport-photo',
  'image-to-base64', 'remove-background', 'watermark-image', 'color-picker',
  'image-metadata', 'collage-maker', 'background-remover',
  'qr-generator', 'qr-scanner', 'qr-batch', 'qr-customizer',
  'currency-converter', 'unit-converter', 'json-formatter', 'password-generator',
  'timestamp-converter', 'base-converter', 'json-csv',
])

// Blog posts with dates for lastmod (keep in sync with src/lib/blog.ts)
const BLOG_POSTS = [
  { slug: 'how-to-protect-pdf-with-password', date: '2026-07-01' },
  { slug: 'why-client-side-processing-matters', date: '2026-06-28' },
  { slug: 'how-to-compress-pdf-without-losing-quality', date: '2026-06-25' },
  { slug: 'guide-to-merging-multiple-pdfs', date: '2026-06-22' },
  { slug: 'how-to-extract-text-from-pdf', date: '2026-06-19' },
  { slug: 'image-compression-best-practices', date: '2026-06-16' },
  { slug: 'converting-images-to-pdf-guide', date: '2026-06-13' },
  { slug: 'how-qr-codes-work', date: '2026-06-10' },
  { slug: 'understanding-file-formats', date: '2026-06-07' },
  { slug: 'create-passport-photos-at-home', date: '2026-06-04' },
  { slug: 'online-document-security', date: '2026-06-01' },
  { slug: 'how-to-split-pdf', date: '2026-05-28' },
  { slug: 'color-conversion-explained', date: '2026-05-25' },
  { slug: 'how-to-add-watermarks', date: '2026-05-22' },
  { slug: 'why-offline-tools-beat-cloud-uploads', date: '2026-05-19' },
]

// Pillar pages (guides) - use a reasonable recent date
const PILLAR_PAGES = [
  { slug: 'pdf-tools', lastmod: '2026-07-15' },
  { slug: 'image-tools', lastmod: '2026-07-15' },
  { slug: 'qr-tools', lastmod: '2026-07-15' },
  { slug: 'developer-tools', lastmod: '2026-07-15' },
  { slug: 'online-tools', lastmod: '2026-07-15' },
]

async function generateSitemap() {
  const smStream = new SitemapStream({ hostname: HOSTNAME })
  const writeStream = createWriteStream(resolve(__dirname, '../dist/sitemap.xml'))

  smStream.pipe(writeStream)

  // Static routes with lastmod
  const today = new Date().toISOString().split('T')[0]
  const staticRoutes = [
    { url: '/', changefreq: 'daily', priority: 1.0, lastmod: today },
    { url: '/category/pdf', priority: 0.9, lastmod: today },
    { url: '/category/image', priority: 0.9, lastmod: today },
    { url: '/category/qr', priority: 0.9, lastmod: today },
    { url: '/category/utility', priority: 0.9, lastmod: today },
    { url: '/category/dev', priority: 0.9, lastmod: today },
    { url: '/about', priority: 0.7, lastmod: '2026-07-01' },
    { url: '/privacy', priority: 0.7, lastmod: '2026-07-01' },
    { url: '/terms', priority: 0.7, lastmod: '2026-07-01' },
    { url: '/contact', priority: 0.7, lastmod: '2026-07-01' },
    { url: '/faq', priority: 0.8, lastmod: '2026-07-01' },
    { url: '/changelog', priority: 0.6, lastmod: today },
    { url: '/release-notes', priority: 0.6, lastmod: today },
    { url: '/shortcuts', priority: 0.5, lastmod: '2026-07-01' },
    { url: '/accessibility', priority: 0.5, lastmod: '2026-07-01' },
    { url: '/offline-guide', priority: 0.5, lastmod: '2026-07-01' },
    { url: '/pwa-install', priority: 0.5, lastmod: '2026-07-01' },
    { url: '/licenses', priority: 0.5, lastmod: '2026-07-01' },
    { url: '/disclaimer', priority: 0.6, lastmod: '2026-07-01' },
    { url: '/cookie-policy', priority: 0.6, lastmod: '2026-07-01' },
  ]

  staticRoutes.forEach((route) => smStream.write(route))

  // Tool routes
  TOOL_SLUGS.forEach((slug) => {
    smStream.write({
      url: `/tool/${slug}`,
      priority: POPULAR_SLUGS.has(slug) ? 0.85 : 0.75,
      changefreq: 'monthly',
      lastmod: today,
    })
  })

  // Blog routes with lastmod from actual post dates
  smStream.write({ url: '/blog', priority: 0.8, changefreq: 'weekly', lastmod: today })
  BLOG_POSTS.forEach((post) => {
    smStream.write({
      url: `/blog/${post.slug}`,
      priority: 0.75,
      changefreq: 'monthly',
      lastmod: post.date,
    })
  })

  // Pillar/guide routes with lastmod
  PILLAR_PAGES.forEach((page) => {
    smStream.write({
      url: `/guides/${page.slug}`,
      priority: 0.85,
      changefreq: 'monthly',
      lastmod: page.lastmod,
    })
  })

  smStream.end()
  await streamToPromise(smStream)
  console.log('sitemap.xml generated at dist/sitemap.xml')
}

generateSitemap().catch(console.error)
