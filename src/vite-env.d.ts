/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare module '*?url' {
  const src: string
  export default src
}

declare module 'pdfjs-dist/build/pdf.worker.min.mjs?url' {
  const src: string
  export default src
}

interface EyeDropperResult {
  sRGBHex: string
}

declare class EyeDropper {
  open(): Promise<EyeDropperResult>
}

interface Window {
  EyeDropper?: typeof EyeDropper
  BarcodeDetector?: typeof BarcodeDetector
}

interface BarcodeDetectorOptions {
  formats: string[]
}

interface DetectedBarcode {
  rawValue: string
}

declare class BarcodeDetector {
  constructor(options?: BarcodeDetectorOptions)
  detect(source: CanvasImageSource | ImageData): Promise<DetectedBarcode[]>
}
