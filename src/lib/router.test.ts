import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('./pdf', () => ({
  inspectPdf: vi.fn(),
}))

vi.mock('./utils', () => ({
  fileToArrayBuffer: vi.fn(),
  fileToImage: vi.fn(),
}))

import { detectBestTools } from './router'
import { inspectPdf } from './pdf'
import { fileToArrayBuffer, fileToImage } from './utils'

const mockInspectPdf = vi.mocked(inspectPdf)
const mockFileToArrayBuffer = vi.mocked(fileToArrayBuffer)
const mockFileToImage = vi.mocked(fileToImage)

function makeFile(name: string, type: string): File {
  return new File(['dummy'], name, { type })
}

describe('detectBestTools', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('suggests PDF tools for PDF files', async () => {
    const file = makeFile('test.pdf', 'application/pdf')
    mockFileToArrayBuffer.mockResolvedValue(new ArrayBuffer(0))
    mockInspectPdf.mockResolvedValue({ pageCount: 5, encrypted: false })

    const suggestions = await detectBestTools(file)
    const slugs = suggestions.map((s) => s.tool.slug)

    expect(slugs).toContain('compress-pdf')
    expect(slugs).toContain('split-pdf')
    expect(slugs).toContain('merge-pdf')
    expect(slugs).toContain('pdf-to-image')
  })

  it('suggests unlock-pdf for encrypted PDFs', async () => {
    const file = makeFile('locked.pdf', 'application/pdf')
    mockFileToArrayBuffer.mockResolvedValue(new ArrayBuffer(0))
    mockInspectPdf.mockResolvedValue({ pageCount: 0, encrypted: true })

    const suggestions = await detectBestTools(file)
    const slugs = suggestions.map((s) => s.tool.slug)

    expect(slugs).toContain('unlock-pdf')
    expect(slugs).toContain('protect-pdf')
  })

  it('suggests image tools for image files', async () => {
    const file = makeFile('photo.jpg', 'image/jpeg')
    const fakeImg = { naturalWidth: 1920, naturalHeight: 1080 } as HTMLImageElement
    mockFileToImage.mockResolvedValue(fakeImg)

    const suggestions = await detectBestTools(file)
    const slugs = suggestions.map((s) => s.tool.slug)

    expect(slugs).toContain('compress-image')
    expect(slugs).toContain('resize-image')
    expect(slugs).toContain('convert-image')
    expect(slugs).toContain('image-to-pdf')
  })

  it('suggests higher score for large images', async () => {
    const file = makeFile('huge.png', 'image/png')
    const fakeImg = { naturalWidth: 3000, naturalHeight: 2000 } as HTMLImageElement
    mockFileToImage.mockResolvedValue(fakeImg)

    const suggestions = await detectBestTools(file)
    const compress = suggestions.find((s) => s.tool.slug === 'compress-image')
    expect(compress).toBeDefined()
    expect(compress!.score).toBe(85) // big image gets 85
  })

  it('suggests lower score for small images', async () => {
    const file = makeFile('tiny.png', 'image/png')
    const fakeImg = { naturalWidth: 100, naturalHeight: 100 } as HTMLImageElement
    mockFileToImage.mockResolvedValue(fakeImg)

    const suggestions = await detectBestTools(file)
    const compress = suggestions.find((s) => s.tool.slug === 'compress-image')
    expect(compress).toBeDefined()
    expect(compress!.score).toBe(60) // small image gets 60
  })

  it('suggests utility tools for unknown file types', async () => {
    const file = makeFile('data.csv', 'text/csv')

    const suggestions = await detectBestTools(file)
    const slugs = suggestions.map((s) => s.tool.slug)

    expect(slugs).toContain('document-size')
    expect(slugs).toContain('base64')
    expect(slugs).toContain('hash-generator')
  })

  it('falls back gracefully when PDF inspection fails', async () => {
    const file = makeFile('corrupt.pdf', 'application/pdf')
    mockFileToArrayBuffer.mockResolvedValue(new ArrayBuffer(0))
    mockInspectPdf.mockRejectedValue(new Error('bad pdf'))

    const suggestions = await detectBestTools(file)
    const slugs = suggestions.map((s) => s.tool.slug)

    expect(slugs).toContain('compress-pdf')
  })

  it('falls back gracefully when image loading fails', async () => {
    const file = makeFile('bad.jpg', 'image/jpeg')
    mockFileToImage.mockRejectedValue(new Error('bad image'))

    const suggestions = await detectBestTools(file)
    const slugs = suggestions.map((s) => s.tool.slug)

    expect(slugs).toContain('compress-image')
  })

  it('returns max 5 suggestions', async () => {
    const file = makeFile('test.pdf', 'application/pdf')
    mockFileToArrayBuffer.mockResolvedValue(new ArrayBuffer(0))
    mockInspectPdf.mockResolvedValue({ pageCount: 5, encrypted: false })

    const suggestions = await detectBestTools(file)
    expect(suggestions.length).toBeLessThanOrEqual(5)
  })

  it('sorts suggestions by score descending', async () => {
    const file = makeFile('test.pdf', 'application/pdf')
    mockFileToArrayBuffer.mockResolvedValue(new ArrayBuffer(0))
    mockInspectPdf.mockResolvedValue({ pageCount: 5, encrypted: false })

    const suggestions = await detectBestTools(file)
    for (let i = 1; i < suggestions.length; i++) {
      expect(suggestions[i].score).toBeLessThanOrEqual(suggestions[i - 1].score)
    }
  })

  it('detects PDF by extension when type is empty', async () => {
    const file = makeFile('report.pdf', '')
    mockFileToArrayBuffer.mockResolvedValue(new ArrayBuffer(0))
    mockInspectPdf.mockResolvedValue({ pageCount: 1, encrypted: false })

    const suggestions = await detectBestTools(file)
    const slugs = suggestions.map((s) => s.tool.slug)

    expect(slugs).toContain('compress-pdf')
  })
})
