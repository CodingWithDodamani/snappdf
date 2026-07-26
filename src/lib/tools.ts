import {
  FaFileImage, FaImage, FaFileArchive, FaObjectGroup, FaSyncAlt, FaTint,
  FaSignature, FaFileAlt, FaThLarge, FaMarkdown, FaBalanceScale, FaUnlock, FaLock,
  FaImages, FaTrash, FaHashtag, FaFileExport, FaInfoCircle, FaRuler, FaCropAlt,
  FaBookmark, FaHighlighter, FaFileWord, FaSlidersH, FaExpandArrowsAlt, FaCompressAlt,
  FaExchangeAlt, FaIdCard, FaCode, FaCut, FaEyeSlash, FaStamp, FaEyeDropper, FaPen,
  FaLaugh, FaLayerGroup, FaUserSlash, FaArrowUp, FaPalette, FaPencilAlt, FaBorderAll,
  FaQrcode, FaClone, FaBarcode, FaCamera, FaWifi, FaAddressCard, FaFilePdf,
  FaHdd, FaFont, FaFingerprint, FaCalendar, FaVolumeUp, FaDollarSign,
  FaKey, FaClock, FaCalculator, FaParagraph, FaTerminal, FaRandom, FaPercent,
  FaHeartbeat, FaMoneyBillWave, FaSortNumericDown, FaTable,
  FaPaintBrush, FaSquare, FaSearch, FaGlobe, FaStopwatch, FaCalendarAlt,
  FaChartLine, FaEye, FaPenFancy, FaFire, FaFileCode, FaDiceD6,
  FaMagic, FaPlus, FaWrench,
} from 'react-icons/fa'
import type { ToolDef, IconType } from './types'

const IMG = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp']

