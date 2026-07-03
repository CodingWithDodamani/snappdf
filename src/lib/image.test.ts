import { describe, it, expect, vi, beforeEach } from 'vitest'

// Canvas operations need the `canvas` npm package for jsdom.
// Since it's not installed, we test only the logic that can be verified
// without a real canvas (like pure data transformations).

// Mock canvas getContext to return a controllable mock
const mockCtx = {
  fillStyle: '',
  fillRect: vi.fn(),
  getImageData: vi.fn(),
  putImageData: vi.fn(),
  drawImage: vi.fn(),
  clearRect: vi.fn(),
  filter: '',
  canvas: { width: 0, height: 0 },
}

beforeEach(() => {
  vi.clearAllMocks()
  HTMLCanvasElement.prototype.getContext = vi.fn(() => mockCtx as any) as any
})

describe('removeBackgroundColor (logic only)', () => {
  it('calls getImageData and putImageData', async () => {
    const { removeBackgroundColor } = await import('./image')
    const c = document.createElement('canvas')
    c.width = 2; c.height = 1
    const pixelData = new Uint8ClampedArray([255, 0, 0, 255, 0, 0, 255, 255])
    mockCtx.getImageData.mockReturnValue({ data: pixelData, width: 2, height: 1 })

    removeBackgroundColor(c, [255, 0, 0], 30, 0)

    expect(mockCtx.getImageData).toHaveBeenCalledWith(0, 0, 2, 1)
    expect(mockCtx.putImageData).toHaveBeenCalled()
    // Red pixel (exact match) should have alpha = 0
    expect(pixelData[3]).toBe(0)
    // Blue pixel (no match) should keep alpha = 255
    expect(pixelData[7]).toBe(255)
  })
})

describe('blurCanvas (logic only)', () => {
  it('does nothing when radius <= 0', async () => {
    const { blurCanvas } = await import('./image')
    const c = document.createElement('canvas')
    c.width = 4; c.height = 4

    blurCanvas(c, 0)

    expect(mockCtx.clearRect).not.toHaveBeenCalled()
    expect(mockCtx.drawImage).not.toHaveBeenCalled()
  })

  it('sets filter and draws when radius > 0', async () => {
    const { blurCanvas } = await import('./image')
    const c = document.createElement('canvas')
    c.width = 10; c.height = 10

    blurCanvas(c, 5)

    expect(mockCtx.clearRect).toHaveBeenCalled()
    expect(mockCtx.drawImage).toHaveBeenCalled()
  })
})

describe('imageToCanvas (logic only)', () => {
  it('sets canvas dimensions from image', async () => {
    const { imageToCanvas } = await import('./image')
    const img = document.createElement('img')
    Object.defineProperty(img, 'naturalWidth', { value: 200 })
    Object.defineProperty(img, 'naturalHeight', { value: 100 })

    const c = imageToCanvas(img)

    expect(c.width).toBe(200)
    expect(c.height).toBe(100)
    expect(mockCtx.drawImage).toHaveBeenCalledWith(img, 0, 0)
  })
})

describe('detectCornerColor (logic verification)', () => {
  it('calls getImageData for 4 corners and averages', async () => {
    const { detectCornerColor } = await import('./image')
    const c = document.createElement('canvas')
    c.width = 10; c.height = 10

    // Return red pixel for all corners
    mockCtx.getImageData.mockReturnValue({
      data: new Uint8ClampedArray([255, 0, 0, 255]),
      width: 1,
      height: 1,
    })

    const [r, g, b] = detectCornerColor(c)

    // Should call getImageData 4 times (one per corner)
    expect(mockCtx.getImageData).toHaveBeenCalledTimes(4)
    // All corners are (255,0,0) so average = (255,0,0)
    expect(r).toBe(255)
    expect(g).toBe(0)
    expect(b).toBe(0)
  })
})
