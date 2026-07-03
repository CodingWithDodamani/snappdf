export interface PillarPage {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  h1: string
  intro: string
  icon: string
  gradient: string
  category: string
  toolSlugs: string[]
  sections: {
    heading: string
    content: string[]
    list?: string[]
  }[]
  faq: { q: string; a: string }[]
}

export const PILLAR_PAGES: Record<string, PillarPage> = {
  'pdf-tools': {
    slug: 'pdf-tools',
    title: 'Free Online PDF Tools — Merge, Split, Compress & Convert',
    metaTitle: 'Free Online PDF Tools — Merge, Split, Compress & Convert | iLike2PDF',
    metaDescription: '99% free, private PDF tools for merging, splitting, compressing, converting, and editing PDFs. No uploads, no tracking, works offline in your browser.',
    keywords: ['pdf tools', 'online pdf editor', 'merge pdf free', 'split pdf online', 'compress pdf', 'pdf converter', 'free pdf tools', 'pdf to image', 'image to pdf', 'edit pdf online'],
    h1: 'Free Online PDF Tools',
    intro: 'iLike2PDF offers 25 free, private PDF tools that run entirely in your browser. Merge, split, compress, convert, sign, and edit PDFs without uploading files to any server. Your documents never leave your device — 100% private, 100% free, works offline.',
    icon: 'FileText',
    gradient: 'from-rose-500 to-pink-600',
    category: 'pdf',
    toolSlugs: ['merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-image', 'image-to-pdf', 'organize-pdf', 'rotate-pdf', 'protect-pdf', 'unlock-pdf', 'pdf-metadata', 'pdf-crop', 'pdf-annotate', 'pdf-page-numbers', 'watermark-pdf', 'extract-images', 'pdf-to-text', 'pdf-compress-advanced', 'pdf-page-grid', 'pdf-to-word', 'extract-pages', 'delete-pages', 'compare-pdf', 'sign-pdf', 'markdown-to-pdf', 'pdf-bookmarks'],
    sections: [
      {
        heading: 'Why Use Browser-Based PDF Tools?',
        content: [
          'Traditional PDF editors require you to upload sensitive documents to third-party servers. With iLike2PDF, every tool runs directly in your browser using JavaScript and WebAssembly — your files never leave your device. This means zero risk of data breaches, no server storage costs, and complete privacy for confidential documents like contracts, tax returns, and medical records.',
          'Browser-based tools also work offline. Once the page loads, you can process PDFs without an internet connection — perfect for travelers, remote workers, or anyone with unreliable connectivity. There are no accounts to create, no subscriptions to manage, and no watermarks on your output.',
        ],
      },
      {
        heading: 'How to Merge PDF Files Online',
        content: [
          'Merging PDFs combines multiple documents into a single file. The iLike2PDF merge tool lets you drag and drop up to 20 PDF files, reorder them by dragging, and generate a merged PDF in seconds. The tool uses pdf-lib under the hood — a battle-tested PDF manipulation library — to ensure your documents are merged correctly without corruption.',
          'To merge PDFs: open the merge tool, drop your files into the upload area, arrange them in the desired order by dragging, then click "Merge PDF." The merged file downloads automatically. This works for combining invoices, assembling reports from multiple chapters, or merging scanned documents into one file.',
        ],
        list: [
          'Supports up to 20 PDF files at once',
          'Drag to reorder before merging',
          'Preserves bookmarks, annotations, and formatting',
          'No file size limit for browser-based processing',
          'Works on desktop, tablet, and mobile',
        ],
      },
      {
        heading: 'How to Split a PDF into Separate Files',
        content: [
          'Splitting a PDF extracts specific pages from a document. If you have a 50-page report and only need pages 10-15, the split tool extracts exactly those pages into a new PDF. This is useful for sharing specific sections of a document, extracting chapters from a textbook, or separating multi-part forms.',
          'The iLike2PDF split tool supports two modes: extract by page range (e.g., pages 1-5 and 20-25) or split every N pages. After splitting, each set of pages becomes a separate downloadable PDF. The original file is not modified — the tool reads the file in memory and creates new PDFs from the selected pages.',
        ],
      },
      {
        heading: 'How to Compress PDF Files Without Losing Quality',
        content: [
          'PDF compression reduces file size by removing redundant metadata, downsampling images, and optimizing internal structures. The iLike2PDF compress tool reduces PDF size by 30-70% while preserving text quality and layout. Compressed PDFs are ideal for email attachments, web uploads, and storage optimization.',
          "The compression process works entirely in your browser — the PDF is not uploaded to any server. For most documents, you won't notice any visual difference after compression. The tool intelligently balances quality vs. size, giving you a single quality slider to control the tradeoff.",
        ],
      },
      {
        heading: 'Convert PDF to Image and Image to PDF',
        content: [
          'Converting PDFs to images extracts each page as a PNG or JPEG file. This is useful for sharing specific pages on social media, creating thumbnails, or using PDF content in design tools. The iLike2PDF PDF-to-image converter renders each page at high resolution (300 DPI by default) for crisp output.',
          'The reverse — image to PDF — combines multiple images into a single PDF document. This is perfect for scanning documents with your phone and combining the photos into a single PDF, or creating a portfolio from design mockups. The tool supports PNG, JPEG, WebP, BMP, and GIF input formats.',
        ],
      },
      {
        heading: 'PDF Security: Protect and Unlock PDFs',
        content: [
          'Protecting a PDF adds password encryption to prevent unauthorized access. The iLike2PDF protect tool applies AES-256 encryption — the same standard used by banks and governments. You can set an owner password (controls editing and printing) and a user password (controls opening).',
          'Unlocking a PDF removes password protection when you know the password. This is useful when you need to edit a protected document but keep entering the password each time. The unlock tool removes the encryption while preserving all content and formatting.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the best free online PDF tool?',
        a: 'iLike2PDF offers 25 free PDF tools including merge, split, compress, convert, protect, and unlock. All tools run in your browser with zero uploads — your files never leave your device.',
      },
      {
        q: 'Can I merge multiple PDF files for free?',
        a: 'Yes. iLike2PDF lets you merge up to 20 PDF files for free. Drag and drop your files, reorder them, and download the merged PDF instantly. No account or signup required.',
      },
      {
        q: 'How do I compress a PDF without losing quality?',
        a: 'Use the iLike2PDF compress tool. It reduces PDF size by 30-70% while preserving text and image quality. The compression happens in your browser — no file uploads needed.',
      },
      {
        q: 'Is it safe to use online PDF tools?',
        a: 'With iLike2PDF, yes. All processing happens in your browser — files are never uploaded to any server. This makes it safer than traditional online PDF tools that store your documents on their servers.',
      },
      {
        q: 'Can I convert PDF to Word for free?',
        a: 'Yes. iLike2PDF includes a free PDF to Word converter that extracts text and layout from PDFs and creates editable .docx files. The conversion runs in your browser for complete privacy.',
      },
      {
        q: 'How do I sign a PDF online for free?',
        a: 'Use the iLike2PDF sign tool. You can draw your signature, type your name, or upload a signature image, then place it anywhere on the PDF. The signed document downloads as a new PDF.',
      },
    ],
  },
  'image-tools': {
    slug: 'image-tools',
    title: 'Free Online Image Tools — Resize, Compress, Convert & Edit',
    metaTitle: 'Free Online Image Tools — Resize, Compress, Convert & Edit | iLike2PDF',
    metaDescription: '25 free, private image tools for resizing, compressing, converting, cropping, and editing photos. No uploads, no tracking, works offline in your browser.',
    keywords: ['image tools', 'online image editor', 'resize image free', 'compress image online', 'image converter', 'free image tools', 'crop image', 'remove background', 'photo editor online', 'image compressor'],
    h1: 'Free Online Image Tools',
    intro: 'iLike2PDF provides 25 free, private image processing tools that run entirely in your browser. Resize, compress, convert, crop, and edit images without uploading them to any server. Your photos never leave your device — 100% private, 100% free, works offline.',
    icon: 'Image',
    gradient: 'from-violet-500 to-purple-600',
    category: 'image',
    toolSlugs: ['resize-image', 'compress-image', 'convert-image', 'crop-image', 'image-to-base64', 'background-remover', 'image-metadata', 'image-ocr', 'watermark-image', 'image-compress-batch', 'image-to-pdf', 'collage-maker', 'passport-photo', 'favicon-generator', 'image-border', 'increase-image-size', 'face-blur', 'photo-to-sketch', 'meme-generator', 'social-media-resizer', 'reduce-image-size', 'image-exif-editor', 'image-to-png', 'svg-to-png', 'color-palette'],
    sections: [
      {
        heading: 'Why Use Browser-Based Image Tools?',
        content: [
          'Online image editors typically require you to upload photos to their servers, raising privacy concerns — especially for sensitive images like ID documents, medical records, or business screenshots. iLike2PDF processes all images directly in your browser using the Canvas API and WebAssembly, so your photos never leave your device.',
          'Browser-based tools are also faster for simple operations. Resizing, cropping, or compressing an image in the browser takes seconds, compared to the upload-process-download cycle of server-based tools. And they work offline — once the page loads, you can process images without an internet connection.',
        ],
      },
      {
        heading: 'How to Resize Images for Free',
        content: [
          'Resizing changes an image\'s dimensions (width × height) in pixels. The iLike2PDF resize tool lets you specify exact dimensions, choose from common presets (Instagram post, Facebook cover, Twitter header), or resize by percentage. It maintains aspect ratio by default to prevent distortion.',
          'Common use cases: resizing photos for social media posts, reducing large images for email attachments, preparing images for website headers, or scaling down screenshots for documentation. The tool supports PNG, JPEG, WebP, BMP, and GIF formats.',
        ],
        list: [
          'Resize by exact pixels, percentage, or presets',
          'Maintains aspect ratio by default',
          'Supports PNG, JPEG, WebP, BMP, GIF',
          'Preview before downloading',
          'Batch resize multiple images at once',
        ],
      },
      {
        heading: 'How to Compress Images Without Losing Quality',
        content: [
          'Image compression reduces file size by optimizing color data, removing metadata, and applying lossy or lossless algorithms. The iLike2PDF compress tool uses smart compression that reduces file size by 40-80% while maintaining visual quality — the difference is usually imperceptible to the human eye.',
          'This is essential for web developers (faster page loads), email users (attachment size limits), and social media (platform compression can degrade quality). Compress your images first to maintain control over quality while meeting size requirements.',
        ],
      },
      {
        heading: 'Remove Image Backgrounds Instantly',
        content: [
          'Background removal isolates the subject of a photo by removing the background. The iLike2PDF background remover uses AI-powered segmentation to detect the foreground subject and create a transparent background. This is useful for product photos, profile pictures, passport photos, and design mockups.',
          'The tool processes the image entirely in your browser using ONNX Runtime Web — the AI model runs locally without sending your photo to any server. Results are typically accurate for portraits, products, and objects with clear edges.',
        ],
      },
      {
        heading: 'Create Passport Photos Online',
        content: [
          'The passport photo tool generates ID-ready photos in standard dimensions for different countries (US, UK, EU, India, etc.). Upload a selfie, and the tool automatically crops, resizes, and positions your face according to passport specifications. You can print multiple copies on a single sheet to save on printing costs.',
          'The tool also validates face positioning — ensuring your eyes are at the correct height and your head is properly centered. This reduces the chance of your passport application being rejected due to photo specifications.',
        ],
      },
      {
        heading: 'Convert Between Image Formats',
        content: [
          'Image format conversion transforms images between PNG, JPEG, WebP, BMP, GIF, and other formats. Each format has different strengths: PNG for transparency and sharp graphics, JPEG for photos with small file sizes, WebP for the best compression, and GIF for simple animations.',
          'The iLike2PDF convert tool lets you choose the output format and quality level. Converting PNG to JPEG reduces file size significantly (useful for photos). Converting JPEG to PNG preserves quality but increases size (useful for editing). Converting to WebP gives the best of both worlds for web use.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the best free online image resizer?',
        a: 'iLike2PDF offers a free image resizer that works in your browser with no uploads. Resize by exact pixels, percentage, or presets for social media. Your images never leave your device.',
      },
      {
        q: 'How do I compress an image without losing quality?',
        a: 'Use the iLike2PDF compress tool. It reduces image file size by 40-80% using smart compression while maintaining visual quality. The process runs entirely in your browser.',
      },
      {
        q: 'Can I remove the background from a photo for free?',
        a: 'Yes. iLike2PDF has a free AI-powered background remover that runs in your browser. Upload a photo and the tool isolates the subject with a transparent background in seconds.',
      },
      {
        q: 'How do I resize an image for Instagram?',
        a: 'Use the iLike2PDF social media resizer tool. It includes presets for Instagram posts (1080×1080), stories (1080×1920), and other platforms. Just select the preset and upload your image.',
      },
      {
        q: 'What image formats does iLike2PDF support?',
        a: 'iLike2PDF supports PNG, JPEG, WebP, BMP, GIF, TIFF, and SVG. You can convert between any of these formats using the free image converter tool.',
      },
    ],
  },
  'qr-tools': {
    slug: 'qr-tools',
    title: 'Free Online QR Code Generator & Scanner — No Sign-Up',
    metaTitle: 'Free Online QR Code Generator & Scanner — No Sign-Up | iLike2PDF',
    metaDescription: '9 free, private QR code tools for generating, scanning, and customizing QR codes. Create QR codes for URLs, WiFi, vCards, and more. No uploads, works offline.',
    keywords: ['qr code generator', 'free qr code', 'qr code maker', 'scan qr code online', 'wifi qr code', 'vcard qr code', 'qr code image', 'custom qr code', 'qr code decoder', 'batch qr code'],
    h1: 'Free Online QR Code Tools',
    intro: 'iLike2PDF offers 9 free, private QR code tools that generate and scan QR codes entirely in your browser. Create QR codes for URLs, WiFi networks, vCards, emails, and more — no server uploads, no tracking, works offline.',
    icon: 'QrCode',
    gradient: 'from-emerald-500 to-teal-600',
    category: 'qr',
    toolSlugs: ['qr-generator', 'qr-scanner', 'wifi-qr', 'vcard-qr', 'qr-customizer', 'qr-to-pdf', 'qr-batch', 'barcode-generator', 'qr-reader'],
    sections: [
      {
        heading: 'Why Generate QR Codes in Your Browser?',
        content: [
          'Most QR code generators send your data to their servers to generate the code. This means your URLs, contact information, and WiFi passwords are transmitted over the internet. iLike2PDF generates QR codes entirely in your browser using the qrcode library — your data never leaves your device.',
          'This is especially important for WiFi QR codes (which contain your network password) and vCard QR codes (which contain personal contact information). Generating these locally prevents sensitive data from being intercepted or stored on third-party servers.',
        ],
      },
      {
        heading: 'How to Create a QR Code for a URL',
        content: [
          'URL QR codes encode a web address that scanners can open directly in a browser. To create one: open the QR generator, paste your URL, choose colors and size, then download the QR code as PNG or SVG. The generated code can be printed on flyers, business cards, posters, or menus.',
          'The iLike2PDF QR generator supports custom colors, logos, and error correction levels. Higher error correction means the QR code remains scannable even if up to 30% is damaged or covered — useful for printed materials that may get worn.',
        ],
        list: [
          'Generate QR codes for URLs, text, emails, and phone numbers',
          'Customize colors, size, and error correction level',
          'Add a logo to the center of the QR code',
          'Download as PNG or SVG format',
          'Batch generate multiple QR codes at once',
        ],
      },
      {
        heading: 'Create WiFi QR Codes for Easy Sharing',
        content: [
          'WiFi QR codes let guests connect to your network by scanning a code instead of typing a password. Create a QR code with your network name (SSID), password, and encryption type (WPA, WEP, or open). Guests scan it with their phone camera and connect instantly — no more reading out complicated passwords.',
          'This is perfect for Airbnbs, offices, restaurants, and homes. Print the QR code and place it where guests can see it. The iLike2PDF WiFi QR tool encrypts your password within the QR code structure — it\'s not visible in plain text.',
        ],
      },
      {
        heading: 'Scan and Read QR Codes Online',
        content: [
          'The iLike2PDF QR scanner uses your device camera to detect and decode QR codes in real-time. Point your camera at any QR code and the decoded content appears instantly. You can then copy the text, open the URL, or download the decoded data.',
          'The scanner also works with image files — upload a photo containing a QR code and the tool extracts the encoded data. This is useful for decoding QR codes from screenshots, printed documents, or images shared on social media.',
        ],
      },
      {
        heading: 'Create vCard QR Codes for Contact Sharing',
        content: [
          'vCard QR codes encode your full contact information — name, phone, email, address, website, and company — into a single scannable code. When someone scans it, their phone prompts them to save you as a contact with all fields pre-filled. This eliminates the errors of manual contact entry.',
          'The iLike2PDF vCard QR tool lets you fill in all contact fields and generates a QR code that works with any modern smartphone camera. Perfect for business cards, name tags, and networking events.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the best free QR code generator?',
        a: 'iLike2PDF offers a free QR code generator that works entirely in your browser. Generate QR codes for URLs, WiFi, vCards, and more with custom colors and logos. No sign-up required.',
      },
      {
        q: 'How do I create a WiFi QR code?',
        a: 'Use the iLike2PDF WiFi QR tool. Enter your network name (SSID), password, and encryption type. The tool generates a QR code that guests can scan to connect instantly — no password typing needed.',
      },
      {
        q: 'Can I scan a QR code from an image?',
        a: 'Yes. iLike2PDF has a QR scanner that can decode QR codes from uploaded images. Just upload a photo containing a QR code and the tool extracts the encoded data.',
      },
      {
        q: 'Are QR codes generated on iLike2PDF private?',
        a: 'Yes. All QR codes are generated entirely in your browser — your data (URLs, passwords, contact info) never leaves your device. No data is sent to any server.',
      },
      {
        q: 'Can I customize the colors of my QR code?',
        a: 'Yes. iLike2PDF lets you customize foreground and background colors, add a logo to the center, and adjust the error correction level for your QR codes.',
      },
    ],
  },
  'developer-tools': {
    slug: 'developer-tools',
    title: 'Free Online Developer Tools — JSON, Regex, Hash & More',
    metaTitle: 'Free Online Developer Tools — JSON, Regex, Hash & More | iLike2PDF',
    metaDescription: '21 free, private developer tools for JSON formatting, regex testing, hash generation, UUID creation, and more. No uploads, works offline in your browser.',
    keywords: ['developer tools', 'json formatter', 'regex tester', 'hash generator', 'uuid generator', 'online dev tools', 'json validator', 'base64 encoder', 'timestamp converter', 'cron expression generator'],
    h1: 'Free Online Developer Tools',
    intro: 'iLike2PDF provides 21 free, private developer tools that run entirely in your browser. Format JSON, test regex patterns, generate hashes, create UUIDs, convert timestamps, and more — all without server round-trips. Your code and data never leave your device.',
    icon: 'Terminal',
    gradient: 'from-blue-500 to-indigo-600',
    category: 'dev',
    toolSlugs: ['json-formatter', 'json-to-csv', 'regex-tester', 'hash-generator', 'uuid-generator', 'base64', 'timestamp-converter', 'cron-generator', 'text-diff', 'lorem-ipsum', 'color-converter', 'base-converter', 'random-number', 'markdown-preview', 'css-gradient-generator', 'box-shadow-generator', 'csv-viewer', 'text-to-handwriting', 'unit-converter', 'text-to-speech', 'age-calculator'],
    sections: [
      {
        heading: 'Why Use Browser-Based Developer Tools?',
        content: [
          'Traditional developer tools often require you to paste code or data into web forms that send it to servers for processing. This is a security risk for proprietary code, API keys, database schemas, or any sensitive data. iLike2PDF processes everything in your browser — your code never leaves your device.',
          'Browser-based tools are also faster for iterative workflows. Formatting JSON, testing regex, or generating hashes happens instantly without network latency. And they work offline — once loaded, you can use all tools without an internet connection, making them ideal for air-gapped environments or travel.',
        ],
      },
      {
        heading: 'Format and Validate JSON Online',
        content: [
          'The iLike2PDF JSON formatter takes minified or malformed JSON and pretty-prints it with proper indentation and syntax highlighting. It also validates JSON structure, highlighting syntax errors with line numbers so you can quickly find and fix issues.',
          'The tool supports JSON to CSV conversion — paste a JSON array and get a downloadable CSV file. This is useful for importing JSON API responses into spreadsheet applications like Excel or Google Sheets.',
        ],
        list: [
          'Pretty-print minified JSON with one click',
          'Syntax highlighting and error detection',
          'JSON to CSV conversion',
          'Handles large JSON files (up to 10MB)',
          'Copy formatted output to clipboard',
        ],
      },
      {
        heading: 'Test Regular Expressions in Real-Time',
        content: [
          'The regex tester lets you write regular expressions and test them against sample text in real-time. As you type the pattern, matches highlight instantly in the test string. This visual feedback makes it easy to build and debug complex regex patterns.',
          'The tool shows all matches, capture groups, and match positions. It also provides a cheat sheet for common regex syntax. Whether you\'re validating email formats, extracting data from logs, or building search patterns, the regex tester speeds up development.',
        ],
      },
      {
        heading: 'Generate Cryptographic Hashes',
        content: [
          'The hash generator creates MD5, SHA-1, SHA-256, and SHA-512 hashes from any text input. Hashes are one-way functions — you can generate a hash from text, but you cannot reverse a hash back to the original text. This is useful for verifying file integrity, creating checksums, and password storage.',
          'To verify a hash: paste the original text and the tool generates its hash. Compare it with the expected hash — if they match, the text is identical. This is commonly used to verify downloaded files haven\'t been tampered with.',
        ],
      },
      {
        heading: 'Generate UUIDs and Timestamps',
        content: [
          'UUID (Universally Unique Identifier) generation creates 128-bit identifiers that are practically guaranteed to be unique across all devices and time. The iLike2PDF UUID tool generates v4 (random) UUIDs — useful for database primary keys, API request IDs, and distributed system identifiers.',
          'The timestamp converter handles Unix timestamps (seconds and milliseconds), ISO 8601 dates, and human-readable formats. Convert a Unix timestamp to a date, or convert a date string to a Unix timestamp — useful for API debugging and log analysis.',
        ],
      },
      {
        heading: 'Compare Text with Diff Tool',
        content: [
          'The text diff tool compares two pieces of text and highlights the differences. Insertions appear in green, deletions in red, and unchanged text remains neutral. This is useful for comparing code versions, verifying document changes, or checking configuration modifications.',
          'The tool handles large texts efficiently and shows a summary of changes (lines added, removed, modified). You can copy the diff output for use in code reviews or documentation.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the best free JSON formatter online?',
        a: 'iLike2PDF offers a free JSON formatter that runs in your browser. Paste your JSON and get instant pretty-printing with syntax highlighting, error detection, and JSON to CSV conversion.',
      },
      {
        q: 'How do I test a regular expression online?',
        a: 'Use the iLike2PDF regex tester. Paste your pattern and test string — matches highlight in real-time as you type. The tool shows all matches, capture groups, and includes a regex cheat sheet.',
      },
      {
        q: 'Can I generate UUIDs for free?',
        a: 'Yes. iLike2PDF has a free UUID generator that creates v4 (random) UUIDs instantly. Just click generate and copy the UUID to your clipboard.',
      },
      {
        q: 'How do I hash a password for free?',
        a: 'Use the iLike2PDF hash generator. Enter your password and choose SHA-256 or SHA-512. The tool generates the hash instantly in your browser — no data is sent to any server.',
      },
      {
        q: 'Can I compare two text files for differences?',
        a: 'Yes. iLike2PDF has a text diff tool that compares two pieces of text and highlights insertions, deletions, and changes with color coding.',
      },
    ],
  },
  'online-tools': {
    slug: 'online-tools',
    title: 'Free Online Tools — Calculators, Converters & Generators',
    metaTitle: 'Free Online Tools — Calculators, Converters & Generators | iLike2PDF',
    metaDescription: '19 free, private online tools for calculators, currency conversion, password generation, and more. No uploads, no tracking, works offline in your browser.',
    keywords: ['online tools', 'free tools online', 'calculator online', 'currency converter', 'password generator', 'bmi calculator', 'loan calculator', 'tip calculator', 'unit converter', 'age calculator'],
    h1: 'Free Online Tools',
    intro: 'iLike2PDF provides 19 free, private utility tools that run entirely in your browser. Calculate BMIs, convert currencies, generate passwords, and more — all without server round-trips. Your data never leaves your device.',
    icon: 'Wrench',
    gradient: 'from-amber-500 to-orange-600',
    category: 'utility',
    toolSlugs: ['bmi-calculator', 'loan-calculator', 'tip-calculator', 'currency-converter', 'currency-chart', 'password-generator', 'scientific-calculator', 'document-size', 'color-picker', 'random-number', 'stopwatch', 'dice-roller', 'color-blindness-simulator', 'heat-map-generator', 'age-calculator', 'unit-converter', 'text-to-speech', 'image-compress-batch', 'de-age'],
    sections: [
      {
        heading: 'Why Use Browser-Based Utility Tools?',
        content: [
          'Many online calculators and converters send your inputs to servers for processing. A loan calculator sends your financial details, a BMI calculator sends your health data, and a password generator could potentially log your passwords. iLike2PDF processes everything in your browser — your data never leaves your device.',
          'Browser-based tools are also faster. No waiting for server responses — calculations happen instantly. They work offline too. Once the page loads, you can use all tools without an internet connection. This makes them reliable for travel, remote work, or areas with poor connectivity.',
        ],
      },
      {
        heading: 'Free BMI Calculator',
        content: [
          'The BMI (Body Mass Index) calculator computes your BMI from your height and weight. Enter your measurements in metric (kg/cm) or imperial (lbs/ft) units, and the calculator instantly shows your BMI category: underweight, normal, overweight, or obese.',
          'BMI is a quick screening tool — it doesn\'t account for muscle mass, bone density, or body composition. Athletes may have a high BMI due to muscle weight. Use BMI as a starting point, not a definitive health assessment.',
        ],
        list: [
          'Supports metric and imperial units',
          'Instant calculation with category display',
          'Visual BMI scale indicator',
          'No data stored or transmitted',
          'Works on mobile and desktop',
        ],
      },
      {
        heading: 'Free Loan Calculator',
        content: [
          'The loan calculator computes monthly payments, total interest, and amortization schedules for any loan amount, interest rate, and term. Enter your loan details and see a breakdown of principal vs. interest for each payment.',
          'Use it to compare loan offers, understand the impact of different interest rates, or see how extra payments reduce total interest. The amortization schedule shows exactly how much of each payment goes to principal vs. interest over the life of the loan.',
        ],
      },
      {
        heading: 'Free Password Generator',
        content: [
          'The password generator creates strong, random passwords with configurable length (8-64 characters), character types (uppercase, lowercase, numbers, symbols), and exclusion rules. Generated passwords use the Web Crypto API for cryptographic randomness — not the predictable Math.random().',
          'Strong passwords are the first line of defense against unauthorized account access. The generator also calculates password entropy (bits of security) so you can see how strong your password is. Use a unique password for every account.',
        ],
      },
      {
        heading: 'Free Currency Converter',
        content: [
          'The currency converter uses real-time exchange rates to convert between 150+ currencies. Enter an amount, select source and target currencies, and see the converted amount instantly. The rate data is fetched periodically and cached in your browser.',
          'The currency chart tool shows historical exchange rate trends for any currency pair. This is useful for travel planning, international business, or understanding currency market movements.',
        ],
      },
      {
        heading: 'Free Scientific Calculator',
        content: [
          'The scientific calculator handles trigonometric functions (sin, cos, tan), logarithms, exponents, roots, factorials, and more. It supports both degrees and radians, and maintains a calculation history so you can review previous results.',
          'This is a full-featured calculator that runs in your browser — no app download needed. It works on any device with a web browser, making it a convenient alternative to dedicated calculator apps.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the best free online calculator?',
        a: 'iLike2PDF offers free online calculators including scientific, BMI, loan, tip, and age calculators. All calculations run in your browser with no data sent to any server.',
      },
      {
        q: 'How do I generate a strong password online?',
        a: 'Use the iLike2PDF password generator. Choose length (8-64 chars) and character types (uppercase, lowercase, numbers, symbols). The tool uses cryptographic randomness for maximum security.',
      },
      {
        q: 'Can I convert currencies for free?',
        a: 'Yes. iLike2PDF has a free currency converter supporting 150+ currencies with real-time exchange rates. Convert any amount instantly — no sign-up required.',
      },
      {
        q: 'How do I calculate my BMI?',
        a: 'Use the iLike2PDF BMI calculator. Enter your height and weight in metric or imperial units. The calculator instantly shows your BMI and category (underweight, normal, overweight, obese).',
      },
      {
        q: 'Are these tools really free?',
        a: 'Yes. All iLike2PDF tools are 100% free with no usage limits, no sign-up required, and no hidden fees. They run entirely in your browser with zero uploads.',
      },
    ],
  },
}

export const PILLAR_SLUGS = Object.keys(PILLAR_PAGES)