export const TOOLS: ToolDef[] = [
  // ---------- PDF ----------
  { id: 'image-to-pdf', slug: 'image-to-pdf', name: 'Image to PDF', short: 'JPG/PNG → PDF', description: 'Combine images into a single PDF document with custom page size, orientation and margins.', category: 'pdf', sub: 'convert', icon: FaFileImage, accept: IMG, multiple: true, popular: true, keywords: ['jpg', 'png', 'convert', 'photo'],
    whatItDoes: 'Image to PDF combines JPG, PNG, WebP, GIF, and BMP photos into a clean, unified PDF document. Processing is executed entirely in your browser using pdf-lib — your images are never sent to external servers.',
    howToUse: [
      'Drop your images into the drop zone or click to select files from your device.',
      'Drag and drop the image thumbnails to rearrange them into your preferred page sequence.',
      'Select page layout settings such as portrait or landscape orientation and custom margin sizes.',
      'Click "Convert to PDF" to generate and instantly download your combined document.'
    ],
    tips: [
      'Use uniform image dimensions for a clean document presentation.',
      'Ensure high resolution photos for clear, crisp text printing.',
      'All image processing happens locally without network delays.'
    ],
    faq: [
      { q: 'What image formats are supported?', a: 'JPG, PNG, GIF, BMP, WebP and SVG. Most common photo formats work out of the box.' },
      { q: 'Can I set page orientation?', a: 'Yes. Choose portrait, landscape, or auto-detect based on each image dimensions.' },
      { q: 'Can I set custom margins?', a: 'Yes. Adjust top, bottom, left and right margins in millimeters.' },
    ]
  },
  { id: 'pdf-to-image', slug: 'pdf-to-image', name: 'PDF to Image', short: 'PDF → PNG/JPG', description: 'Render every PDF page to high-quality PNG or JPEG images and download as a ZIP.', category: 'pdf', sub: 'convert', icon: FaImage, accept: ['application/pdf'], popular: true, keywords: ['render', 'png', 'jpg', 'export'],
    whatItDoes: 'PDF to Image converts each page of a PDF document into high-resolution standalone PNG or JPEG images. Powered by PDF.js in Web Workers, all rendering is performed client-side on your device.',
    howToUse: [
      'Select or drop a PDF document into the tool area.',
      'Choose your preferred output format (PNG for sharp text, JPEG for smaller file sizes) and DPI resolution.',
      'Click "Convert PDF to Images" to process the pages.',
      'Download individual page images or grab all rendered images in a convenient ZIP package.'
    ],
    tips: [
      'Select 300 DPI if you plan to print the extracted image pages.',
      'Choose PNG format to maintain lossless quality for text-heavy documents.'
    ],
    faq: [
      { q: 'Is there a limit on how many pages I can render?', a: 'There is no fixed page limit. Processing speed depends on your local system memory.' },
      { q: 'Does PDF to Image send my files to a server?', a: 'No. Page rendering uses PDF.js inside your browser environment; no files are uploaded.' }
    ]
  },
  { id: 'compress-pdf', slug: 'compress-pdf', name: 'Compress PDF', short: 'Shrink file size', description: 'Reduce PDF size by re-rasterizing pages at a chosen quality. Target-size mode & analytics.', category: 'pdf', sub: 'compress', icon: FaFileArchive, accept: ['application/pdf'], popular: true, keywords: ['reduce', 'optimize', 'smaller'],
    whatItDoes: 'Compress PDF reduces the storage footprint of heavy PDF documents. It optimizes embedded image streams and allows setting target file size limits directly in your web browser.',
    howToUse: [
      'Upload your PDF file to the compression workspace.',
      'Choose a compression preset (High, Balanced, Maximum) or specify a custom target file size in Megabytes.',
      'Click "Compress PDF" to start local optimization.',
      'Review the file size savings percentage and download your compressed PDF.'
    ],
    tips: [
      'Use Balanced compression for documents with both text and photographs.',
      'Target-size mode is ideal for email attachment size restrictions.'
    ],
    faq: [
      { q: 'How does PDF compression work?', a: 'Our tool re-rasterizes each page at a lower DPI or quality setting, reducing the embedded image data. Text that was already vector remains sharp while image-heavy pages shrink significantly.' },
      { q: 'Will compression reduce text quality?', a: 'Vector text stays crisp. Only rasterized elements (embedded images, scans) are affected. For text-heavy documents, compression has minimal visual impact.' },
      { q: 'What is target-size mode?', a: 'Enter a desired file size (e.g. 2 MB) and the tool iteratively adjusts quality until the output matches your target as closely as possible.' },
    ]
  },
  { id: 'merge-pdf', slug: 'merge-pdf', name: 'Merge PDF', short: 'Combine PDFs', description: 'Merge multiple PDFs into one. Drag to reorder, preview thumbnails, edit metadata.', category: 'pdf', sub: 'merge-split', icon: FaObjectGroup, accept: ['application/pdf'], multiple: true, popular: true, keywords: ['combine', 'join', 'concat'],
    whatItDoes: 'Merge PDF allows you to combine multiple PDF documents into a single consolidated file. Reorder pages, preview document thumbnails, and join files seamlessly in your browser using pdf-lib.',
    howToUse: [
      'Drop two or more PDF files into the file collector zone.',
      'Drag and drop the file cards to arrange them in your desired document sequence.',
      'Optionally set page size normalization or keep original dimensions.',
      'Click "Merge PDFs" to stitch the files together and download your merged document.'
    ],
    tips: [
      'You can combine files with different page orientations seamlessly.',
      'Ensure encrypted PDFs are unlocked prior to merging.'
    ],
    faq: [
      { q: 'Can I merge PDFs of different sizes?', a: 'Yes. The tool normalizes page sizes during merge. You can choose to keep original sizes or scale everything to a uniform size like A4 or Letter.' },
      { q: 'Is there a file count limit?', a: 'No hard limit. The practical limit depends on your device memory. Most modern browsers handle 50+ PDFs without issues.' },
      { q: 'Can I reorder pages before merging?', a: 'Yes. Drag and drop thumbnails to arrange them in any order before merging.' },
    ]
  },
  { id: 'split-pdf', slug: 'split-pdf', name: 'Split PDF', short: 'Extract ranges', description: 'Split a PDF by page ranges with visual page selection and a range parser.', category: 'pdf', sub: 'merge-split', icon: FaCut, accept: ['application/pdf'], popular: true, keywords: ['divide', 'separate', 'range'],
    whatItDoes: 'Split PDF divides a single PDF file into multiple smaller documents or extracts specific page ranges. Visual page selection makes isolating chapters or specific sections effortless.',
    howToUse: [
      'Upload the PDF file you want to split.',
      'Specify page range numbers (e.g., 1-3, 5, 8-10) or click page thumbnails to select pages.',
      'Click "Split PDF" to extract your selected ranges into new PDF files.',
      'Download your extracted PDF pages individually or as a single ZIP archive.'
    ],
    tips: [
      'Use comma separation for non-consecutive pages (e.g. "1, 4, 7").',
      'Preview page thumbnails to verify exact page numbers before splitting.'
    ],
    faq: [
      { q: 'Can I extract non-consecutive pages into one PDF?', a: 'Yes. Enter comma-separated page numbers to combine them into a single custom output document.' },
      { q: 'Are original files modified?', a: 'No. The original file remains untouched on your device.' }
    ]
  },
  { id: 'rotate-pdf', slug: 'rotate-pdf', name: 'Rotate PDF', short: 'Fix orientation', description: 'Rotate pages individually or in batch with live preview rendering.', category: 'pdf', sub: 'edit', icon: FaSyncAlt, accept: ['application/pdf'], keywords: ['turn', 'orientation', 'landscape'],
    whatItDoes: 'Rotate PDF lets you adjust the orientation of sideways or upside-down PDF pages. Rotate specific pages or apply batch rotations across the entire document.',
    howToUse: [
      'Upload the PDF document needing page orientation corrections.',
      'Use the 90° clockwise or counter-clockwise rotation buttons on individual thumbnails or select "Rotate All".',
      'Click "Save Changes" to rewrite the page transformation metadata.',
      'Download your corrected PDF file instantly.'
    ],
    tips: [
      'Batch rotation is perfect for scanned documents loaded upside down.',
      'Rotations are applied directly to page tree attributes without losing quality.'
    ],
    faq: [
      { q: 'Does rotating a PDF degrade document quality?', a: 'No. Rotation modifies structural orientation metadata, keeping vector text and images pristine.' }
    ]
  },
  { id: 'watermark-pdf', slug: 'watermark-pdf', name: 'Watermark PDF', short: 'Add text/image mark', description: 'Stamp text or image watermarks with opacity, rotation and position controls.', category: 'pdf', sub: 'edit', icon: FaTint, accept: ['application/pdf'], keywords: ['stamp', 'brand', 'overlay'],
    whatItDoes: 'Watermark PDF overlays custom text stamps or logo images onto your PDF pages. Adjust transparency, angle, scale, and placement to protect intellectual property.',
    howToUse: [
      'Upload the PDF file to be watermarked.',
      'Choose between a Text Watermark (e.g., "CONFIDENTIAL") or an Image Watermark (upload a logo PNG).',
      'Adjust font size, opacity percentage, rotation angle, and layer position (above or below text).',
      'Click "Apply Watermark" and download your branded PDF.'
    ],
    tips: [
      'Set opacity to 20-30% for readable background branding.',
      'Diagonal 45° text rotation offers optimal coverage against unauthorized duplication.'
    ],
    faq: [
      { q: 'Can watermarks be removed easily?', a: 'Our tool bakes watermarks into page graphic streams, making basic removal difficult.' }
    ]
  },
  { id: 'sign-pdf', slug: 'sign-pdf', name: 'Sign PDF', short: 'Draw/type signature', description: 'Add drawn, typed or uploaded signatures and place them on any page.', category: 'pdf', sub: 'edit', icon: FaSignature, accept: ['application/pdf'], keywords: ['signature', 'esign', 'sign'],
    whatItDoes: 'Sign PDF allows you to electronically sign documents directly inside your browser. Draw a signature with touch/mouse, type styled text, or upload an existing signature image.',
    howToUse: [
      'Upload your contract or form PDF.',
      'Create your signature by drawing on canvas, typing your name with script fonts, or uploading a PNG graphic.',
      'Click on the document page where you want to place the signature, then resize and position it.',
      'Click "Apply Signature" and download your signed PDF.'
    ],
    tips: [
      'Use touch devices or stylus for the most natural drawing signature.',
      'Save transparent PNG signatures for reusable digital document signing.'
    ],
    faq: [
      { q: 'Is my digital signature transmitted to any server?', a: 'No. All signature rendering happens in local browser memory.' }
    ]
  },
  { id: 'pdf-to-text', slug: 'pdf-to-text', name: 'PDF to Text', short: 'Extract text', description: 'Extract all selectable text from a PDF, page by page, ready to copy or download.', category: 'pdf', sub: 'convert', icon: FaFileAlt, accept: ['application/pdf'], keywords: ['ocr', 'extract', 'copy'],
    whatItDoes: 'PDF to Text extracts selectable text content page by page from PDF files. Copy clean text to your clipboard or export it as a plain text (.txt) file.',
    howToUse: [
      'Drop your PDF into the extraction tool.',
      'Click "Extract Text" to parse text elements using PDF.js.',
      'Preview the extracted text page by page in the text editor window.',
      'Click "Copy to Clipboard" or "Download TXT File".'
    ],
    tips: [
      'Scanned PDFs without OCR text layers require an OCR tool.',
      'Preserves paragraph spacing for easier document copying.'
    ],
    faq: [
      { q: 'Why is no text extracted from my scanned PDF?', a: 'Scanned PDFs contain raw images. Use an OCR tool to perform text recognition first.' }
    ]
  },
  { id: 'organize-pdf', slug: 'organize-pdf', name: 'Page Organizer', short: 'Reorder pages', description: 'Reorder, rotate and remove pages on a visual thumbnail board, then rebuild the PDF.', category: 'pdf', sub: 'merge-split', icon: FaThLarge, accept: ['application/pdf'], keywords: ['reorder', 'arrange', 'manage'],
    whatItDoes: 'Page Organizer gives you a visual thumbnail board to reorder, rotate, and delete pages from your PDF. Drag and drop page thumbnails to arrange them in any order, rotate individual pages, or remove unwanted pages entirely. The rebuilt PDF downloads instantly — all processing happens in your browser.',
    howToUse: [
      'Upload your PDF file to the organizer.',
      'Drag and drop page thumbnails to reorder them into your desired sequence.',
      'Click the rotate icons on any page to fix orientation.',
      'Click the trash icon to remove pages you don\'t need.',
      'Click "Rebuild PDF" to generate and download your reorganized document.'
    ],
    tips: [
      'Use this tool to combine pages from different PDFs by merging first, then organizing.',
      'Removing blank or redundant pages can significantly reduce file size.'
    ],
    faq: [
      { q: 'Can I undo a page deletion?', a: 'Yes, use the undo button or simply re-upload the original file. Your original file is never modified.' },
      { q: 'Is there a page limit?', a: 'No hard limit. Performance depends on your device memory. Most modern browsers handle 100+ pages smoothly.' }
    ]
  },
  { id: 'markdown-to-pdf', slug: 'markdown-to-pdf', name: 'Markdown to PDF', short: 'MD → PDF', description: 'Write GitHub-flavored Markdown with live preview and export a styled PDF.', category: 'pdf', sub: 'convert', icon: FaMarkdown, keywords: ['md', 'document', 'export'],
    whatItDoes: 'Markdown to PDF lets you write GitHub-flavored Markdown in a live editor with real-time preview, then export a beautifully styled PDF. Supports tables, code blocks, task lists, and math equations.',
    howToUse: [
      'Type or paste your Markdown in the left editor pane.',
      'Watch the live preview update in real-time on the right.',
      'Adjust styling options (margins, font size, code theme) if needed.',
      'Click "Export PDF" to download your formatted document.'
    ],
    tips: [
      'Use the split view to see your Markdown and rendered output side by side.',
      'Code blocks with syntax highlighting render beautifully in the PDF export.'
    ],
    faq: [
      { q: 'Does it support Mermaid diagrams?', a: 'Yes, Mermaid diagrams in code blocks render in the preview and export.' },
      { q: 'Can I customize the PDF styling?', a: 'Basic styling options include margins, font family, font size, and code theme.' }
    ]
  },
  { id: 'compare-pdf', slug: 'compare-pdf', name: 'Compare PDF', short: 'Diff two PDFs', description: 'Compare two PDFs side-by-side with text diff and page-count comparison.', category: 'pdf', sub: 'analyze', icon: FaBalanceScale, accept: ['application/pdf'], multiple: true, keywords: ['diff', 'difference', 'changes'],
    whatItDoes: 'Compare PDF lets you visually and textually diff two PDF documents side by side. It highlights added, removed, and modified text, and shows page count differences. Perfect for reviewing contract revisions, tracking document changes, or verifying edits.',
    howToUse: [
      'Upload the original PDF and the revised PDF.',
      'View the side-by-side comparison with synchronized scrolling.',
      'Text differences are highlighted: green for additions, red for removals.',
      'Use the page count summary to see structural changes at a glance.'
    ],
    tips: [
      'Works best with text-based PDFs. Scanned documents need OCR first.',
      'Use the "Only show differences" toggle to focus on changes.'
    ],
    faq: [
      { q: 'Can it compare scanned PDFs?', a: 'Not directly. Run both through the OCR tool first, then compare the text output.' },
      { q: 'What if the PDFs have different page counts?', a: 'The tool aligns pages by content where possible and shows page count differences in the summary.' }
    ]
  },
  { id: 'unlock-pdf', slug: 'unlock-pdf', name: 'Unlock PDF', short: 'Remove password', description: 'Remove a known password from an encrypted PDF to create an unprotected copy.', category: 'pdf', sub: 'security', icon: FaUnlock, accept: ['application/pdf'], keywords: ['decrypt', 'password', 'open'],
    whatItDoes: 'Unlock PDF removes known password protection from encrypted PDF files, generating an unprotected duplicate that opens freely without prompts.',
    howToUse: [
      'Upload the password-protected PDF document.',
      'Enter the known open/owner password into the security prompt.',
      'Click "Unlock PDF" to strip encryption flags.',
      'Download your unlocked, accessible PDF.'
    ],
    tips: [
      'This tool requires you to know the authorized password.',
      'Useful for removing passwords before batch merging or printing.'
    ],
    faq: [
      { q: 'Can it unlock a PDF if I don\'t know the password?', a: 'No. The Unlock tool only removes passwords you already know — it does not crack encryption.' }
    ]
  },
  { id: 'protect-pdf', slug: 'protect-pdf', name: 'Protect PDF', short: 'Add password', description: 'Encrypt a PDF with a user password to restrict access.', category: 'pdf', sub: 'security', icon: FaLock, accept: ['application/pdf'], keywords: ['encrypt', 'password', 'secure'],
    whatItDoes: 'Protect PDF encrypts your PDF files using AES-256 standards. Restrict document opening or editing actions with custom user and owner passwords.',
    howToUse: [
      'Drop the PDF document you want to secure.',
      'Enter a strong password into the encryption field.',
      'Select protection options (require password to open file or restrict printing).',
      'Click "Encrypt PDF" and download your secure file.'
    ],
    tips: [
      'Use a mix of uppercase letters, numbers, and symbols for password strength.',
      'Store your password securely — encrypted files cannot be recovered without it.'
    ],
    faq: [
      { q: 'What encryption standard is used?', a: 'Our tool applies standard PDF security algorithms natively in your browser.' }
    ]
  },
  { id: 'extract-images', slug: 'extract-images', name: 'Extract Images', short: 'Images from PDF', description: 'Pull embedded raster images out of a PDF and download them as a ZIP.', category: 'pdf', sub: 'analyze', icon: FaImages, accept: ['application/pdf'], keywords: ['extract', 'pictures', 'export'],
    whatItDoes: 'Extract Images scans your PDF for embedded raster images (JPEG, PNG, etc.) and extracts them as individual image files. All images are packaged into a convenient ZIP download. Vector graphics and text are not extracted — only raster image objects.',
    howToUse: [
      'Upload your PDF document.',
      'The tool scans for embedded images and shows a count.',
      'Click "Extract Images" to process the document.',
      'Download the ZIP file containing all extracted images.'
    ],
    tips: [
      'Extracted images retain their original resolution and format.',
      'For scanned PDFs, this extracts the page images themselves.'
    ],
    faq: [
      { q: 'Does it extract vector graphics?', a: 'No, only raster image objects (JPEG, PNG, etc.) embedded in the PDF are extracted. Vector paths and text are not converted to images.' },
      { q: 'What format are the extracted images?', a: 'Images are extracted in their original format (JPEG, PNG, etc.) as stored in the PDF.' }
    ]
  },
  { id: 'delete-pages', slug: 'delete-pages', name: 'Delete Pages', short: 'Remove pages', description: 'Select and delete specific pages from a PDF.', category: 'pdf', sub: 'merge-split', icon: FaTrash, accept: ['application/pdf'], keywords: ['remove', 'trim'],
    whatItDoes: 'Delete Pages lets you remove unwanted pages from a PDF document. Select individual pages or page ranges to delete, then download the trimmed PDF. The original file is never modified — a new PDF is generated with only the pages you keep.',
    howToUse: [
      'Upload the PDF you want to trim.',
      'Click page thumbnails to select pages for deletion (shift-click for ranges).',
      'Review your selection in the sidebar.',
      'Click "Delete Pages" and download the result.'
    ],
    tips: [
      'Use the "Select All" then "Deselect" workflow to quickly keep only a few pages.',
      'Combine with Extract Pages if you want to save deleted pages separately.'
    ],
    faq: [
      { q: 'Can I undo a deletion?', a: 'Yes, click the undo button or simply re-upload the original file. Your source file is never modified.' },
      { q: 'Does this reduce file size?', a: 'Yes, removing pages reduces file size proportionally. For further reduction, use the Compress PDF tool afterward.' }
    ]
  },
  { id: 'page-numbers', slug: 'page-numbers', name: 'Add Page Numbers', short: 'Number pages', description: 'Add page numbers with position, format and font-size controls.', category: 'pdf', sub: 'edit', icon: FaHashtag, accept: ['application/pdf'], keywords: ['pagination', 'footer', 'numbers'],
    whatItDoes: 'Add Page Numbers inserts customizable page numbers into your PDF. Choose position (top/bottom, left/center/right), format (1, 1/10, Page 1, etc.), font, size, and color. You can also set a starting page number and skip the first page (cover page).',
    howToUse: [
      'Upload your PDF document.',
      'Choose position, format, font, size, and color for the page numbers.',
      'Optionally set a starting number and whether to skip the first page.',
      'Click "Add Page Numbers" and download the paginated PDF.'
    ],
    tips: [
      'Use "Skip first page" for documents with a cover page.',
      'Bottom-center is the most common and professional placement.'
    ],
    faq: [
      { q: 'Can I use Roman numerals for front matter?', a: 'Yes, choose the Roman numeral format option and set the starting number.' },
      { q: 'Will it overwrite existing page numbers?', a: 'It adds new page numbers on top. If the PDF already has numbers, you may get duplicates. Remove existing numbers first if needed.' }
    ]
  },
  { id: 'extract-pages', slug: 'extract-pages', name: 'Extract Pages', short: 'Keep pages', description: 'Keep only the pages you select and discard the rest.', category: 'pdf', sub: 'merge-split', icon: FaFileExport, accept: ['application/pdf'], keywords: ['keep', 'subset'],
    whatItDoes: 'Extract Pages creates a new PDF containing only the pages you select. Unlike Delete Pages (which removes pages), this tool lets you positively select which pages to keep. Great for pulling chapters from textbooks, extracting specific forms, or creating subsets of large documents.',
    howToUse: [
      'Upload your source PDF.',
      'Click page thumbnails to select the pages you want to keep.',
      'Use shift-click for continuous ranges, ctrl/cmd-click for individual pages.',
      'Click "Extract Pages" to generate and download your subset PDF.'
    ],
    tips: [
      'Hold Shift and click to select a continuous range of pages quickly.',
      'The page order in the output matches the selection order.'
    ],
    faq: [
      { q: 'Is this different from Split PDF?', a: 'Split PDF divides a document into multiple files by ranges. Extract Pages creates a single file with only your chosen pages.' },
      { q: 'Can I reorder pages during extraction?', a: 'Pages are extracted in their original order. Use the Page Organizer tool if you need to reorder.' }
    ]
  },
  { id: 'pdf-metadata', slug: 'pdf-metadata', name: 'PDF Metadata', short: 'Edit properties', description: 'View and edit PDF title, author, subject, keywords and producer.', category: 'pdf', sub: 'analyze', icon: FaInfoCircle, accept: ['application/pdf'], keywords: ['properties', 'info', 'title', 'author'],
    whatItDoes: 'PDF Metadata lets you view and edit the hidden document properties in your PDF: Title, Author, Subject, Keywords, Creator, Producer, Creation Date, and Modification Date. These properties are used by search engines, document management systems, and PDF readers for organization and discovery.',
    howToUse: [
      'Upload your PDF to view current metadata.',
      'Edit any field: Title, Author, Subject, Keywords.',
      'Click "Update Metadata" to apply changes.',
      'Download the PDF with updated properties.'
    ],
    tips: [
      'Fill in Title and Author for better searchability and professionalism.',
      'Keywords help with document discovery in management systems.'
    ],
    faq: [
      { q: 'Does this modify the PDF content?', a: 'No, only the metadata dictionary is updated. Page content, layout, and formatting remain unchanged.' },
      { q: 'Can I remove all metadata?', a: 'Yes, clear all fields and save. This strips identifying information from the document.' }
    ]
  },
  { id: 'pdf-page-size', slug: 'pdf-page-size', name: 'Page Size Converter', short: 'Resize pages', description: 'Convert PDF pages to A4, Letter, A3, Legal and more with scaling.', category: 'pdf', sub: 'edit', icon: FaRuler, accept: ['application/pdf'], keywords: ['a4', 'letter', 'resize'],
    whatItDoes: 'Page Size Converter changes the page dimensions of your PDF to standard sizes (A4, Letter, A3, Legal, etc.) or custom dimensions. Content can be scaled to fit the new page size, centered, or stretched. Useful for printing preparation, international document exchange, or normalizing mixed-page-size PDFs.',
    howToUse: [
      'Upload your PDF document.',
      'Select a target page size from presets or enter custom dimensions.',
      'Choose scaling mode: Fit (maintain aspect ratio), Fill (stretch to fill), or Actual Size.',
      'Click "Convert Page Size" and download the resized PDF.'
    ],
    tips: [
      'Use "Fit" mode to avoid distortion — content scales proportionally with margins.',
      'For mixed-page-size PDFs, this normalizes all pages to the same dimensions.'
    ],
    faq: [
      { q: 'Will content be cut off?', a: 'In "Fit" mode, content scales to fit within the new page with margins. In "Fill" mode, content stretches to fill the page which may distort. "Actual Size" keeps original dimensions centered.' },
      { q: 'Does it work on scanned PDFs?', a: 'Yes, it resizes the page canvas. Scanned page images scale along with the page.' }
    ]
  },
  { id: 'pdf-crop', slug: 'pdf-crop', name: 'PDF Crop', short: 'Trim margins', description: 'Crop margins from all PDF pages with visual selection and coordinate preview.', category: 'pdf', sub: 'edit', icon: FaCropAlt, accept: ['application/pdf'], keywords: ['crop', 'trim', 'margin', 'cut'],
    whatItDoes: 'PDF Crop removes unwanted margins, headers, footers, or whitespace from your PDF pages. Use the visual crop selector to define the crop area on a preview page, or enter exact coordinates. Apply the same crop to all pages or customize per page.',
    howToUse: [
      'Upload your PDF and view the first page preview.',
      'Drag the crop handles or enter exact coordinates (top, bottom, left, right).',
      'Choose to apply to all pages or adjust individual pages.',
      'Click "Crop PDF" and download the trimmed document.'
    ],
    tips: [
      'Use the "Auto-crop" button to automatically detect and remove white margins.',
      'For documents with varying margins, adjust per page for best results.'
    ],
    faq: [
      { q: 'Can I undo a crop?', a: 'Re-upload the original file. Cropping is destructive — the original page data outside the crop area is removed.' },
      { q: 'Does cropping reduce file size?', a: 'Yes, removing margins reduces the page content area, which can reduce file size, especially for image-heavy pages.' }
    ]
  },
  { id: 'pdf-bookmarks', slug: 'pdf-bookmarks', name: 'PDF Bookmarks', short: 'Add table of contents', description: 'Add, edit and manage bookmarks/table of contents in PDF documents.', category: 'pdf', sub: 'edit', icon: FaBookmark, accept: ['application/pdf'], keywords: ['bookmark', 'toc', 'outline', 'navigation'],
    whatItDoes: 'PDF Bookmarks lets you create, edit, and manage the document outline (table of contents) in your PDF. Add bookmarks pointing to specific pages, nest them hierarchically, and rename them. Bookmarks appear in the navigation pane of PDF readers, making long documents easy to navigate.',
    howToUse: [
      'Upload your PDF to view existing bookmarks (if any).',
      'Click "Add Bookmark" to create a new entry at the current page.',
      'Drag bookmarks to reorder or nest them as parent/child.',
      'Rename bookmarks by clicking the title.',
      'Click "Save Bookmarks" and download the updated PDF.'
    ],
    tips: [
      'Create a hierarchical structure: Chapter > Section > Subsection for best navigation.',
      'Bookmarks work in all modern PDF readers (Adobe, Chrome, Edge, Preview, etc.).'
    ],
    faq: [
      { q: 'Can I auto-generate bookmarks from headings?', a: 'Not currently. Bookmarks are created manually. For structured documents, consider adding bookmarks in your source application before exporting to PDF.' },
      { q: 'Do bookmarks work on mobile PDF readers?', a: 'Yes, most mobile PDF apps (Adobe Reader, Apple Books, Google Drive) display and navigate bookmarks.' }
    ]
  },
  { id: 'pdf-annotate', slug: 'pdf-annotate', name: 'PDF Annotate', short: 'Highlight & underline', description: 'Highlight, underline, and add text annotations to PDF pages.', category: 'pdf', sub: 'edit', icon: FaHighlighter, accept: ['application/pdf'], popular: true, keywords: ['annotate', 'highlight', 'underline', 'text', 'markup'],
    whatItDoes: 'PDF Annotate lets you add highlights, underlines, strikethroughs, and text notes to any PDF page. Choose colors, opacity, and annotation types. Annotations are saved into the PDF and remain editable in other PDF readers. Perfect for document review, study notes, or collaborative feedback.',
    howToUse: [
      'Upload your PDF and navigate to the page you want to annotate.',
      'Select a tool: Highlight, Underline, Strikethrough, or Text Note.',
      'Choose color and opacity, then click and drag over text or click for notes.',
      'Click "Save Annotations" and download the annotated PDF.'
    ],
    tips: [
      'Use different colors for different types of feedback (e.g., yellow for questions, green for approvals).',
      'Text notes appear as clickable icons — hover to read, click to edit.'
    ],
    faq: [
      { q: 'Can others edit my annotations?', a: 'Yes, annotations are saved as standard PDF annotations and remain editable in any compatible PDF reader.' },
      { q: 'Does it work on scanned PDFs?', a: 'Yes, but you can only annotate over the page image — text selection highlighting won\'t work on image-only pages.' }
    ]
  },
  { id: 'pdf-to-word', slug: 'pdf-to-word', name: 'PDF to Word', short: 'PDF → DOCX', description: 'Convert PDF documents to editable Word (.docx) files with text extraction.', category: 'pdf', sub: 'convert', icon: FaFileWord, accept: ['application/pdf'], popular: true, keywords: ['word', 'docx', 'convert', 'editable'],
    whatItDoes: 'PDF to Word extracts document text and structural layout from PDF files into editable Microsoft Word (.docx) documents.',
    howToUse: [
      'Select or drop your PDF document into the tool.',
      'Click "Convert to Word" to parse document structures.',
      'Download your generated editable .docx document.'
    ],
    tips: [
      'Works best on text-native PDFs created digitally rather than image scans.'
    ],
    faq: [
      { q: 'Can I edit the converted Word document in Microsoft Office?', a: 'Yes. The output is a standard .docx file compatible with Word, Google Docs, and LibreOffice.' }
    ]
  },
  { id: 'pdf-compress-advanced', slug: 'pdf-compress-advanced', name: 'Advanced Compression', short: 'Multi-pass compress', description: 'Advanced PDF compression with DPI control, quality presets, and multi-pass optimization.', category: 'pdf', sub: 'compress', icon: FaSlidersH, accept: ['application/pdf'], keywords: ['compress', 'optimize', 'dpi', 'quality', 'advanced'] },


  // ---------- IMAGE ----------
  { id: 'resize-image', slug: 'resize-image', name: 'Resize Image', short: 'Change dimensions', description: 'Resize images by pixels or percent with aspect-ratio lock and high-quality scaling.', category: 'image', sub: 'resize', icon: FaExpandArrowsAlt, accept: IMG, popular: true, keywords: ['scale', 'dimensions', 'pixels'],
    whatItDoes: 'Resize Image modifies the width and height dimensions of your photos in pixels or percentages. High-quality HTML5 Canvas resampling ensures smooth scaling.',
    howToUse: [
      'Select or drop your photo into the resize canvas area.',
      'Enter target width or height values in pixels, or scale by a percentage ratio.',
      'Keep aspect ratio locked to preserve original photo proportions without distortion.',
      'Click "Resize Image" and download your scaled image.'
    ],
    tips: [
      'Lock aspect ratio to avoid stretching or squeezing your image.',
      'Downscaling photos reduces overall file size significantly.'
    ],
    faq: [
      { q: 'Will resizing reduce image quality?', a: 'Upscaling adds pixels through interpolation which can soften details. Downscaling is generally lossless. The tool uses high-quality Lanczos resampling for best results.' },
      { q: 'What dimensions should I use for social media?', a: 'Each platform has recommended sizes. Instagram posts work best at 1080x1080, Facebook covers at 820x312, and YouTube thumbnails at 1280x720.' },
    ]
  },
  { id: 'compress-image', slug: 'compress-image', name: 'Compress Image', short: 'Reduce size', description: 'Compress images with before/after slider, quality preview and preset profiles.', category: 'image', sub: 'compress', icon: FaCompressAlt, accept: IMG, popular: true, keywords: ['optimize', 'smaller', 'quality'],
    whatItDoes: 'Compress Image shrinks photo file size while keeping visual details intact. Live before-and-after image previews let you fine-tune the compression quality slider.',
    howToUse: [
      'Drop your JPEG, PNG, or WebP photo into the compressor.',
      'Adjust the quality slider (0-100%) while watching the instant visual preview.',
      'Compare original vs compressed file sizes in real time.',
      'Click "Download Compressed Image".'
    ],
    tips: [
      'Setting quality to 80-85% typically cuts file size by half with zero visible detail loss.',
      'WebP format delivers better compression than JPEG or PNG.'
    ],
    faq: [
      { q: 'What compression format is used?', a: 'JPEG uses lossy DCT compression. PNG uses DEFLATE. WebP combines both methods. The tool chooses the best format based on your input.' },
      { q: 'How much can I reduce file size?', a: 'Typically 40-70% reduction with minimal visible quality loss. The before/after slider lets you find the sweet spot for your specific image.' },
    ]
  },
  { id: 'convert-image', slug: 'convert-image', name: 'Convert Format', short: 'PNG/JPG/WebP', description: 'Convert between PNG, JPEG, WebP and BMP with quality control.', category: 'image', sub: 'convert', icon: FaExchangeAlt, accept: IMG, popular: true, keywords: ['webp', 'png', 'jpg', 'format'],
    whatItDoes: 'Convert Format changes your image file types between PNG, JPEG, WebP, GIF, and BMP formats instantly inside your browser.',
    howToUse: [
      'Select the image file you wish to convert.',
      'Choose your target output format (PNG, JPEG, or WebP).',
      'Set output image quality preferences.',
      'Click "Convert Format" and download the new file.'
    ],
    tips: [
      'Use PNG when converting images with transparent backgrounds.',
      'Convert to WebP for modern web performance gains.'
    ],
    faq: [
      { q: 'Which format should I choose?', a: 'PNG for transparency and sharp graphics. JPEG for photos with smaller file sizes. WebP for best compression with quality. BMP for lossless but large files.' },
      { q: 'Does conversion lose quality?', a: 'PNG to JPEG conversion is lossy due to color space differences. PNG to WebP can be lossless. All conversions preserve the original resolution.' },
    ]
  },
  { id: 'crop-image', slug: 'crop-image', name: 'Crop & Rotate', short: 'Trim & turn', description: 'Crop with free or fixed aspect ratios and rotate/flip images.', category: 'image', sub: 'resize', icon: FaCropAlt, accept: IMG, keywords: ['trim', 'cut', 'rotate', 'flip'],
    whatItDoes: 'Crop & Rotate lets you trim images to custom or preset aspect ratios, rotate by 90-degree increments, and flip horizontally or vertically. The visual crop selector shows the exact pixel dimensions as you adjust.',
    howToUse: [
      'Upload your image and view the preview.',
      'Drag the crop handles to select the area to keep, or choose a preset aspect ratio (1:1, 4:3, 16:9, etc.).',
      'Use the rotate and flip buttons to adjust orientation.',
      'Click "Crop Image" and download the result.'
    ],
    tips: [
      'Hold Shift while dragging to maintain the current aspect ratio.',
      'Use presets for common formats like Instagram (1:1), YouTube thumbnails (16:9), or passport photos.'
    ],
    faq: [
      { q: 'Can I crop to exact pixel dimensions?', a: 'Yes, enter exact width and height values in the crop controls for pixel-perfect cropping.' },
      { q: 'Does cropping reduce image quality?', a: 'No, cropping only removes pixels — the remaining pixels are unchanged. Quality is identical to the original.' }
    ]
  },
  { id: 'passport-photo', slug: 'passport-photo', name: 'Passport Photo', short: 'ID photo maker', description: 'Create compliant ID photos (Passport, Visa, Aadhaar, PAN) with guide overlays.', category: 'image', sub: 'create', icon: FaIdCard, accept: IMG, keywords: ['id', 'visa', 'aadhaar', 'pan'],
    whatItDoes: 'Passport Photo creates compliant ID photos for multiple countries and document types (US Passport, Indian Aadhaar/PAN, Schengen Visa, UK Passport, etc.). The tool overlays guide frames showing exact face positioning requirements and automatically crops to the correct dimensions.',
    howToUse: [
      'Upload a selfie or portrait photo taken against a plain light background.',
      'Select your country and document type from the preset list.',
      'The tool overlays guide frames — adjust zoom and position to fit your face within the oval.',
      'Click "Generate Photo" to create the compliant ID photo.',
      'Download the print-ready image (multiple copies on 4x6 or A4 layout available).'
    ],
    tips: [
      'Take the photo in natural daylight facing a window — avoid shadows on the face.',
      'Remove glasses, hats, and keep a neutral expression for best compliance.',
      'Print on photo-quality paper at actual size (do not scale in print dialog).'
    ],
    faq: [
      { q: 'Which countries are supported?', a: 'US, India (Passport, Aadhaar, PAN), UK, EU/Schengen, Canada, Australia, and more. The full list is in the tool dropdown.' },
      { q: 'Will this guarantee my photo is accepted?', a: 'The tool follows official specifications, but final acceptance depends on the issuing authority. Always verify current requirements before submitting.' }
    ]
  },
  { id: 'image-to-base64', slug: 'image-to-base64', name: 'Image to Base64', short: 'Data URI', description: 'Convert an image to a Base64 data URI for inline embedding.', category: 'image', sub: 'convert', icon: FaCode, accept: IMG, keywords: ['datauri', 'encode', 'inline'],
    whatItDoes: 'Image to Base64 converts any image file into a Base64-encoded data URI string. This allows you to embed images directly in HTML, CSS, or JSON without hosting a separate image file. Supports PNG, JPEG, WebP, GIF, BMP, and SVG.',
    howToUse: [
      'Upload or drag your image file into the tool.',
      'The Base64 string generates instantly with the proper data URI prefix.',
      'Click "Copy" to copy the full data URI to your clipboard.',
      'Paste into your HTML <img src="...">, CSS background-image, or JSON.'
    ],
    tips: [
      'Best for small images (icons, logos, small graphics) — large images create very long strings.',
      'Compress your image first to reduce the Base64 string length.'
    ],
    faq: [
      { q: 'What is the maximum file size?', a: 'There is no hard limit, but Base64 increases file size by ~33%. Files over 1MB will produce very long strings that may cause performance issues.' },
      { q: 'Does this work with SVG?', a: 'Yes, SVG files are converted to Base64 just like raster images.' }
    ]
  },
  { id: 'remove-background', slug: 'remove-background', name: 'Remove Background', short: 'Cut out subject', description: 'Remove solid/near-solid backgrounds with a chroma threshold and edge feathering.', category: 'image', sub: 'edit', icon: FaCut, accept: IMG, keywords: ['transparent', 'cutout', 'bg'],
    whatItDoes: 'Remove Background (Classic) uses color-based segmentation to remove solid or near-solid color backgrounds. Adjust the chroma key threshold and edge feathering to cleanly separate the subject from the background. Best for product photos, graphics, and images with uniform backgrounds.',
    howToUse: [
      'Upload an image with a solid or uniform background color.',
      'Adjust the threshold slider to match the background color.',
      'Fine-tune edge feathering for smooth transitions.',
      'Click "Remove Background" and download the transparent PNG.'
    ],
    tips: [
      'Works best with high-contrast backgrounds (white, green screen, solid colors).',
      'For complex backgrounds, use the AI Background Remover instead.'
    ],
    faq: [
      { q: 'How is this different from the AI Background Remover?', a: 'This uses traditional color-based chroma keying. The AI version uses machine learning to detect subjects in complex scenes.' },
      { q: 'Can I remove a gradient background?', a: 'No, this tool works best with solid colors. Gradients require the AI Background Remover.' }
    ]
  },
  { id: 'watermark-image', slug: 'watermark-image', name: 'Watermark Image', short: 'Add text mark', description: 'Add a tiled or single text watermark with opacity and rotation.', category: 'image', sub: 'edit', icon: FaStamp, accept: IMG, keywords: ['brand', 'overlay', 'copyright'],
    whatItDoes: 'Watermark Image adds text watermarks to your photos for copyright protection or branding. Choose single placement (center, corner) or tiled repeat across the entire image. Customize font, size, color, opacity, rotation, and spacing.',
    howToUse: [
      'Upload your image.',
      'Enter the watermark text (e.g., your name, copyright symbol, website).',
      'Choose placement: Single (center/corner) or Tiled (repeating pattern).',
      'Adjust font, size, color, opacity, and rotation angle.',
      'Click "Apply Watermark" and download the protected image.'
    ],
    tips: [
      'Use 20-30% opacity for a subtle but visible watermark.',
      'Diagonal tiled watermarks are harder to remove than single corner marks.'
    ],
    faq: [
      { q: 'Can I use an image/logo as a watermark?', a: 'This tool only supports text watermarks. For image watermarks, use the PDF Watermark tool with an image-based PDF, or overlay in an image editor.' },
      { q: 'Is the watermark permanent?', a: 'Yes, the watermark is baked into the image pixels. Always keep an unwatermarked original.' }
    ]
  },
  { id: 'color-picker', slug: 'color-picker', name: 'Color Picker', short: 'Extract palette', description: 'Pick colors from an image and extract a dominant color palette.', category: 'image', sub: 'analyze', icon: FaEyeDropper, accept: IMG, keywords: ['palette', 'eyedropper', 'hex'],
    whatItDoes: 'Color Picker lets you click any pixel in an image to get its exact color value (HEX, RGB, HSL). It also automatically extracts the dominant color palette using k-means clustering, showing the most representative colors with their percentages.',
    howToUse: [
      'Upload an image.',
      'Click anywhere on the image to pick a specific color — values display instantly.',
      'View the auto-extracted dominant palette below (5-10 colors).',
      'Click any palette color to copy its HEX/RGB/HSL values.'
    ],
    tips: [
      'Use the extracted palette for design consistency — match your UI colors to your brand imagery.',
      'The eyedropper works on any image format including SVG.'
    ],
    faq: [
      { q: 'How many colors are in the extracted palette?', a: 'The tool extracts 8 dominant colors by default, ranked by pixel coverage.' },
      { q: 'Can I export the palette?', a: 'Click individual colors to copy values. For bulk export, use the Color Palette Extractor tool which offers more formats.' }
    ]
  },
  { id: 'image-metadata', slug: 'image-metadata', name: 'Image Metadata', short: 'View EXIF', description: 'Inspect EXIF, GPS and camera metadata embedded in your photos.', category: 'image', sub: 'analyze', icon: FaInfoCircle, accept: IMG, keywords: ['exif', 'gps', 'camera'],
    whatItDoes: 'Image Metadata reads and displays all EXIF data embedded in your photos: camera make/model, exposure settings (ISO, aperture, shutter speed), focal length, GPS coordinates, date/time, and more. Also shows a map preview if GPS data is present.',
    howToUse: [
      'Upload a JPEG, TIFF, or HEIC image.',
      'View all metadata organized by category: Camera, Exposure, GPS, Date/Time, etc.',
      'Click "Remove Metadata" to strip all EXIF data and download a clean copy (privacy protection).'
    ],
    tips: [
      'Always check metadata before sharing photos publicly — GPS data can reveal your location.',
      'Screenshot images typically have no EXIF data.'
    ],
    faq: [
      { q: 'Does this work with PNG?', a: 'PNG can store metadata but uses a different format (tEXt chunks). This tool focuses on JPEG/HEIC EXIF data.' },
      { q: 'Is my image uploaded?', a: 'No, all EXIF reading happens locally in your browser using the exifr library.' }
    ]
  },
  { id: 'collage-maker', slug: 'collage-maker', name: 'Collage Maker', short: 'Photo grid', description: 'Arrange multiple photos into a grid collage with spacing and background.', category: 'image', sub: 'create', icon: FaThLarge, accept: IMG, multiple: true, keywords: ['grid', 'montage', 'photos'],
    whatItDoes: 'Collage Maker combines multiple photos into a single grid layout. Choose from preset grid templates (2x2, 3x3, custom rows/columns), adjust spacing, border radius, and background color. Photos auto-fill cells but can be swapped by dragging.',
    howToUse: [
      'Upload 2 or more images (drag to reorder before starting).',
      'Select a grid layout or set custom rows/columns.',
      'Adjust spacing, border radius, and background color.',
      'Drag photos between cells to rearrange.',
      'Click "Create Collage" and download the result.'
    ],
    tips: [
      'Use images with similar aspect ratios for the cleanest grid.',
      'Square (1:1) grids work best for Instagram-ready collages.'
    ],
    faq: [
      { q: 'How many images can I use?', a: 'Up to 20 images. More images create smaller cells — 9-12 is ideal for most layouts.' },
      { q: 'Can I set a custom output resolution?', a: 'The output resolution is determined by the grid dimensions and cell count. For higher resolution, use fewer cells or larger source images.' }
    ]
  },
  { id: 'image-exif-editor', slug: 'image-exif-editor', name: 'Image Metadata Editor', short: 'View/Remove EXIF', description: 'View and remove EXIF metadata from photos. Protect your privacy by stripping GPS, camera info and other embedded data.', category: 'image', sub: 'analyze', icon: FaPen, accept: IMG, keywords: ['exif', 'metadata', 'gps', 'privacy', 'strip'],
    whatItDoes: 'Image Metadata Editor lets you view all EXIF data in your photos and selectively remove sensitive fields (GPS location, camera serial number, timestamps) or strip all metadata entirely. Essential for privacy before sharing photos online.',
    howToUse: [
      'Upload your photo to view current EXIF data.',
      'Review each field — GPS, Camera, Date/Time, Software, etc.',
      'Click "Remove All Metadata" to strip everything, or select specific fields to keep.',
      'Download the privacy-cleaned image.'
    ],
    tips: [
      'Always strip GPS data before posting photos from home or sensitive locations.',
      'Camera serial numbers can link photos to your specific device.'
    ],
    faq: [
      { q: 'Does removing metadata reduce image quality?', a: 'No, only the metadata headers are removed. The image pixels are untouched.' },
      { q: 'Can I add/edit metadata?', a: 'This tool only removes metadata. For adding custom metadata, use a dedicated EXIF editor.' }
    ]
  },
  { id: 'meme-generator', slug: 'meme-generator', name: 'Meme Generator', short: 'Add text to images', description: 'Add top and bottom text overlays to any image. Custom font size, colors, and stroke width.', category: 'image', sub: 'create', icon: FaLaugh, accept: IMG, keywords: ['meme', 'text', 'overlay', 'caption', 'funny'],
    whatItDoes: 'Meme Generator creates classic top-text/bottom-text image macros. Upload any image, add customizable text captions with Impact font (meme standard), adjust font size, color, stroke width, and text position. Download instantly for sharing.',
    howToUse: [
      'Upload your base image (the "meme template").',
      'Enter top text and bottom text.',
      'Adjust font size, color (white with black stroke is classic), and stroke width.',
      'Fine-tune vertical position if needed.',
      'Click "Generate Meme" and download.'
    ],
    tips: [
      'Keep text short and punchy — classic memes use few words.',
      'All caps with white fill and black stroke is the standard meme style.'
    ],
    faq: [
      { q: 'Can I add more than two text areas?', a: 'This tool only supports top and bottom text. For complex layouts, use an image editor.' },
      { q: 'Are there built-in meme templates?', a: 'No, you provide your own base image. Popular templates are easily found online.' }
    ]
  },
  { id: 'image-compress-batch', slug: 'image-compress-batch', name: 'Batch Image Compressor', short: 'Compress many at once', description: 'Compress multiple images simultaneously with quality control. Download individually or as ZIP.', category: 'image', sub: 'compress', icon: FaLayerGroup, accept: IMG, multiple: true, keywords: ['compress', 'batch', 'optimize', 'zip'],
    whatItDoes: 'Batch Image Compressor processes multiple images at once with the same compression settings. Upload up to 50 images, set a global quality level or target file size, and download all compressed images individually or as a single ZIP archive. Perfect for preparing product photos, blog images, or screenshot collections.',
    howToUse: [
      'Drag and drop multiple images (up to 50) or click to select.',
      'Set quality level (1-100) or use a preset: Web (80), Social (75), Archive (90).',
      'Optionally set a target file size per image.',
      'Click "Compress All" — progress shows per-image.',
      'Download individually or "Download All as ZIP".'
    ],
    tips: [
      'Start with quality 80 — it\'s the sweet spot for most web images.',
      'Always keep your originals — compression is lossy and irreversible.'
    ],
    faq: [
      { q: 'Can I set different quality per image?', a: 'No, this tool applies the same settings to all images. Use the single Compress Image tool for per-image control.' },
      { q: 'What formats are supported?', a: 'JPEG, PNG, WebP, BMP. Output format matches input by default, or convert all to WebP for maximum savings.' }
    ]
  },
  { id: 'background-remover', slug: 'background-remover', name: 'Background Remover (AI)', short: 'Remove backgrounds', description: 'Remove image backgrounds using AI. Runs entirely in your browser — no server uploads.', category: 'image', sub: 'edit', icon: FaUserSlash, accept: IMG, popular: true, offline: false, keywords: ['background', 'remove', 'ai', 'transparent', 'cutout'],
    whatItDoes: 'Background Remover (AI) isolates human figures or product subjects and eliminates background areas using browser-side AI segmentation.',
    howToUse: [
      'Upload a portrait photo or subject picture.',
      'Wait for the WebAssembly AI segmentation model to process the image.',
      'Download your cutout graphic with a transparent PNG background.'
    ],
    tips: [
      'Works best on subjects with distinct color contrast against backgrounds.',
      'All AI computation runs 100% locally inside your browser engine.'
    ],
    faq: [
      { q: 'How accurate is background removal?', a: 'The AI model handles most subjects well. Clean backgrounds with good contrast produce the best results. Complex scenes with similar foreground/background colors may need manual touch-up.' },
      { q: 'Does it work with complex backgrounds?', a: 'Yes, but results vary. Simple solid-color backgrounds give perfect results. Busy backgrounds with similar colors to the subject may leave artifacts.' },
      { q: 'Is my image uploaded to a server?', a: 'No. The AI model runs entirely in your browser using WebAssembly. Your image never leaves your device.' },
    ]
  },
  { id: 'image-upscaler', slug: 'image-upscaler', name: 'Image Upscaler', short: '2x/3x/4x upscale', description: 'Upscale images to 2x, 3x, or 4x resolution with high-quality smoothing.', category: 'image', sub: 'resize', icon: FaArrowUp, accept: IMG, keywords: ['upscale', 'resize', 'resolution', 'enlarge', 'hd'] },
  { id: 'signature-maker', slug: 'signature-maker', name: 'Signature Maker', short: 'Draw/type signature', description: 'Draw, type, or upload a signature. Export as transparent PNG or white-background JPG with a paper-like canvas.', category: 'image', sub: 'create', icon: FaSignature, popular: true, isNew: true, offline: false, keywords: ['signature', 'draw', 'sign', 'autograph'],
    whatItDoes: 'Signature Maker generates clean digital signatures for documents. Draw with mouse/stylus, type with handwriting typography, or clean up an uploaded photo of your physical signature.',
    howToUse: [
      'Choose signature mode: Draw, Type, or Upload Image.',
      'Customize stroke thickness, ink color, or script font style.',
      'Click "Export Signature" to generate a high-res graphic.',
      'Download as transparent PNG or white background JPG.'
    ],
    tips: [
      'Transparent PNGs allow signing digital PDF forms seamlessly.',
      'Use high contrast ink colors (black or dark blue) for official forms.'
    ],
    faq: [
      { q: 'Can I upload a signature image?', a: 'Yes. You can draw, type with font styles, or upload an existing signature image. All three methods produce high-quality exports.' },
      { q: 'Is my signature stored anywhere?', a: 'No. Your signature is processed entirely in your browser. Nothing is uploaded or stored on any server.' },
      { q: 'What file format should I export?', a: 'PNG with transparent background for digital documents. JPG with white background for printing. Both are high-resolution exports.' },
    ]
  },
  { id: 'increase-image-size', slug: 'increase-image-size', name: 'Increase Image Size', short: 'Upscale to target KB', description: 'Increase image dimensions and auto-adjust quality to hit a target file size. Presets from 50 KB to 2 MB.', category: 'image', sub: 'resize', icon: FaArrowUp, popular: true, isNew: true, keywords: ['increase', 'upscale', 'kb', 'size', 'enlarge'] },
  { id: 'social-media-resizer', slug: 'social-media-resizer', name: 'Social Media Resizer', short: 'Platform presets', description: 'Resize images for Instagram, Facebook, YouTube, Twitter, LinkedIn, Pinterest, WhatsApp and TikTok. 17 presets with cover/contain/stretch fit.', category: 'image', sub: 'resize', icon: FaThLarge, popular: true, isNew: true, keywords: ['social', 'media', 'instagram', 'facebook', 'youtube', 'twitter', 'linkedin', 'preset'],
    whatItDoes: 'Social Media Resizer scales and crops photos to exact recommended image dimensions for Instagram, Facebook, YouTube, LinkedIn, X/Twitter, Pinterest, and TikTok.',
    howToUse: [
      'Select or drop your photo into the social media canvas.',
      'Select a platform preset (e.g. Instagram Post 1080x1080, YouTube Thumbnail 1280x720).',
      'Choose fitting modes: Cover, Contain, or Stretch.',
      'Click "Export Resized Image" to download.'
    ],
    tips: [
      'Cover mode crops edges to fill exact social media frame aspect ratios.',
      'Contain mode adds letterbox padding to preserve complete photos.'
    ],
    faq: [
      { q: 'What social media platforms are supported?', a: 'Instagram, Facebook, YouTube, X/Twitter, LinkedIn, Pinterest, WhatsApp, and TikTok presets are included.' }
    ]
  },
  { id: 'face-blur', slug: 'face-blur', name: 'Face Blur', short: 'Blur/pixelate regions', description: 'Click to place blur, pixelate or grayscale regions over images. Adjustable radius and intensity. Remove or undo per region.', category: 'image', sub: 'edit', icon: FaEyeSlash, popular: true, isNew: true, keywords: ['blur', 'face', 'pixelate', 'privacy', 'censor', 'region'] },
  { id: 'resize-to-specific', slug: 'resize-to-specific', name: 'Resize to 3.5×4.5cm', short: 'Indian docs size', description: 'Batch resize images to 3.5×4.5cm (Indian Passport/Visa/ID size) with DPI control (300/600) and cover/contain fit. Up to 10 images.', category: 'image', sub: 'resize', icon: FaRuler, popular: true, isNew: true, keywords: ['3.5', '4.5', 'passport', 'indian', 'visa', 'document', 'id', 'dpi'] },

  // ---------- QR ----------
  { id: 'qr-generator', slug: 'qr-generator', name: 'QR Generator', short: 'Create QR codes', description: 'Generate QR codes for URL, WiFi, vCard, email, SMS, geo, events and more.', category: 'qr', sub: 'generate', icon: FaQrcode, popular: true, keywords: ['barcode', 'wifi', 'vcard', 'url'],
    whatItDoes: 'QR Generator creates vector-sharp QR codes for website URLs, WiFi access credentials, vCard contact cards, email addresses, SMS messages, and plain text.',
    howToUse: [
      'Select your QR code data type (URL, WiFi, Contact vCard, Plain Text).',
      'Enter the corresponding information into the field inputs.',
      'Customize QR block color and background color schemes.',
      'Download your generated QR code as PNG image or SVG vector.'
    ],
    tips: [
      'Download SVG vector files if you plan to print QR codes on posters or banners.',
      'Test your QR code with a mobile camera before printing.'
    ],
    faq: [
      { q: 'What data can QR codes contain?', a: 'URLs, plain text, WiFi credentials, vCard contact info, email addresses, SMS messages, phone numbers, geo coordinates, and calendar events.' },
      { q: 'Can I customize QR code colors?', a: 'Yes. Use the QR Customizer tool to change foreground/background colors, add gradients, rounded modules, and even embed a logo in the center.' },
    ]
  },
  { id: 'qr-scanner', slug: 'qr-scanner', name: 'QR Scanner', short: 'Read QR codes', description: 'Scan QR codes from your camera or an uploaded image.', category: 'qr', sub: 'scan', icon: FaSearch, accept: IMG, keywords: ['read', 'decode', 'camera'],
    whatItDoes: 'QR Scanner reads QR codes from your device camera in real-time, or from uploaded image files. Point your camera at a QR code and the decoded content appears instantly. For images, drag and drop a photo containing a QR code to extract the data.',
    howToUse: [
      'Allow camera permission when prompted (for live scanning).',
      'Point your camera at a QR code — it auto-detects and decodes.',
      'Or click "Upload Image" to scan a QR code from a saved photo.',
      'Copy the decoded text, open URLs directly, or save contact info.'
    ],
    tips: [
      'Ensure good lighting for camera scanning — QR codes need contrast.',
      'Hold the camera steady and at a distance where the QR code fills 50-70% of the viewfinder.'
    ],
    faq: [
      { q: 'Does it work on desktop without a camera?', a: 'Yes, use the "Upload Image" option to scan QR codes from screenshots or saved photos.' },
      { q: 'Can it scan barcodes too?', a: 'This tool is optimized for QR codes. For 1D barcodes (UPC, EAN, Code128), use a dedicated barcode scanner app.' }
    ]
  },
  { id: 'qr-batch', slug: 'qr-batch', name: 'QR Batch', short: 'Bulk generate', description: 'Generate many QR codes at once from a list and download them as a ZIP.', category: 'qr', sub: 'generate', icon: FaClone, keywords: ['bulk', 'multiple', 'csv'],
    whatItDoes: 'QR Batch creates multiple QR codes from a list of data entries. Paste a list (one per line) or upload a CSV file, choose the QR code type (URL, text, etc.), customize appearance, and download all codes as individual PNG files in a ZIP archive. Ideal for event tickets, product labels, or inventory tracking.',
    howToUse: [
      'Enter data line-by-line in the text area, or upload a CSV file.',
      'Select the QR code type (all codes use the same type).',
      'Customize size, colors, and error correction level.',
      'Click "Generate Batch" and wait for processing.',
      'Download the ZIP file containing all QR code images.'
    ],
    tips: [
      'For CSV uploads, the first column is used as the QR code data.',
      'Use shorter data for smaller, more scannable QR codes.'
    ],
    faq: [
      { q: 'How many QR codes can I generate at once?', a: 'Up to 500 codes per batch. For larger quantities, run multiple batches.' },
      { q: 'Can each QR code have different data?', a: 'Yes, each line in your input becomes a separate QR code with its own data.' }
    ]
  },
  { id: 'qr-customizer', slug: 'qr-customizer', name: 'QR Customizer', short: 'Styled QR codes', description: 'Create QR codes with custom colors, gradients, rounded modules, and center logo.', category: 'qr', sub: 'generate', icon: FaPalette, popular: true, keywords: ['custom', 'gradient', 'logo', 'styled', 'design'],
    whatItDoes: 'QR Customizer creates visually branded QR codes. Beyond basic colors, apply gradients (linear, radial), round the module corners for a softer look, and embed a logo/image in the center. The QR code remains fully scannable thanks to automatic error correction adjustment.',
    howToUse: [
      'Enter the data to encode (URL, text, WiFi, etc.).',
      'Choose foreground/background colors or apply a gradient.',
      'Adjust module style: square, rounded, or dots.',
      'Upload a logo for the center (auto-resized with padding).',
      'Set error correction level (H recommended for logos).',
      'Download as PNG or SVG.'
    ],
    tips: [
      'Always test the customized QR code with multiple scanners before printing.',
      'Keep logo size under 30% of QR code width for reliable scanning.'
    ],
    faq: [
      { q: 'Does adding a logo break the QR code?', a: 'No, if you use error correction level H (30% recovery). The tool automatically recommends H when a logo is added.' },
      { q: 'Can I use the SVG for large format printing?', a: 'Yes, SVG is vector-based and scales infinitely without quality loss. Perfect for banners, posters, and vehicle wraps.' }
    ]
  },
  { id: 'barcode-generator', slug: 'barcode-generator', name: 'Barcode Generator', short: 'Code128 / EAN-13 / Code39', description: 'Generate barcodes in Code 128, EAN-13, or Code 39 format with custom colors.', category: 'qr', sub: 'generate', icon: FaBarcode, keywords: ['barcode', 'code128', 'ean13', 'code39', 'gs1'],
    whatItDoes: 'Barcode Generator creates standard 1D barcodes: Code 128 (alphanumeric, variable length), EAN-13 (13-digit retail product codes), and Code 39 (alphanumeric, fixed patterns). Customize bar color, background, height, and text display. Download as PNG or SVG.',
    howToUse: [
      'Select barcode type: Code 128, EAN-13, or Code 39.',
      'Enter the data to encode (numeric for EAN-13, alphanumeric for others).',
      'Customize bar color, background, height, and text visibility.',
      'Click "Generate Barcode" and download as PNG or SVG.'
    ],
    tips: [
      'EAN-13 requires exactly 12 digits (the 13th check digit is calculated automatically).',
      'Code 128 is best for general-purpose alphanumeric encoding.'
    ],
    faq: [
      { q: 'Can I generate ISBN barcodes?', a: 'Yes, ISBN-13 is a subset of EAN-13. Enter the 13-digit ISBN and select EAN-13.' },
      { q: 'Are these barcodes scannable by retail scanners?', a: 'Yes, they follow the official specifications. Print at sufficient resolution (300 DPI) and test before mass production.' }
    ]
  },

  // ---------- UTILITY ----------
  { id: 'file-size', slug: 'file-size', name: 'File Size Calculator', short: 'Bytes/KB/MB', description: 'Convert and calculate file sizes across units with transfer-time estimates.', category: 'utility', sub: 'calculators', icon: FaHdd, keywords: ['bytes', 'kb', 'mb', 'units'],
    whatItDoes: 'File Size Calculator converts between bytes, KB, MB, GB, TB, and beyond. Enter a value in any unit and instantly see the equivalent in all other units. Also estimates transfer times for common connection speeds (56k, DSL, cable, fiber, 5G).',
    howToUse: [
      'Enter a file size in any unit (e.g., 1.5 GB, 500 MB, 2000000 bytes).',
      'All other units update instantly.',
      'View transfer time estimates for various connection speeds below.'
    ],
    tips: [
      'Use this to estimate upload/download times before transferring large files.',
      'Remember: 1 KB = 1024 bytes (binary), but storage often uses 1000 (decimal).'
    ],
    faq: [
      { q: 'Which unit standard does this use?', a: 'Binary (1024-based) by default, which is standard for RAM and OS file sizes. Storage manufacturers use decimal (1000-based).' },
      { q: 'Can I calculate folder sizes?', a: 'This converts single values. For folder sizes, use the Document Checker tool on a ZIP of the folder.' }
    ]
  },
  { id: 'document-size', slug: 'document-size', name: 'Document Checker', short: 'Inspect files', description: 'Drop any file to inspect its exact size, type and dimensions.', category: 'utility', sub: 'calculators', icon: FaSearch, accept: ['*/*'], keywords: ['inspect', 'check', 'info'],
    whatItDoes: 'Document Checker analyzes any file you drop into it and displays: exact file size (bytes and human-readable), MIME type, file extension, and for images/PDFs — dimensions, page count, and color profile. No upload — all analysis happens locally.',
    howToUse: [
      'Drag any file onto the drop zone, or click to select.',
      'View instant results: size, type, dimensions (if applicable).',
      'For images: width, height, aspect ratio, color space.',
      'For PDFs: page count, page size, metadata.'
    ],
    tips: [
      'Use this to verify file properties before uploading to services with strict requirements.',
      'Works on any file type — images, PDFs, documents, videos, archives, code files.'
    ],
    faq: [
      { q: 'Is my file uploaded?', a: 'No. All analysis uses the browser\'s File API — the file never leaves your device.' },
      { q: 'What file types support dimension detection?', a: 'Images (PNG, JPEG, WebP, GIF, BMP, SVG), PDFs, and videos (if browser supports).' }
    ]
  },
  { id: 'base64', slug: 'base64', name: 'Base64 Encode/Decode', short: 'Text & files', description: 'Encode or decode text and files to/from Base64.', category: 'dev', sub: 'converters', icon: FaCode, keywords: ['encode', 'decode', 'datauri'],
    whatItDoes: 'Base64 Encode/Decode converts text or binary files to Base64 strings and back. Encode text for data URLs, JSON embedding, or email attachments. Decode Base64 strings to recover original text or download as a file. Supports files up to 50MB.',
    howToUse: [
      'Select mode: Encode (text/file → Base64) or Decode (Base64 → text/file).',
      'For encoding: paste text or upload a file.',
      'For decoding: paste a Base64 string.',
      'Click Convert — result appears instantly.',
      'Copy text result or download decoded file.'
    ],
    tips: [
      'Base64 increases size by ~33%. Use for small assets only (icons, inline CSS images).',
      'The tool detects if decoded data is text or binary and offers appropriate download.'
    ],
    faq: [
      { q: 'Is there a file size limit?', a: 'Yes, 50MB max for file encoding. Text input has no practical limit.' },
      { q: 'Can I decode a data URI?', a: 'Yes, paste the full data URI (e.g., data:image/png;base64,...) and it will auto-detect and decode.' }
    ]
  },
  { id: 'text-counter', slug: 'text-counter', name: 'Text Counter', short: 'Words & chars', description: 'Count characters, words, sentences, paragraphs and reading time.', category: 'utility', sub: 'text', icon: FaFont, keywords: ['word count', 'characters', 'reading time'],
    whatItDoes: 'Text Counter analyzes your text in real-time: characters (with/without spaces), words, sentences, paragraphs, lines, and estimated reading/speaking time. Also shows keyword density for SEO optimization. Works completely offline.',
    howToUse: [
      'Paste or type text into the editor.',
      'All counts update instantly as you type.',
      'View reading time (avg 200 WPM) and speaking time (avg 130 WPM).',
      'Check keyword density in the sidebar for SEO.'
    ],
    tips: [
      'Use reading time estimates for blog posts, speeches, and presentation planning.',
      'Keyword density helps avoid over-optimization penalties in SEO.'
    ],
    faq: [
      { q: 'What counts as a word?', a: 'Sequences separated by whitespace. Hyphenated words count as one.' },
      { q: 'Does it count words in code?', a: 'Yes, but code syntax may skew sentence/paragraph counts. Use for natural language text.' }
    ]
  },
  { id: 'hash-generator', slug: 'hash-generator', name: 'Hash Generator', short: 'SHA / checksums', description: 'Generate SHA-1, SHA-256, SHA-384 and SHA-512 hashes of text or files.', category: 'dev', sub: 'generators', icon: FaFingerprint, keywords: ['sha256', 'checksum', 'md5'],
    whatItDoes: 'Hash Generator computes cryptographic hashes (SHA-1, SHA-256, SHA-384, SHA-512) for any text input or file. Use for verifying file integrity, password hashing, checksum generation, or digital signatures. All computation happens locally via the Web Crypto API.',
    howToUse: [
      'Select hash algorithm (SHA-256 recommended for most uses).',
      'Paste text or upload a file.',
      'Click "Generate Hash" — result appears instantly.',
      'Copy the hex hash or download as .txt file.'
    ],
    tips: [
      'SHA-256 is the current standard for security. Avoid SHA-1 for new applications.',
      'Verify downloads by comparing the generated hash with the publisher\'s checksum.'
    ],
    faq: [
      { q: 'Can I reverse a hash to get the original text?', a: 'No. Hash functions are one-way — mathematically irreversible by design.' },
      { q: 'Is my file uploaded?', a: 'No. Hashing uses the browser\'s Web Crypto API on the file in memory. Nothing leaves your device.' }
    ]
  },
  { id: 'age-calculator', slug: 'age-calculator', name: 'Age Calculator', short: 'Birth date → age', description: 'Calculate your exact age in years, months, days, hours and minutes. Find zodiac sign, next birthday, and fun facts.', category: 'utility', sub: 'calculators', icon: FaCalendar, keywords: ['age', 'birthday', 'birth', 'zodiac', 'years'],
    whatItDoes: 'Age Calculator computes your exact age from a birth date down to the second. Shows years, months, days, hours, minutes, plus Western zodiac, Chinese zodiac, birthstone, and fun facts (days until next birthday, famous people born same day, historical events).',
    howToUse: [
      'Enter your birth date (and optionally birth time).',
      'Your exact age displays instantly in multiple formats.',
      'Scroll down for zodiac signs, birthstone, and fun facts.',
      'Click "Calculate for another date" to check age at a future/past date.'
    ],
    tips: [
      'Include birth time for hour/minute precision.',
      'Use "Age at date" to calculate how old you\'ll be on a specific future date.'
    ],
    faq: [
      { q: 'Does it account for leap years?', a: 'Yes, the calculation correctly handles leap years and varying month lengths.' },
      { q: 'Is the zodiac accurate for all birth years?', a: 'Yes, Western zodiac uses exact date ranges. Chinese zodiac uses lunar new year boundaries.' }
    ]
  },
  { id: 'text-to-speech', slug: 'text-to-speech', name: 'Text to Speech', short: '3 TTS engines', description: 'Convert text to speech with 3 engines: Browser Native (instant), Kokoro AI (82M neural, private), and Edge Neural (322+ Microsoft voices, no download). Adjustable rate, pitch, volume.', category: 'utility', sub: 'text', icon: FaVolumeUp, offline: false, keywords: ['tts', 'speech', 'voice', 'accessibility', 'read aloud', 'neural', 'edge', 'kokoro'],
    whatItDoes: 'Text to Speech converts written text into natural-sounding audio using three engines: 1) Browser Native (instant, offline, limited voices), 2) Kokoro AI (82M parameter neural model, runs locally via WebAssembly, high quality, private), 3) Edge Neural (322+ Microsoft voices, requires internet, highest quality). Adjust speed, pitch, and volume.',
    howToUse: [
      'Paste or type text (up to 5000 characters).',
      'Select engine: Native (offline), Kokoro (local AI), or Edge (cloud, best quality).',
      'Choose voice, language, speed, pitch, and volume.',
      'Click "Speak" to listen, or "Download Audio" to save as MP3/WAV.'
    ],
    tips: [
      'Kokoro runs 100% locally — no data leaves your device. First load downloads ~30MB model.',
      'Edge Neural offers the most natural voices but requires internet connection.'
    ],
    faq: [
      { q: 'Can I use the audio commercially?', a: 'Browser Native and Kokoro: yes. Edge Neural: check Microsoft\'s terms for commercial use.' },
      { q: 'Why does Kokoro take time to start?', a: 'First use downloads the ONNX model (~30MB) to your browser cache. Subsequent uses are instant.' }
    ]
  },
  { id: 'currency-converter', slug: 'currency-converter', name: 'Currency Converter', short: '170+ currencies', description: 'Real-time exchange rates for 170+ fiat currencies. Rates cached for 1 hour. Swap, favorite currencies, copy results.', category: 'utility', sub: 'converters', icon: FaDollarSign, popular: true, offline: false, keywords: ['exchange', 'forex', 'money', 'rate', 'convert'],
    whatItDoes: 'Currency Converter provides real-time exchange rates for 170+ fiat currencies. Rates update hourly from a reliable API and are cached in your browser. Features: instant conversion as you type, swap currencies, favorite frequently used pairs, and copy results. Historical rate charts available in the Currency Chart tool.',
    howToUse: [
      'Enter an amount in the source currency.',
      'Select source and target currencies from the searchable dropdowns.',
      'Result updates instantly. Click swap to reverse.',
      'Star currencies to pin them as favorites for quick access.'
    ],
    tips: [
      'Rates are mid-market — banks and cards add 1-3% fees.',
      'Use the Currency Chart tool to see historical trends before large conversions.'
    ],
    faq: [
      { q: 'How often are rates updated?', a: 'Rates refresh hourly from the API and cache in your browser for offline use.' },
      { q: 'Does it support cryptocurrencies?', a: 'No, this tool only covers fiat currencies (USD, EUR, GBP, JPY, INR, etc.).' }
    ]
  },
  { id: 'unit-converter', slug: 'unit-converter', name: 'Unit Converter', short: '100+ units', description: 'Convert between 100+ units across 9 categories: length, weight, temperature, area, volume, speed, data, time, angle. Instant real-time conversion.', category: 'utility', sub: 'converters', icon: FaExchangeAlt, popular: true, keywords: ['measure', 'length', 'weight', 'temperature', 'speed'],
    whatItDoes: 'Unit Converter handles 100+ units across 9 categories: Length (mm, cm, m, km, in, ft, yd, mi), Weight (mg, g, kg, t, oz, lb, st), Temperature (C, F, K), Area (mm², cm², m², ha, km², ac, sq ft, sq yd), Volume (ml, l, m³, gal, qt, pt, fl oz), Speed (m/s, km/h, mph, kn), Data (B, KB, MB, GB, TB, Pb), Time (ms, s, min, hr, day, wk, mo, yr), Angle (deg, rad, grad, turn). All conversions are instant and bidirectional.',
    howToUse: [
      'Select a category from the tabs.',
      'Enter a value in any unit — all others update instantly.',
      'Search units by name or symbol.',
      'Click any result to copy the value.'
    ],
    tips: [
      'Temperature conversions use exact formulas (not ratios) for precision.',
      'Data units use binary (1024-based) for KB/MB/GB, matching OS conventions.'
    ],
    faq: [
      { q: 'Are cooking units (cups, tbsp) included?', a: 'Not currently — this tool focuses on SI and common imperial units. Cooking measures vary by region.' },
      { q: 'Does it work offline?', a: 'Yes, all conversion formulas are built-in — no internet required after initial load.' }
    ]
  },
  { id: 'json-formatter', slug: 'json-formatter', name: 'JSON Formatter', short: 'Validate & format', description: 'Validate, pretty-print, minify, and explore JSON with tree view. Copy or download results. Shows key count, nesting depth, and size stats.', category: 'dev', sub: 'formatters', icon: FaCode, popular: true, keywords: ['json', 'format', 'validate', 'prettify', 'minify', 'beautify'],
    whatItDoes: 'JSON Formatter validates, pretty-prints (with syntax highlighting), and minifies JSON. The tree view lets you expand/collapse nested objects, search keys, and copy paths. Shows statistics: key count, max nesting depth, character count. Also converts JSON to CSV for spreadsheet import.',
    howToUse: [
      'Paste JSON into the editor — validation happens instantly.',
      'Errors highlight with line/column numbers.',
      'Click "Format" for pretty-print, "Minify" for compact output.',
      'Use the tree view to explore nested structures.',
      "Click 'JSON → CSV' to convert arrays of objects to downloadable CSV."
    ],
    tips: [
      'The tree view search filters keys in real-time — great for large API responses.',
      'Minified JSON is ideal for production configs and API payloads.'
    ],
    faq: [
      { q: 'What is the maximum JSON size?', a: 'Tested up to 50MB. Larger files may slow the UI due to syntax highlighting.' },
      { q: 'Can it fix malformed JSON?', a: 'It identifies errors but does not auto-fix. Common fixes: add missing quotes, commas, or brackets.' }
    ]
  },
  { id: 'password-generator', slug: 'password-generator', name: 'Password Generator', short: 'Secure random', description: 'Generate cryptographically secure random passwords with strength meter, crack time estimate, presets, and history. Nothing leaves your browser.', category: 'utility', sub: 'security', icon: FaKey, popular: true, keywords: ['password', 'random', 'secure', 'crypto', 'generate'], faq: [
    { q: 'How secure are the generated passwords?', a: 'The tool uses the Web Crypto API which provides cryptographically secure random numbers — the same standard used by banks and governments.' },
    { q: 'What password length should I use?', a: '12+ characters for general use. 16+ for critical accounts. The strength meter shows estimated crack time for different lengths.' },
    { q: 'Are passwords stored anywhere?', a: 'No. Passwords are generated and displayed in your browser only. The history feature stores them in localStorage which never leaves your device.' },
  ] },
  { id: 'timestamp-converter', slug: 'timestamp-converter', name: 'Timestamp Converter', short: 'Unix ↔ Date', description: 'Convert between Unix timestamps and human-readable dates. Live clock, time difference calculator, multiple output formats.', category: 'dev', sub: 'converters', icon: FaClock, popular: true, keywords: ['unix', 'timestamp', 'date', 'time', 'epoch'],
    whatItDoes: 'Timestamp Converter instantly converts between Unix timestamps (seconds or milliseconds since Jan 1, 1970) and human-readable dates. Features: live current timestamp clock, bidirectional conversion, multiple output formats (ISO 8601, RFC 2822, custom), and a time difference calculator for two timestamps.',
    howToUse: [
      'Enter a Unix timestamp (seconds or milliseconds) to see the human date.',
      'Or enter a date/time to get the Unix timestamp.',
      'Use the "Now" button for current timestamp.',
      'Calculate difference between two timestamps/dates.'
    ],
    tips: [
      'JavaScript uses milliseconds; most APIs use seconds. The tool handles both.',
      'Use the diff calculator for measuring elapsed time between events.'
    ],
    faq: [
      { q: 'What is the Unix epoch?', a: 'January 1, 1970, 00:00:00 UTC. Unix time counts seconds/milliseconds since this moment.' },
      { q: 'Does it handle timezones?', a: 'Yes, you can toggle between UTC and local timezone in the output.' }
    ]
  },
  { id: 'base-converter', slug: 'base-converter', name: 'Number Base Converter', short: 'Binary/Hex/Octal', description: 'Convert between binary, octal, decimal, hexadecimal, base32, and base64. Shows binary representation, bit count, and byte size.', category: 'dev', sub: 'converters', icon: FaTerminal, popular: true, keywords: ['binary', 'hex', 'octal', 'decimal', 'base', 'number'],
    whatItDoes: 'Base Converter transforms numbers between binary (base 2), octal (base 8), decimal (base 10), hexadecimal (base 16), base32, and base64. Enter a number in any base and see all conversions instantly. Also shows binary bit pattern, bit count, and byte size for the decimal value.',
    howToUse: [
      'Enter a number in any supported base (auto-detected or select manually).',
      'All other bases update in real-time.',
      'View binary representation, bit count, and byte size for the decimal value.',
      'Copy any result with one click.'
    ],
    tips: [
      'Use for debugging bitwise operations, encoding/decoding, or learning number systems.',
      'Base32/base64 use standard RFC 4648 alphabets.'
    ],
    faq: [
      { q: 'What bases are supported?', a: 'Binary (2), Octal (8), Decimal (10), Hexadecimal (16), Base32, Base64.' },
      { q: 'Can it handle negative numbers?', a: 'Yes, using two\'s complement representation for binary/octal/hex.' }
    ]
  },
  { id: 'lorem-ipsum', slug: 'lorem-ipsum', name: 'Lorem Ipsum', short: 'Placeholder text', description: 'Generate placeholder text for designs and layouts. Paragraphs, sentences, or words. Wrap in HTML tags.', category: 'dev', sub: 'generators', icon: FaParagraph, keywords: ['lorem', 'placeholder', 'text', 'dummy'],
    whatItDoes: 'Lorem Ipsum generates placeholder text for design mockups, wireframes, and layout testing. Choose paragraphs, sentences, or words. Optionally wrap output in HTML tags (p, div, span) for direct paste into code. Includes standard Lorem Ipsum and modern variants.',
    howToUse: [
      'Select output type: Paragraphs, Sentences, or Words.',
      'Set count (1-100).',
      'Choose HTML wrapper: none, <p>, <div>, or <span>.',
      'Click "Generate" and copy the result.'
    ],
    tips: [
      'Use sentence mode for button/label text, paragraph mode for body copy.',
      'HTML-wrapped output saves a step when pasting into templates.'
    ],
    faq: [
      { q: 'Is this the standard Lorem Ipsum?', a: 'Yes, it uses the classic Cicero-derived Latin text used in typesetting since the 1500s.' },
      { q: 'Can I generate non-Latin placeholder text?', a: 'This tool only generates Latin Lorem Ipsum. For other scripts, use a dedicated i18n placeholder generator.' }
    ]
  },
  { id: 'markdown-preview', slug: 'markdown-preview', name: 'Markdown Preview', short: 'MD → HTML', description: 'Write GitHub-flavored Markdown with live preview. Split or full preview mode. Export as HTML.', category: 'dev', sub: 'formatters', icon: FaFileCode, keywords: ['markdown', 'md', 'preview', 'html'],
    whatItDoes: 'Markdown Preview provides a live split-pane editor for GitHub-Flavored Markdown. Write in the left pane, see rendered HTML on the right. Supports tables, task lists, code blocks with syntax highlighting, math (KaTeX), and Mermaid diagrams. Export as clean HTML or copy rendered HTML.',
    howToUse: [
      'Type or paste Markdown in the left editor.',
      'Preview renders instantly on the right (or toggle full-screen preview).',
      'Use toolbar shortcuts for common formatting.',
      'Click "Export HTML" to download or copy rendered HTML.'
    ],
    tips: [
      'Enable "Auto-save to localStorage" to persist drafts across sessions.',
      'Mermaid diagrams render in preview — great for flowcharts and sequence diagrams.'
    ],
    faq: [
      { q: 'Does it support GitHub-flavored Markdown?', a: 'Yes — tables, task lists, strikethrough, auto-linking, and code fences with syntax highlighting.' },
      { q: 'Can I use it offline?', a: 'Yes, once loaded the editor and preview work completely offline.' }
    ]
  },
  { id: 'color-converter', slug: 'color-converter', name: 'Color Converter', short: 'HEX/RGB/HSL/HSV/CMYK', description: 'Convert between HEX, RGB, HSL, HSV, CMYK with live sliders, color schemes (complementary, analogous, triadic), EyeDropper, random color, Tailwind class, and history.', category: 'dev', sub: 'converters', icon: FaEyeDropper, popular: true, keywords: ['color', 'hex', 'rgb', 'hsl', 'hsv', 'cmyk', 'picker', 'schemes', 'tailwind', 'eyedropper'],
    whatItDoes: 'Color Converter is a comprehensive color tool: bidirectional conversion between HEX, RGB, HSL, HSV, and CMYK with live sliders. Generates color schemes (complementary, analogous, triadic, tetradic, monochromatic). Includes EyeDropper API for picking colors from screen, random color generator, Tailwind CSS class output, and recent color history.',
    howToUse: [
      'Enter a color in any format (HEX, rgb(), hsl(), etc.) — all others update instantly.',
      'Adjust sliders for fine-tuning in any color space.',
      'Click "Schemes" to generate harmonious palettes.',
      'Use the EyeDropper (Chrome/Edge) to pick colors from any pixel on screen.',
      'Copy Tailwind class (e.g., bg-blue-500) for direct use in Tailwind projects.'
    ],
    tips: [
      'CMYK values are approximate — print workflows should use ICC profiles.',
      'History stores your last 20 colors locally for quick reuse.'
    ],
    faq: [
      { q: 'Why do CMYK values look different from my design software?', a: 'CMYK conversion here is mathematical (no color profile). For print, use your design software with the target printer\'s ICC profile.' },
      { q: 'Does the EyeDropper work on all browsers?', a: 'EyeDropper API works in Chrome 95+, Edge 95+. Firefox and Safari do not yet support it.' }
    ]
  },
  { id: 'regex-tester', slug: 'regex-tester', name: 'Regex Tester', short: 'Test patterns', description: 'Test regular expressions with live matching, highlighting, group capture, and quick pattern presets.', category: 'dev', sub: 'tools', icon: FaTerminal, keywords: ['regex', 'pattern', 'match', 'regexp'],
    whatItDoes: 'Regex Tester lets you write and test regular expressions with live feedback. Enter a pattern and test string — matches highlight in real-time. Shows all capture groups, match positions, and substitution results. Includes a cheat sheet and common pattern presets (email, URL, IP, date, etc.).',
    howToUse: [
      'Enter your regex pattern (flags: g, i, m, s, u, y supported).',
      'Enter test text in the input area.',
      'Matches highlight instantly; groups show in the sidebar.',
      'Use "Replace" mode to test substitution patterns.',
      'Load a preset from the cheat sheet for common patterns.'
    ],
    tips: [
      'Use the "Explain" button to get a plain-English breakdown of your regex.',
      'Test edge cases: empty string, newlines, unicode, very long inputs.'
    ],
    faq: [
      { q: 'Which regex flavor does it use?', a: 'JavaScript (ECMAScript) regex — same as browser and Node.js.' },
      { q: 'Can I test lookbehind assertions?', a: 'Yes, supported in modern browsers (Chrome 62+, Firefox 78+, Safari 16.4+).' }
    ]
  },
  { id: 'uuid-generator', slug: 'uuid-generator', name: 'UUID Generator', short: 'v4/v1/Short/Nano', description: 'Generate cryptographically random UUIDs (v4, v1), short IDs, and nano IDs. Batch generate, copy, download.', category: 'dev', sub: 'generators', icon: FaHashtag, keywords: ['uuid', 'guid', 'random', 'id', 'nano'],
    whatItDoes: 'UUID Generator creates unique identifiers in multiple formats: UUID v4 (random), UUID v1 (timestamp-based), Short IDs (short-uuid, URL-safe), and Nano IDs (nanoid, compact). Generate single IDs or batches of up to 1000. All randomness uses the Web Crypto API for cryptographic security.',
    howToUse: [
      'Select ID type: UUID v4, UUID v1, Short ID, or Nano ID.',
      'Set batch count (1-1000).',
      'Click "Generate" — IDs appear in a copyable list.',
      'Download as text file (one per line) or copy all to clipboard.'
    ],
    tips: [
      'UUID v4 is best for general use. v1 includes timestamp for sortable IDs.',
      'Nano ID (21 chars) is shorter than UUID (36 chars) with similar collision resistance.'
    ],
    faq: [
      { q: 'Are these cryptographically secure?', a: 'Yes, all generation uses crypto.getRandomValues() via the Web Crypto API.' },
      { q: 'What is the collision probability?', a: 'UUID v4: ~1 in 2^122. Nano ID (21 chars): ~1 in 2^126. Negligible for any practical use.' }
    ]
  },
  { id: 'dice-roller', slug: 'dice-roller', name: 'Dice Roller', short: 'Virtual dice', description: 'Roll virtual dice with custom counts, sides, and modifiers. Track roll history. Supports D&D presets.', category: 'utility', sub: 'fun', icon: FaDiceD6, keywords: ['dice', 'roll', 'd20', 'd6', 'random'],
    whatItDoes: 'Dice Roller simulates polyhedral dice for tabletop games (D&D, Pathfinder, etc.). Roll any number of dice with any sides (d4, d6, d8, d10, d12, d20, d100, or custom). Add modifiers (e.g., +3). Track roll history with timestamps. Includes D&D preset buttons (advantage, disadvantage, ability scores).',
    howToUse: [
      'Select dice type or enter custom sides.',
      'Set number of dice and modifier.',
      'Click "Roll" — result shows total and individual die values.',
      'History panel logs all rolls with timestamps.',
      'Use D&D presets: Advantage (roll 2d20 keep higher), Disadvantage (keep lower), 4d6 drop lowest (ability scores).'
    ],
    tips: [
      'History persists in localStorage across sessions.',
      'Click any history entry to re-roll the same formula.'
    ],
    faq: [
      { q: 'Is the randomness fair?', a: 'Yes, uses crypto.getRandomValues() — cryptographically secure, not Math.random().' },
      { q: 'Can I roll Fate/Fudge dice?', a: 'Enter custom sides: 3 with faces -1, 0, +1 (or use 3-sided with modifier mapping).' }
    ]
  },
  { id: 'random-number', slug: 'random-number', name: 'Random Generator', short: 'Numbers & strings', description: 'Generate random integers, floats, alphanumeric strings, and number lists. Cryptographically secure.', category: 'utility', sub: 'fun', icon: FaRandom, keywords: ['random', 'number', 'string', 'generator'],
    whatItDoes: 'Random Generator produces cryptographically secure random values: integers (with min/max), floating-point numbers, alphanumeric strings (custom length/charset), and lists of unique or repeatable numbers. All generation uses the Web Crypto API — suitable for passwords, tokens, sampling, and simulations.',
    howToUse: [
      'Choose mode: Integer, Float, String, or List.',
      'Set parameters (range, length, charset, count, allow duplicates).',
      'Click "Generate" — results appear instantly.',
      'Copy individual results or download all as text file.'
    ],
    tips: [
      'For random strings, customize charset (alphanumeric, hex, base64, or custom).',
      'List mode with "unique" enabled is great for lottery numbers or sampling.'
    ],
    faq: [
      { q: 'Is this suitable for cryptographic keys?', a: 'Yes, for nonces, salts, and API keys. For private keys, use a dedicated key generation library.' },
      { q: 'Can I generate a shuffled list?', a: 'Yes, use List mode with unique=true and your desired range.' }
    ]
  },
  { id: 'tip-calculator', slug: 'tip-calculator', name: 'Tip Calculator', short: 'Bill & split', description: 'Calculate tip percentage, total bill, and split between multiple people. Quick preset percentages.', category: 'utility', sub: 'calculators', icon: FaPercent, keywords: ['tip', 'bill', 'split', 'restaurant'],
    whatItDoes: 'Tip Calculator computes tip amount, total bill, and per-person share when splitting. Enter bill amount, select tip percentage (presets: 10%, 15%, 18%, 20%, 25%, or custom), and number of people. Results show tip, total, and per-person amount. Optionally round per-person to whole currency units.',
    howToUse: [
      'Enter the bill subtotal.',
      'Select tip percentage (tap preset or type custom).',
      'Enter number of people splitting the bill.',
      'View tip, total, and per-person share instantly.',
      'Toggle "Round per person" for whole-dollar splits.'
    ],
    tips: [
      'In the US, 18-20% is standard for sit-down service.',
      'Use "Round per person" to avoid awkward cents when paying cash.'
    ],
    faq: [
      { q: 'Does it calculate tax?', a: 'No, enter the pre-tax or post-tax subtotal as appropriate for your region.' },
      { q: 'Can it handle uneven splits?', a: 'This tool assumes even split. For itemized splits, use a dedicated bill-splitting app.' }
    ]
  },
  { id: 'bmi-calculator', slug: 'bmi-calculator', name: 'BMI Calculator', short: 'Body Mass Index', description: 'Calculate BMI with metric or imperial units. Shows category, ideal weight range, and BMI scale visualization.', category: 'utility', sub: 'calculators', icon: FaHeartbeat, keywords: ['bmi', 'health', 'weight', 'body'],
    whatItDoes: 'BMI Calculator computes Body Mass Index from height and weight (metric: kg/cm or imperial: lbs/ft/in). Displays BMI value, category (Underweight, Normal, Overweight, Obese), ideal weight range for height, and a visual BMI scale. Includes WHO and CDC classification references.',
    howToUse: [
      'Select unit system: Metric (kg, cm) or Imperial (lbs, ft/in).',
      'Enter height and weight.',
      'BMI, category, and ideal weight range display instantly.',
      'View the visual scale to see where you fall.'
    ],
    tips: [
      'BMI is a screening tool, not a diagnosis. Muscle mass, bone density, and distribution affect health.',
      'For athletes, body composition analysis (DEXA, calipers) is more accurate.'
    ],
    faq: [
      { q: 'What are the BMI categories?', a: 'Underweight (<18.5), Normal (18.5-24.9), Overweight (25-29.9), Obese Class I (30-34.9), Class II (35-39.9), Class III (≥40).' },
      { q: 'Is BMI accurate for children?', a: 'No, children use BMI-for-age percentiles. This calculator is for adults (20+).' }
    ]
  },
  { id: 'loan-calculator', slug: 'loan-calculator', name: 'Loan / EMI Calculator', short: 'Monthly payments', description: 'Calculate monthly payments, total interest, and view yearly amortization schedule for mortgages and loans.', category: 'utility', sub: 'calculators', icon: FaMoneyBillWave, keywords: ['loan', 'mortgage', 'emi', 'interest', 'payment'],
    whatItDoes: 'Loan Calculator computes monthly payments (EMI), total interest paid, and total repayment for any loan amount, interest rate, and term. Generates a full amortization schedule showing principal/interest breakdown per payment, remaining balance, and yearly summaries. Supports monthly, bi-weekly, and weekly payment frequencies.',
    howToUse: [
      'Enter loan amount, annual interest rate, and term (years/months).',
      'Select payment frequency: monthly, bi-weekly, or weekly.',
      'View monthly payment, total interest, and total cost.',
      'Expand "Amortization Schedule" for per-payment breakdown.',
      'Click "Yearly Summary" for annual principal/interest totals.'
    ],
    tips: [
      'Bi-weekly payments (26/year) pay off the loan faster than monthly (12/year).',
      'Extra principal payments dramatically reduce total interest — test by increasing payment amount.'
    ],
    faq: [
      { q: 'Does it include taxes/insurance (PITI)?', a: 'No, this calculates principal & interest only. Add estimated taxes/insurance separately.' },
      { q: 'Can it handle variable rate loans?', a: 'This is for fixed-rate loans. For ARM loans, recalculate at each rate adjustment.' }
    ]
  },
  { id: 'roman-numeral', slug: 'roman-numeral', name: 'Roman Numeral Converter', short: '1–3999', description: 'Convert between decimal numbers and Roman numerals. Supports 1–3999 with reference table.', category: 'utility', sub: 'converters', icon: FaSortNumericDown, keywords: ['roman', 'numeral', 'convert', 'ancient'],
    whatItDoes: 'Roman Numeral Converter bidirectionally converts between decimal numbers (1-3999) and Roman numerals. Enter a number to get the Roman numeral, or enter a Roman numeral to get the decimal value. Includes a reference table of symbols (I, V, X, L, C, D, M) and subtraction rules (IV, IX, XL, etc.).',
    howToUse: [
      'Enter a decimal number (1-3999) to convert to Roman numerals.',
      'Or enter a Roman numeral (e.g., MCMXCIV) to convert to decimal.',
      'Result appears instantly with validation.',
      'Reference table shows all symbols and rules.'
    ],
    tips: [
      'Maximum is 3999 (MMMCMXCIX) — traditional Roman numerals have no standard for 4000+.',
      'Use for clock faces, book chapters, movie sequels, or learning.'
    ],
    faq: [
      { q: 'Why is 3999 the limit?', a: 'Standard Roman numerals use M=1000. 4000 would require a new symbol or overline notation (not standardized).' },
      { q: 'Does it validate malformed Roman numerals?', a: 'Yes, it rejects invalid sequences (e.g., IIII, VV, IC) and explains the error.' }
    ]
  },
  { id: 'scientific-calculator', slug: 'scientific-calculator', name: 'Scientific Calculator', short: 'Trig, log, power', description: 'Full scientific calculator with trigonometry, logarithms, powers, memory, and history.', category: 'dev', sub: 'tools', icon: FaCalculator, keywords: ['calculator', 'scientific', 'trig', 'log', 'math'],
    whatItDoes: 'Scientific Calculator provides a full-featured calculator with: basic arithmetic, trigonometric functions (sin, cos, tan, asin, acos, atan), hyperbolic functions, logarithms (ln, log10, log2), powers (x^y, x^2, sqrt, cbrt), factorials, permutations, combinations, constants (π, e), memory (M+, M-, MR, MC), angle modes (degrees/radians), and calculation history.',
    howToUse: [
      'Click buttons or use keyboard (num pad supported).',
      'Switch between DEG/RAD/GRAD modes for trig functions.',
      'Use memory keys for multi-step calculations.',
      'History panel shows past calculations — click to reuse.'
    ],
    tips: [
      'Keyboard shortcuts: Enter=equals, Escape=clear, Backspace=delete.',
      'Parentheses support complex expressions: (2+3)*4 = 20.'
    ],
    faq: [
      { q: 'Does it support complex numbers?', a: 'No, this is a real-number calculator. For complex math, use a dedicated tool.' },
      { q: 'Is history saved?', a: 'Yes, history persists in localStorage across sessions.' }
    ]
  },
  { id: 'heic-converter', slug: 'heic-converter', name: 'HEIC to JPG/PNG', short: 'iPhone converter', description: 'Convert iPhone HEIC/HEIF photos to JPG or PNG. Batch convert, quality control, download.', category: 'image', sub: 'convert', icon: FaSyncAlt, accept: ['image/heic', 'image/heif'], keywords: ['heic', 'heif', 'iphone', 'convert'],
    whatItDoes: 'HEIC Converter transforms Apple\'s HEIC/HEIF photos (default on iOS 11+) into widely compatible JPEG or PNG formats. Upload multiple HEIC files, choose output format and quality, and download individually or as a ZIP. All conversion happens in your browser — photos never leave your device.',
    howToUse: [
      'Drag and drop HEIC/HEIF files or click to select (supports batch).',
      'Choose output format: JPEG (smaller, photos) or PNG (lossless, transparency).',
      'Adjust quality slider for JPEG (80-90% recommended).',
      'Click "Convert" and download files individually or as ZIP.'
    ],
    tips: [
      'HEIC offers better compression than JPEG at same quality — convert only when compatibility is needed.',
      'For web use, JPEG at 85% quality is usually indistinguishable from original.'
    ],
    faq: [
      { q: 'Does this work with Live Photos?', a: 'Live Photos save as HEIC + MOV. This tool converts the HEIC still image only.' },
      { q: 'Is there a file size limit?', a: 'Browser memory limits apply (~100MB total). For huge batches, process in smaller groups.' }
    ]
  },
  { id: 'text-diff', slug: 'text-diff', name: 'Text Diff Checker', short: 'Compare texts', description: 'Compare two texts with character, word, or line-level diff. Highlights additions and removals.', category: 'dev', sub: 'tools', icon: FaFileExport, keywords: ['diff', 'compare', 'text', 'difference'],
    whatItDoes: 'Text Diff Checker compares two text inputs and highlights differences at character, word, or line level. Additions show in green, deletions in red, unchanged text in gray. Supports unified and side-by-side views. Includes summary statistics (lines added/removed/changed) and copy/download options.',
    howToUse: [
      'Paste original text in left panel, modified text in right panel.',
      'Select diff granularity: Character, Word, or Line.',
      'View highlights — green=added, red=removed, gray=unchanged.',
      'Toggle side-by-side or unified view.',
      'Copy diff output or download as patch file.'
    ],
    tips: [
      'Line-level diff is best for code and structured documents.',
      'Word-level works well for prose editing comparison.'
    ],
    faq: [
      { q: 'Can it diff large files?', a: 'Up to ~500KB each in browser. For larger files, use a desktop diff tool.' },
      { q: 'Does it handle moved lines?', a: 'It detects additions/removals but does not explicitly mark moves (shows as delete+add).' }
    ]
  },
  { id: 'color-palette', slug: 'color-palette', name: 'Color Palette Extractor', short: 'From images', description: 'Extract dominant colors from any image. Pick, copy hex/RGB/HSL values, export palettes.', category: 'image', sub: 'analyze', icon: FaPaintBrush, accept: ['image/*'], keywords: ['palette', 'color', 'extract', 'dominant'],
    whatItDoes: 'Color Palette Extractor analyzes an uploaded image and extracts the dominant color palette using k-means clustering. Displays 8-10 dominant colors with HEX, RGB, HSL values, and percentage coverage. Click any color to copy values. Export palette as CSS variables, Tailwind config, JSON, or image swatch.',
    howToUse: [
      'Upload an image (JPEG, PNG, WebP, SVG).',
      'View extracted palette with color values and percentages.',
      'Click any color to copy HEX/RGB/HSL to clipboard.',
      'Choose export format: CSS variables, Tailwind config, JSON, or PNG swatch.'
    ],
    tips: [
      'Use on brand imagery to derive a consistent design system palette.',
      'Reduce image to 500px max dimension for faster processing — results are similar.'
    ],
    faq: [
      { q: 'How many colors are extracted?', a: 'Default is 8 dominant colors. Adjustable from 3-15 in settings.' },
      { q: 'Is the image uploaded?', a: 'No, all processing uses the browser\'s Canvas API locally.' }
    ]
  },
  { id: 'photo-to-sketch', slug: 'photo-to-sketch', name: 'Photo to Sketch', short: 'Pencil/Ink/Charcoal', description: 'Convert photos to pencil, ink, charcoal, or negative sketch effects with adjustable intensity.', category: 'image', sub: 'edit', icon: FaPencilAlt, accept: ['image/*'], keywords: ['sketch', 'pencil', 'drawing', 'effect'],
    whatItDoes: 'Photo to Sketch transforms photos into artistic sketches using edge detection and shading algorithms. Choose from Pencil (graphite), Ink (pen lines), Charcoal (soft shading), or Negative (inverted) styles. Adjust intensity, contrast, and paper texture. Download as high-resolution PNG.',
    howToUse: [
      'Upload a photo (portraits, landscapes, architecture work best).',
      'Select sketch style: Pencil, Ink, Charcoal, or Negative.',
      'Adjust intensity slider for line weight / shading depth.',
      'Optionally add paper texture overlay.',
      'Click "Generate Sketch" and download.'
    ],
    tips: [
      'High-contrast photos with clear edges produce the best sketches.',
      'Lower intensity for subtle artistic effect; higher for dramatic line art.'
    ],
    faq: [
      { q: 'Does it work on group photos?', a: 'Yes, but portraits with clear facial features work best. Complex scenes may look cluttered.' },
      { q: 'Can I adjust line color?', a: 'Current version uses grayscale. For colored sketches, use an image editor after download.' }
    ]
  },
  { id: 'csv-viewer', slug: 'csv-viewer', name: 'CSV Viewer & Editor', short: 'Sort, search, export', description: 'View, sort, search, and export CSV files. Handles large datasets with pagination.', category: 'dev', sub: 'formatters', icon: FaTable, keywords: ['csv', 'viewer', 'editor', 'data', 'table'],
    whatItDoes: 'CSV Viewer loads and displays CSV/TSV files in a sortable, searchable, paginated table. Handles large files (tested to 100k rows) with virtual scrolling. Features: column sorting, regex search, column visibility toggle, row selection, and export to CSV, JSON, or SQL INSERT statements. All parsing happens locally.',
    howToUse: [
      'Drag and drop a CSV/TSV file or paste CSV text.',
      'Table renders with pagination (50 rows/page default).',
      'Click column headers to sort. Use search box for regex filtering.',
      'Toggle column visibility. Select rows for bulk actions.',
      'Export filtered/selected data as CSV, JSON, or SQL.'
    ],
    tips: [
      'Auto-detects delimiter (comma, tab, semicolon, pipe).',
      'For huge files, increase page size to reduce pagination overhead.'
    ],
    faq: [
      { q: 'What is the maximum file size?', a: 'Depends on browser memory. Tested to 50MB / 500k rows. Larger files may crash the tab.' },
      { q: 'Does it support quoted fields with commas?', a: 'Yes, full RFC 4180 compliance including quoted fields, escaped quotes, and newlines in fields.' }
    ]
  },
  { id: 'qr-scanner-enhanced', slug: 'qr-scanner-enhanced', name: 'QR Scanner (Camera)', short: 'Camera & upload', description: 'Scan QR codes from live camera feed or uploaded images. Auto-detects URLs for quick opening.', category: 'qr', sub: 'scan', icon: FaCamera, keywords: ['qr', 'scanner', 'camera', 'read', 'decode'],
    whatItDoes: 'Enhanced QR Scanner reads QR codes from live camera stream or uploaded images. Real-time camera scanning with torch support (mobile). Image upload supports drag-and-drop. Auto-detects URL, email, phone, SMS, and vCard formats — offers one-tap actions (open link, call, email, save contact).',
    howToUse: [
      'Allow camera permission for live scanning.',
      'Point camera at QR code — auto-focus and decode.',
      'Or switch to "Upload Image" tab to scan from saved photo.',
      'Decoded content appears with type badge. Tap action button for URLs/contacts.'
    ],
    tips: [
      'Ensure good lighting — QR codes need contrast to decode reliably.',
      'On mobile, use the torch button for low-light scanning.'
    ],
    faq: [
      { q: 'Does it work on desktop without a camera?', a: 'Yes, use the image upload tab to scan from screenshots or saved files.' },
      { q: 'Can it scan multiple QR codes at once?', a: 'It detects the most prominent code. For multi-code images, crop to individual codes.' }
    ]
  },

  // ---------- UTILITY (Batch 5) ----------
  { id: 'css-gradient-generator', slug: 'css-gradient-generator', name: 'CSS Gradient Generator', short: 'Linear/Radial/Conic', description: 'Create beautiful CSS gradients with live preview. Linear, radial, and conic styles. Copy CSS code.', category: 'dev', sub: 'formatters', icon: FaFire, keywords: ['css', 'gradient', 'linear', 'radial', 'design'],
    whatItDoes: 'CSS Gradient Generator creates linear, radial, and conic gradients with a visual editor. Add multiple color stops, adjust positions, angles, and shapes. Preview updates in real-time. Copy production-ready CSS (with vendor prefixes) or export as SVG/PNG for design tools.',
    howToUse: [
      'Select gradient type: Linear, Radial, or Conic.',
      'Add color stops by clicking the gradient bar. Drag to reposition.',
      'Adjust angle (linear), center/shape (radial), or rotation (conic).',
      'Click "Copy CSS" for cross-browser compatible code (includes -webkit- prefixes).',
      'Or download as SVG for use in design tools.'
    ],
    tips: [
      'Use conic gradients for pie charts and color wheels.',
      'Double-click a color stop to fine-tune with a color picker.'
    ],
    faq: [
      { q: 'Does it support repeating gradients?', a: 'Yes, toggle "Repeating" to create repeating-linear/radial/conic gradients.' },
      { q: 'Is the CSS output compatible with all browsers?', a: 'Output includes standard syntax plus -webkit- prefixes for Safari/iOS compatibility.' }
    ]
  },
  { id: 'box-shadow-generator', slug: 'box-shadow-generator', name: 'Box Shadow Generator', short: 'Multi-shadow CSS', description: 'Design CSS box shadows with multiple layers, inset shadows, and custom colors. Copy ready-to-use code.', category: 'dev', sub: 'formatters', icon: FaSquare, keywords: ['css', 'box-shadow', 'design', 'effect'],
    whatItDoes: 'Box Shadow Generator creates complex CSS box-shadow values with a visual editor. Add multiple shadow layers, each with custom offset (X/Y), blur, spread, color, and opacity. Toggle inset for inner shadows. Preview on different background colors. Copy the complete box-shadow declaration.',
    howToUse: [
      'Add shadow layers with "Add Shadow".',
      'Adjust X/Y offset, blur radius, spread, color, and opacity per layer.',
      'Toggle "Inset" for inner shadows.',
      'Change preview background to test on light/dark surfaces.',
      'Copy the generated box-shadow CSS.'
    ],
    tips: [
      'Layer multiple shadows for depth: subtle base + sharp accent + glow.',
      'Use low opacity (10-20%) for realistic shadows.'
    ],
    faq: [
      { q: 'Can I animate these shadows?', a: 'Yes, box-shadow is animatable via CSS transitions/animations. Use sparingly for performance.' },
      { q: 'Does it generate filter: drop-shadow()?', a: 'No, this generates box-shadow. drop-shadow() follows element shape (including transparency) — different use case.' }
    ]
  },
  { id: 'svg-to-png', slug: 'svg-to-png', name: 'SVG to PNG Converter', short: 'Scale 1-8x', description: 'Convert SVG files to PNG with adjustable scale (1-8x). Transparent background option.', category: 'dev', sub: 'converters', icon: FaImage, keywords: ['svg', 'png', 'convert', 'raster'],
    whatItDoes: 'SVG to PNG Converter rasterizes vector SVG files to PNG at 1x to 8x scale. Preserves transparency. Useful for generating high-DPI assets from vector sources, or for environments that don\'t support SVG. Batch convert multiple SVGs to ZIP.',
    howToUse: [
      'Upload SVG file(s) — drag multiple for batch.',
      'Set scale factor: 1x (original size) to 8x (high-DPI).',
      'Choose background: Transparent (default) or custom color.',
      'Click "Convert" — download PNGs individually or as ZIP.'
    ],
    tips: [
      'Use 2x or 3x for @2x/@3x retina assets from a single SVG source.',
      'For icons, 8x scale produces print-quality output from vector source.'
    ],
    faq: [
      { q: 'Does it preserve SVG animations?', a: 'No, PNG is static. Only the first frame/state is rendered.' },
      { q: 'What about fonts in the SVG?', a: 'Fonts must be embedded in the SVG or available as system fonts. For best results, convert text to paths in your vector editor.' }
    ]
  },
  { id: 'image-ocr', slug: 'image-ocr', name: 'Image to Text (OCR)', short: '11 languages', description: 'Extract text from images using Tesseract.js OCR. Supports 11 languages with progress tracking.', category: 'utility', sub: 'text', icon: FaSearch, accept: IMG, offline: false, keywords: ['ocr', 'text', 'extract', 'tesseract'],
    whatItDoes: 'Image OCR extracts text from photos, screenshots, and scanned documents using Tesseract.js (WebAssembly). Supports 11 languages: English, Spanish, French, German, Italian, Portuguese, Chinese (Simplified), Japanese, Korean, Arabic, Hindi. Shows real-time progress and confidence scores. Download text as .txt or copy to clipboard.',
    howToUse: [
      'Upload an image (JPEG, PNG, WebP, BMP).',
      'Select OCR language(s) — multiple supported for mixed-language docs.',
      'Click "Recognize Text" — progress bar shows processing stages.',
      'Review extracted text, copy, or download as .txt.'
    ],
    tips: [
      'High contrast, well-lit, 300+ DPI images yield best results.',
      'Rotate image upright before OCR — Tesseract struggles with rotated text.'
    ],
    faq: [
      { q: 'Is my image uploaded to a server?', a: 'No. Tesseract.js runs entirely in your browser via WebAssembly. The ~10MB language models download once and cache.' },
      { q: 'Can it handle handwriting?', a: 'Poorly. Tesseract is trained on printed fonts. For handwriting, use a dedicated handwriting OCR service.' }
    ]
  },
  { id: 'favicon-generator', slug: 'favicon-generator', name: 'Favicon Generator', short: 'All standard sizes', description: 'Generate favicons in all standard sizes (16-512px) plus .ico from any image.', category: 'dev', sub: 'generators', icon: FaGlobe, accept: IMG, keywords: ['favicon', 'icon', 'ico', 'web'],
    whatItDoes: 'Favicon Generator creates a complete favicon set from a single source image (PNG, JPEG, SVG). Generates all standard sizes: 16x16, 32x32, 48x48, 64x64, 128x128, 256x256, 512x512, plus multi-resolution .ico file. Includes HTML snippet for <head> integration. Optionally creates Apple touch icons and Web App Manifest icons.',
    howToUse: [
      'Upload a square source image (min 512x512 recommended).',
      'Select which sizes to generate (all checked by default).',
      'Choose .ico format: single 32x32 or multi-resolution (16,32,48).',
      'Click "Generate" — download ZIP with all files + HTML snippet.'
    ],
    tips: [
      'Use a 512x512 PNG with transparency for best results across all sizes.',
      'Include the HTML snippet in your <head> for proper browser detection.'
    ],
    faq: [
      { q: 'Do I need all these sizes?', a: 'Modern browsers primarily use 32x32 and 192x192 (manifest). Generating all ensures compatibility with legacy systems and high-DPI displays.' },
      { q: 'Can I use an SVG as source?', a: 'Yes, upload an SVG — it will be rasterized to all required PNG sizes.' }
    ]
  },
  { id: 'image-border', slug: 'image-border', name: 'Image Border & Frame', short: 'Borders & shadows', description: 'Add borders, rounded corners, and drop shadows to images. Customizable width, color, and style.', category: 'image', sub: 'edit', icon: FaBorderAll, accept: IMG, keywords: ['border', 'frame', 'shadow', 'rounded'],
    whatItDoes: 'Image Border & Frame adds decorative borders, rounded corners, and drop shadows to images. Customize border width (1-50px), color, style (solid, dashed, dotted, double), border-radius (0-50% or custom), and drop shadow (offset, blur, color, opacity). Preview updates live. Download as PNG with transparent background (for shadows) or JPEG.',
    howToUse: [
      'Upload your image.',
      'Set border width, color, and style.',
      'Adjust border-radius for rounded corners (0% = square, 50% = circle).',
      'Configure drop shadow: X/Y offset, blur, color, opacity.',
      'Click "Apply" and download.'
    ],
    tips: [
      'Use subtle shadows (blur 8-16px, opacity 0.1-0.2) for a "card" effect.',
      'For circular images, set border-radius to 50% and ensure source is square.'
    ],
    faq: [
      { q: 'Can I add multiple borders?', a: 'This tool adds one border layer. For double borders, use an image editor or CSS.' },
      { q: 'Does the shadow increase canvas size?', a: 'Yes, output dimensions expand to accommodate shadow blur/offset.' }
    ]
  },

  // ---------- UTILITY (Phase 1) ----------
  { id: 'json-csv', slug: 'json-csv', name: 'JSON ↔ CSV Converter', short: 'Bidirectional', description: 'Convert between JSON and CSV formats instantly. Parse, validate, and download.', category: 'dev', sub: 'converters', icon: FaExchangeAlt, popular: true, keywords: ['json', 'csv', 'convert', 'data', 'table'],
    whatItDoes: 'JSON CSV Converter bidirectionally transforms between JSON and CSV formats. Paste JSON (array of objects) to get CSV with headers, or paste CSV to get structured JSON. Handles nested objects (flattened with dot notation), custom delimiters, and quote escaping. Validates both formats with error highlighting.',
    howToUse: [
      'Paste JSON (array of objects) → click "JSON to CSV" → download CSV.',
      'Paste CSV text → click "CSV to JSON" → get formatted JSON.',
      'Options: flatten nested objects, custom delimiter, include headers.',
      'Errors highlight with line/column for easy fixing.'
    ],
    tips: [
      'JSON must be an array of objects for CSV conversion. Single objects wrap in array.',
      'Flattened keys use dot notation: {"user": {"name": "John"}} → user.name=John.'
    ],
    faq: [
      { q: 'Can it handle nested arrays?', a: 'Nested arrays are JSON-stringified in the CSV cell. For complex structures, use the JSON Formatter tool.' },
      { q: 'What CSV dialect does it output?', a: 'RFC 4180 compliant: comma-delimited, double-quote escaping, headers on first row.' }
    ]
  },
  { id: 'stopwatch', slug: 'stopwatch', name: 'Stopwatch & Timer', short: 'Lap tracking', description: 'Precision stopwatch with lap tracking and countdown timer with presets. Never miss a second.', category: 'utility', sub: 'fun', icon: FaStopwatch, keywords: ['stopwatch', 'timer', 'countdown', 'clock', 'lap'],
    whatItDoes: 'Stopwatch & Timer combines a precision stopwatch (millisecond accuracy) with lap/split tracking and a countdown timer with presets (1min, 5min, 10min, 25min Pomodoro, custom). Stopwatch shows elapsed time, lap times, and best/worst/average lap. Timer supports pause/resume and audible alarm. Both persist in localStorage across tab closes.',
    howToUse: [
      'Stopwatch: Click "Start" — click "Lap" for split times. "Reset" clears all.',
      'Timer: Set time or pick preset. Click "Start". Pause/resume anytime.',
      'Alarm: Enable sound notification (requires user interaction first).',
      'Lap data: Copy all laps as CSV for analysis.'
    ],
    tips: [
      'Use keyboard: Space=start/pause, L=lap, R=reset (stopwatch).',
      'Timer persists in background — switch tabs safely.'
    ],
    faq: [
      { q: 'Does it work offline?', a: 'Yes, fully offline after initial load. State saves to localStorage.' },
      { q: 'Millisecond precision?', a: 'Uses performance.now() for sub-millisecond accuracy.' }
    ]
  },
  { id: 'cron-generator', slug: 'cron-generator', name: 'Cron Generator', short: 'Schedule builder', description: 'Build cron expressions visually with next-run preview. Presets for common schedules.', category: 'dev', sub: 'generators', icon: FaCalendarAlt, keywords: ['cron', 'schedule', 'timer', 'linux', 'job'],
    whatItDoes: 'Cron Generator builds cron expressions visually — no memorizing syntax. Select minute, hour, day of month, month, day of week using friendly dropdowns. See real-time preview of next 5 execution times. Presets: Every minute, Hourly, Daily, Weekly, Monthly, Weekdays, Custom. Copy expression for crontab, systemd, Kubernetes, Quartz, etc.',
    howToUse: [
      'Choose a preset or build custom: set Minute, Hour, Day, Month, Weekday.',
      'Expression builds automatically at top.',
      'Preview shows next 5 run times in your timezone.',
      'Click "Copy" for crontab, or "Test" to verify with a cron parser.'
    ],
    tips: [
      'Use "*/5" for every 5 minutes — type in Minute field.',
      'Preset "Weekdays" = Mon-Fri. "Weekends" = Sat,Sun.'
    ],
    faq: [
      { q: 'Which cron format does it output?', a: 'Standard 5-field (minute hour day month weekday). Compatible with Linux crontab, systemd timers, Quartz, Spring, Kubernetes CronJob.' },
      { q: 'Does it support seconds field (6-field)?', a: 'Not currently. Most systems use 5-field. For Quartz with seconds, prepend "0 " manually.' }
    ]
  },

  // ---------- QR (Phase 1) ----------
  { id: 'wifi-qr', slug: 'wifi-qr', name: 'WiFi QR Code', short: 'Share WiFi', description: 'Generate a QR code for easy WiFi sharing. Supports WPA, WEP, and open networks.', category: 'qr', sub: 'generate', icon: FaWifi, popular: true, keywords: ['wifi', 'qr', 'share', 'network', 'hotspot'],
    whatItDoes: 'WiFi QR Code generates a QR code that encodes your WiFi network credentials (SSID, password, encryption type). Guests scan with their phone camera and join instantly — no typing passwords. Supports WPA/WPA2 (most common), WEP, and open networks. The QR code follows the WiFi Alliance standard (WIFI:T:WPA;S:MyNetwork;P:password;;).',
    howToUse: [
      'Enter your network name (SSID) exactly as it appears.',
      'Select encryption: WPA/WPA2 (default), WEP, or None (open).',
      'Enter password (leave blank for open networks).',
      'Click "Generate QR Code" — download as PNG or SVG.',
      'Print and place where guests can scan.'
    ],
    tips: [
      'Test the QR code with your own phone before printing.',
      'For hidden SSIDs, the QR code still works but some older devices may struggle.'
    ],
    faq: [
      { q: 'Is my password exposed in the QR code?', a: 'The password is encoded in the QR code. Anyone who scans it can read it. Only share with trusted guests.' },
      { q: 'Does it work with WPA3?', a: 'Use WPA/WPA2 setting — WPA3 uses the same QR format (WPA).' }
    ]
  },
  { id: 'vcard-qr', slug: 'vcard-qr', name: 'vCard QR Code', short: 'Contact card', description: 'Create a QR code containing your contact information for easy sharing.', category: 'qr', sub: 'generate', icon: FaAddressCard, keywords: ['vcard', 'contact', 'qr', 'business card'],
    whatItDoes: 'vCard QR Code encodes your contact information (name, phone, email, organization, title, address, website, birthday, note) into a standard vCard 3.0/4.0 QR code. When scanned, phones prompt to save the contact directly to the address book. Supports all common fields. Download as PNG or SVG for business cards, badges, or email signatures.',
    howToUse: [
      'Fill in contact fields: Name, Phone, Email, Organization, Title, Address, Website, Birthday, Note.',
      'Optional: Add photo (base64 encoded) for vCard 4.0.',
      'Click "Generate" — preview the vCard data.',
      'Download as PNG (for print) or SVG (for scaling).'
    ],
    tips: [
      'Keep it minimal — only include fields you want public.',
      'SVG is best for business cards — scales without quality loss.'
    ],
    faq: [
      { q: 'What vCard version is used?', a: 'vCard 3.0 by default (widest compatibility). Option for 4.0 if needed.' },
      { q: 'Can I add multiple phone numbers?', a: 'Current version supports one phone/email. For multiple, use the QR Generator tool with custom vCard text.' }
    ]
  },
  { id: 'qr-to-pdf', slug: 'qr-to-pdf', name: 'QR to PDF', short: 'Export QR as PDF', description: 'Generate multiple QR codes and export them as a printable PDF document.', category: 'qr', sub: 'export', icon: FaFileExport, keywords: ['qr', 'pdf', 'export', 'print', 'batch'],
    whatItDoes: 'QR to PDF creates a printable PDF document containing multiple QR codes. Enter a list of data (one per line) or upload a CSV. Choose QR code size, error correction, and layout (grid: 2, 3, or 4 columns per page). Generates a PDF with page numbers, optional labels under each code, and cut marks for printing. Ideal for event tickets, inventory labels, or product tags.',
    howToUse: [
      'Enter data lines (one QR code per line) or upload CSV.',
      'Set QR options: size, error correction (M recommended).',
      'Choose layout: 2, 3, or 4 columns per page.',
      'Optional: Add label text under each code.',
      'Click "Generate PDF" — download multi-page PDF.'
    ],
    tips: [
      'Use CSV upload for hundreds of codes — first column used as data.',
      'Add 2mm margins in print settings for clean cuts.'
    ],
    faq: [
      { q: 'How many QR codes per page?', a: '2-col = ~12/page, 3-col = ~24/page, 4-col = ~40/page (A4). Adjust size in options.' },
      { q: 'Can I add a logo to each QR code?', a: 'Not in this tool. Use QR Customizer for single codes with logos, then combine manually.' }
    ]
  },

  // ---------- UTILITY (Phase 4) ----------
  { id: 'currency-chart', slug: 'currency-chart', name: 'Currency Chart', short: 'Rate trends', description: 'Visualize exchange rate trends over time with interactive charts. Historical data and stats.', category: 'utility', sub: 'converters', icon: FaChartLine, offline: false, keywords: ['currency', 'chart', 'graph', 'exchange', 'rate', 'trend'],
    whatItDoes: 'Currency Chart displays historical exchange rate trends for any currency pair. Select base and target currencies, choose time range (7 days, 30 days, 90 days, 1 year, 5 years, max), and view an interactive line chart with hover tooltips. Shows key statistics: current rate, period high/low, % change, and volatility. Data sourced from a reliable FX API, cached hourly.',
    howToUse: [
      'Select base currency (e.g., USD) and target currency (e.g., EUR).',
      'Choose time range: 1W, 1M, 3M, 1Y, 5Y, or Max.',
      'Chart renders with interactive tooltips (date, rate).',
      'View stats below: current rate, change %, high, low, volatility.'
    ],
    tips: [
      'Use 1Y or 5Y for long-term trend analysis before large conversions.',
      'Volatility indicator helps assess risk for international payments.'
    ],
    faq: [
      { q: 'How often is data updated?', a: 'Rates update hourly from the API. Chart data is historical and does not change intraday.' },
      { q: 'Can I compare multiple pairs?', a: 'Current version shows one pair at a time. Open multiple tabs to compare.' }
    ]
  },
  { id: 'color-blindness', slug: 'color-blindness', name: 'Color Blindness Simulator', short: 'See like others', description: 'Simulate how images look to people with protanopia, deuteranopia, tritanopia, or achromatopsia.', category: 'dev', sub: 'tools', icon: FaEye, accept: IMG, keywords: ['color', 'blindness', 'accessibility', 'vision', 'simulate'],
    whatItDoes: 'Color Blindness Simulator applies CVD (Color Vision Deficiency) simulation matrices to uploaded images, showing how they appear to people with Protanopia (red-blind), Deuteranopia (green-blind), Tritanopia (blue-blind), or Achromatopsia (monochrome). Uses the Brettel-Viénot-Mollon algorithm for accurate simulation. Upload an image, select deficiency type, and compare side-by-side with original. Essential for accessible design validation.',
    howToUse: [
      'Upload an image (PNG, JPEG, WebP, SVG).',
      'Select simulation type: Protanopia, Deuteranopia, Tritanopia, or Achromatopsia.',
      'View side-by-side: original left, simulated right.',
      'Toggle "Show difference" to highlight problematic color pairs.',
      'Download simulated image for documentation.'
    ],
    tips: [
      'Test your UI screenshots, charts, and data visualizations before publishing.',
      'Deuteranopia (green-blind) is most common (~6% of males). Test for this first.'
    ],
    faq: [
      { q: 'Is this simulation medically accurate?', a: 'It uses standard CVD simulation matrices (Brettel et al.). Individual perception varies, but it\'s the industry standard for design validation.' },
      { q: 'Can I simulate on live web pages?', a: 'This tool works on uploaded images. For live pages, use browser dev tools (Chrome: Rendering > Emulate vision deficiencies).' }
    ]
  },
  { id: 'text-to-handwriting', slug: 'text-to-handwriting', name: 'Text to Handwriting', short: 'Realistic script', description: 'Convert typed text into realistic handwriting with multiple fonts, ink colors, and paper styles.', category: 'utility', sub: 'fun', icon: FaPenFancy, keywords: ['handwriting', 'script', 'pen', 'cursive', 'font'],
    whatItDoes: 'Text to Handwriting transforms typed text into realistic handwritten output. Choose from multiple handwriting fonts (cursive, print, casual), ink colors (black, blue, fountain pen shades), and paper styles (blank, lined, graph, dot grid). Adjust letter spacing, word spacing, line height, and randomness for natural variation. Export as high-resolution PNG or PDF. Great for personalized notes, cards, or design mockups.',
    howToUse: [
      'Type or paste your text (up to 2000 characters).',
      'Select handwriting font, ink color, and paper style.',
      'Adjust spacing, size, and randomness sliders for natural look.',
      'Click "Generate" — preview updates live.',
      'Download as PNG (image) or PDF (print-ready).'
    ],
    tips: [
      'Increase randomness slightly (10-20%) for authentic variation.',
      'Lined paper style works best for letters; blank for signatures.'
    ],
    faq: [
      { q: 'Can I use my own handwriting font?', a: 'Not currently — only built-in fonts. For custom fonts, use a font generator + design tool.' },
      { q: 'Is the output vector or raster?', a: 'PNG/PDF are raster. For vector, trace in a design tool.' }
    ]
  },
  { id: 'heatmap-generator', slug: 'heatmap-generator', name: 'Heatmap Generator', short: 'Data visualization', description: 'Create beautiful heatmap visualizations from numerical data. Multiple colormaps and export.', category: 'dev', sub: 'generators', icon: FaFire, keywords: ['heatmap', 'visualization', 'data', 'chart', 'color'],
    whatItDoes: 'Heatmap Generator creates publication-quality heatmaps from numerical data. Input data as CSV, JSON array, or manual grid entry. Choose from 10+ colormaps (Viridis, Plasma, Inferno, Magma, Turbo, RdYlBu, etc.). Configure axis labels, value annotations, color scale (linear/log), and dendrogram clustering. Export as high-resolution PNG, SVG, or interactive HTML. Ideal for correlation matrices, gene expression, usage analytics, and geographic data.',
    howToUse: [
      'Paste CSV data, upload file, or enter values in the grid editor.',
      'Select colormap (Viridis recommended for perceptual uniformity).',
      'Set color scale: Linear (default) or Logarithmic for skewed data.',
      'Enable clustering (hierarchical) to reorder rows/columns by similarity.',
      'Add axis labels, title, and value annotations.',
      'Export as PNG (raster), SVG (vector), or HTML (interactive with tooltips).'
    ],
    tips: [
      'Viridis is colorblind-safe and printer-friendly. Avoid Jet/Rainbow for scientific data.',
      'Log scale reveals patterns in data with exponential ranges (e.g., website traffic).'
    ],
    faq: [
      { q: 'What data formats are accepted?', a: 'CSV (comma/tab/semicolon), JSON array of arrays, or manual grid entry.' },
      { q: 'Can it handle missing values?', a: 'Yes, leave cells empty or use "NaN" — they render as transparent/gray with a legend note.' }
    ]
  },
]

