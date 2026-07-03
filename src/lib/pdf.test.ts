import { describe, it, expect, vi, beforeEach } from 'vitest'

// Use vi.hoisted so variables are available inside vi.mock factories (which are hoisted)
const { mockGetDocument } = vi.hoisted(() => ({
  mockGetDocument: vi.fn(),
}))

vi.mock('pdfjs-dist', () => ({
  getDocument: mockGetDocument,
  GlobalWorkerOptions: { workerSrc: '' },
}))

vi.mock('pdfjs-dist/build/pdf.worker.min.mjs?url', () => ({
  default: '',
}))

import { inspectPdf } from './pdf'

function makeDoc(numPages: number, metadata?: Record<string, unknown>) {
  return {
    numPages,
    getMetadata: vi.fn().mockResolvedValue({ info: metadata ?? {} }),
  }
}

describe('inspectPdf', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns page count and encrypted=false for a valid PDF', async () => {
    mockGetDocument.mockReturnValue({ promise: Promise.resolve(makeDoc(5)) })

    const buf = new ArrayBuffer(10)
    const result = await inspectPdf(buf)

    expect(result.pageCount).toBe(5)
    expect(result.encrypted).toBe(false)
  })

  it('returns title and author from metadata', async () => {
    const meta = { Title: 'My Doc', Author: 'Alice' }
    mockGetDocument.mockReturnValue({ promise: Promise.resolve(makeDoc(1, meta)) })

    const result = await inspectPdf(new ArrayBuffer(10))

    expect(result.title).toBe('My Doc')
    expect(result.author).toBe('Alice')
  })

  it('returns encrypted=true when PasswordException is thrown', async () => {
    const err = new Error('password required')
    ;(err as any).name = 'PasswordException'
    mockGetDocument.mockReturnValue({ promise: Promise.reject(err) })

    const result = await inspectPdf(new ArrayBuffer(10))

    expect(result.encrypted).toBe(true)
    expect(result.pageCount).toBe(0)
  })

  it('rethrows non-password errors', async () => {
    mockGetDocument.mockReturnValue({ promise: Promise.reject(new Error('corrupt')) })

    await expect(inspectPdf(new ArrayBuffer(10))).rejects.toThrow('corrupt')
  })

  it('handles missing metadata gracefully', async () => {
    mockGetDocument.mockReturnValue({ promise: Promise.resolve(makeDoc(3)) })

    const result = await inspectPdf(new ArrayBuffer(10))

    expect(result.pageCount).toBe(3)
    expect(result.title).toBeUndefined()
    expect(result.author).toBeUndefined()
  })

  it('handles metadata fetch failure gracefully', async () => {
    const doc = makeDoc(2)
    doc.getMetadata = vi.fn().mockRejectedValue(new Error('no meta'))
    mockGetDocument.mockReturnValue({ promise: Promise.resolve(doc) })

    const result = await inspectPdf(new ArrayBuffer(10))

    expect(result.pageCount).toBe(2)
    expect(result.title).toBeUndefined()
    expect(result.author).toBeUndefined()
  })
})