export const CATEGORY_META: Record<string, { label: string; description: string; gradient: string; icon: IconType }> = {
  pdf: { label: 'PDF Tools', description: 'Merge, split, compress, convert & edit PDFs', gradient: 'from-rose-500 to-orange-500', icon: FaFilePdf },
  image: { label: 'Image Tools', description: 'Resize, compress, convert & enhance images', gradient: 'from-brand-500 to-fuchsia-500', icon: FaImage },
  qr: { label: 'QR Tools', description: 'Generate, scan & batch QR codes', gradient: 'from-accent-500 to-emerald-500', icon: FaQrcode },
  dev: { label: 'Developer Tools', description: 'Code utilities, formatters, converters & generators for developers', gradient: 'from-cyan-500 to-blue-600', icon: FaCode },
  utility: { label: 'Utilities', description: 'Everyday tools — calculators, converters, text & fun utilities', gradient: 'from-amber-500 to-yellow-400', icon: FaSlidersH },
}

export const SUBCATEGORY_META: Record<string, Record<string, { label: string; icon: IconType }>> = {
  pdf: {
    'merge-split': { label: 'Merge & Split', icon: FaObjectGroup },
    compress: { label: 'Compress', icon: FaFileArchive },
    convert: { label: 'Convert', icon: FaExchangeAlt },
    edit: { label: 'Edit', icon: FaPen },
    security: { label: 'Security', icon: FaLock },
    analyze: { label: 'Analyze', icon: FaSearch },
  },
  image: {
    resize: { label: 'Resize', icon: FaExpandArrowsAlt },
    compress: { label: 'Compress', icon: FaCompressAlt },
    convert: { label: 'Convert', icon: FaExchangeAlt },
    edit: { label: 'Edit', icon: FaCut },
    analyze: { label: 'Analyze', icon: FaInfoCircle },
    create: { label: 'Create', icon: FaPlus },
  },
  qr: {
    generate: { label: 'Generate', icon: FaQrcode },
    scan: { label: 'Scan', icon: FaCamera },
    export: { label: 'Export', icon: FaFileExport },
  },
  dev: {
    formatters: { label: 'Formatters', icon: FaCode },
    converters: { label: 'Converters', icon: FaExchangeAlt },
    generators: { label: 'Generators', icon: FaMagic },
    tools: { label: 'Tools', icon: FaWrench },
  },
  utility: {
    calculators: { label: 'Calculators', icon: FaCalculator },
    converters: { label: 'Converters', icon: FaExchangeAlt },
    text: { label: 'Text', icon: FaFont },
    fun: { label: 'Fun', icon: FaDiceD6 },
    security: { label: 'Security', icon: FaKey },
  },
}

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug)
export const toolsByCategory = (cat: string) => TOOLS.filter((t) => t.category === cat)
export const toolsBySub = (cat: string, sub: string) => TOOLS.filter((t) => t.category === cat && t.sub === sub)
export const popularTools = () => TOOLS.filter((t) => t.popular)
