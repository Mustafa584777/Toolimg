import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Binary,
  CheckCircle2,
  Code2,
  Lock,
  Pipette,
  ShieldCheck,
  ShieldOff,
} from 'lucide-react';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/privacy-dev';

const PRIVACY_DEV_ARCHIVE_FAQS = [
  {
    question:
      'Are sensitive photographs or proprietary assets uploaded to clean EXIF metadata or extract colors?',
    answer:
      'No. All Privacy & Dev tools execute 100% locally inside your browser using HTML5 Canvas and FileReader APIs. No image bytes ever leave your computer or phone memory.',
  },
  {
    question:
      'What hidden data does EXIF Metadata Remover strip from photos?',
    answer:
      'It scrubs GPS latitude/longitude coordinates, exact shooting timestamps, camera serial numbers, lens model tags, and software signatures cleanly by drawing pixels onto a fresh HTML5 Canvas buffer.',
  },
  {
    question:
      'What is the difference between Image to Base64 Encoder and Base64 to Image Decoder?',
    answer:
      'Image to Base64 Encoder converts local PNG/JPG/SVG/WebP assets into inline Data URIs ready for HTML <img> tags or CSS backgrounds, while Base64 to Image Decoder reverses raw Base64 text back into inspectable, downloadable image files.',
  },
  {
    question:
      'Can Image Color Picker sample exact pixel HEX values and dominant palettes offline?',
    answer:
      'Yes. Click anywhere on the interactive canvas to grab an exact pixel HEX and RGB value, or copy any swatch from the extracted dominant palette without installing browser extensions.',
  },
];

const privacyDevArchiveStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${CANONICAL_URL}#collection`,
      name: 'Privacy, EXIF Scrubbing & Dev Tools Archive — toolimg.online',
      url: CANONICAL_URL,
      description:
        'Client-side archive of image privacy and developer utilities to remove EXIF/GPS metadata, encode/decode Base64 Data URIs, and extract HEX/RGB palettes offline.',
      hasPart: [
        {
          '@type': 'SoftwareApplication',
          name: 'EXIF Metadata Remover',
          url: 'https://toolimg.online/privacy-dev/remove-exif-data',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Image to Base64 Encoder',
          url: 'https://toolimg.online/privacy-dev/image-to-base64',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Base64 to Image Decoder',
          url: 'https://toolimg.online/base64-to-image',
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Image Color Picker & Palette',
          url: 'https://toolimg.online/privacy-dev/pick-color-from-image',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: PRIVACY_DEV_ARCHIVE_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export const metadata: Metadata = {
  title:
    'Privacy, EXIF Scrubbing & Dev Tools Archive — Base64 & Color Picker | toolimg.online',
  description:
    'Strip GPS and camera EXIF metadata, encode images to Base64 Data URIs, decode Base64 strings back to PNG/JPG, and sample HEX/RGB palettes 100% locally in your browser.',
  keywords: [
    'remove exif data online free',
    'strip gps metadata from photo',
    'image to base64 encoder',
    'base64 to image decoder',
    'pick color from image hex rgb',
    'privacy developer image tools',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: 'website',
    url: CANONICAL_URL,
    title: 'Privacy, EXIF Scrubbing & Dev Tools Archive | toolimg.online',
    description:
      'Clean EXIF GPS tags, convert Base64 Data URIs, and extract HEX color palettes privately in browser memory.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy & Dev Image Tools Archive — toolimg.online',
    description:
      'Zero-upload EXIF scrubbing, Base64 Data URI encoding/decoding, and HEX color sampling.',
  },
};

const PRIVACY_DEV_TOOLS = [
  {
    href: '/privacy-dev/remove-exif-data',
    title: 'EXIF & GPS Metadata Remover',
    target: 'Privacy Scrub',
    icon: ShieldOff,
    description:
      'Erase hidden GPS home coordinates, smartphone model serials, exposure telemetry, and date headers before posting photos online or on marketplaces.',
    bullets: [
      'Scrubs EXIF, IPTC, XMP & GPS tags via clean Canvas export',
      'Preserves original visual pixel clarity with zero server uploads',
    ],
    cta: 'Open EXIF metadata remover',
  },
  {
    href: '/privacy-dev/image-to-base64',
    title: 'Image to Base64 Encoder',
    target: 'Data URI',
    icon: Binary,
    description:
      'Convert small icons, logos, and email assets directly into copy-ready Base64 strings and Data URIs for inline HTML, React, and CSS backgrounds.',
    bullets: [
      'Outputs valid data:image/...;base64 payloads in 1 click',
      'Includes instant copy button & decoder toggle',
    ],
    cta: 'Open Image to Base64 encoder',
  },
  {
    href: '/base64-to-image',
    title: 'Base64 to Image Decoder',
    target: 'Decode Asset',
    icon: Code2,
    description:
      'Paste any raw Base64 payload or Data URI string from API responses, JSON fixtures, or CSS stylesheets to preview pixel dimensions and save cleanly.',
    bullets: [
      'Accepts both full data:image/* URIs and raw Base64 text',
      'Renders live image preview & size check before download',
    ],
    cta: 'Open Base64 to Image decoder',
  },
  {
    href: '/privacy-dev/pick-color-from-image',
    title: 'Image Color Picker & Palette',
    target: 'HEX & RGB',
    icon: Pipette,
    description:
      'Click any pixel on screenshots, brand moodboards, or product photos to inspect exact HEX/RGB codes and copy dominant extracted color palettes.',
    bullets: [
      'Precision pixel-level canvas eyedropper + 6-swatch palette',
      '1-click HEX color copy for Tailwind, Figma & CSS',
    ],
    cta: 'Open color picker & palette',
  },
];

const PRIVACY_DEV_MATRIX = [
  {
    tool: 'EXIF Metadata Remover',
    href: '/privacy-dev/remove-exif-data',
    inputOutput: 'JPG / PNG / WebP → Clean JPG or PNG',
    bestFor: 'Cleaning home GPS tags & camera serials before public sharing',
  },
  {
    tool: 'Image to Base64 Encoder',
    href: '/privacy-dev/image-to-base64',
    inputOutput: 'Image File → Data URI / Base64 String',
    bestFor: 'Inlining icons into CSS, HTML emails & single-file templates',
  },
  {
    tool: 'Base64 to Image Decoder',
    href: '/base64-to-image',
    inputOutput: 'Base64 Text → Downloadable Image',
    bestFor: 'Inspecting encoded API payloads, SVGs & embedded CSS sprites',
  },
  {
    tool: 'Image Color Picker',
    href: '/privacy-dev/pick-color-from-image',
    inputOutput: 'Any Photo → Exact HEX & RGB Swatches',
    bestFor: 'Sampling brand colors and generating CSS palette tokens offline',
  },
];

export default function PrivacyDevArchivePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(privacyDevArchiveStructuredData),
        }}
      />

      <section className="hero-orange-glow py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280] hover:text-[#EA580C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to toolimg.online Homepage</span>
          </Link>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                Privacy, EXIF &amp;{' '}
                <span className="text-orange-gradient">Dev Tools Archive</span>
              </h1>
              <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
                Developer-grade browser tools to{' '}
                <strong className="font-semibold text-[#111827]">
                  strip EXIF metadata
                </strong>
                , encode images to Base64 Data URIs, decode raw Base64 payloads
                into downloadable photos, and inspect exact pixel HEX/RGB color
                palettes with zero server uploads.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>4 Privacy &amp; Dev Engines</span>
            </span>
          </div>

          {/* All 4 Privacy & Dev Tools */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRIVACY_DEV_TOOLS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.href}
                  className="card-orange-sheen group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] p-6 shadow-[0_1px_3px_rgba(17,24,39,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#FDBA74] hover:shadow-[0_12px_28px_-10px_rgba(234,88,12,0.14)]"
                >
                  <div>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <Link
                          href={item.href}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF7ED] text-[#EA580C]"
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </Link>
                        <span className="rounded-lg border border-[#FED7AA] bg-[#FFF7ED] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#C2410C] tabular-nums">
                          {item.target}
                        </span>
                      </div>
                      <Link
                        href={item.href}
                        aria-label={`Open ${item.title}`}
                        className="p-1.5 text-[#9CA3AF] group-hover:text-[#EA580C]"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>

                    <h2 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                      <Link href={item.href} className="hover:text-[#EA580C]">
                        {item.title}
                      </Link>
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                      {item.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#4B5563]">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-[#059669]"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-[#F3F4F6] pt-4">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C] hover:text-[#C2410C]"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/* Editorial Section 1 */}
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              True Local Execution for{' '}
              <span className="text-orange-gradient">
                Privacy Scrubbing &amp; Dev Assets
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Uploading a personal photograph to a cloud EXIF remover just to
              erase location data defeats the point of privacy. In our{' '}
              <strong className="font-semibold text-[#111827]">
                Privacy &amp; Dev archive
              </strong>
              , sensitive files never hit external storage: strip location
              headers with{' '}
              <Link
                href="/privacy-dev/remove-exif-data"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                EXIF Metadata Remover
              </Link>
              , convert inline assets with{' '}
              <Link
                href="/privacy-dev/image-to-base64"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Image to Base64
              </Link>{' '}
              and{' '}
              <Link
                href="/base64-to-image"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Base64 to Image
              </Link>
              , or extract pixel values cleanly with{' '}
              <Link
                href="/privacy-dev/pick-color-from-image"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Image Color Picker
              </Link>
              .
            </p>
          </section>

          {/* Section 2: Spec Matrix Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Privacy &amp; Developer Utility Comparison
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Jump straight to the browser tool built for your security or
              frontend engineering task:
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Tool Name</th>
                      <th className="px-5 py-3.5">Input &rarr; Output</th>
                      <th className="px-5 py-3.5">Primary Workflow</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {PRIVACY_DEV_MATRIX.map((row) => (
                      <tr key={row.tool} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-bold">
                          <Link
                            href={row.href}
                            className="text-[#EA580C] hover:underline"
                          >
                            {row.tool} &rarr;
                          </Link>
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-medium text-[#111827]">
                          {row.inputOutput}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.bestFor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 3: 3-Card Engineering Highlights */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Why Security Teams &amp; Developers Trust Local Processing
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Zero Server Exposure
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Photos containing sensitive home GPS coordinates never leave
                  your browser tab during scrubbing.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Binary className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Instant Data URI Round-Trip
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Encode images into inline CSS/HTML strings or decode Base64
                  blobs back into previewable PNGs instantaneously.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Pipette className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Pixel-Accurate Color Sampling
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Inspect exact RGB channels and copy 6-digit HEX codes directly
                  from any design mockup or photograph.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Privacy &amp; Dev Tools
            </h2>
            <div className="mt-5 space-y-4">
              {PRIVACY_DEV_ARCHIVE_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-5"
                >
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Back-to-Homepage Box */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F3F4F6] bg-[#FAFAFA] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                Need Exact-KB Compression, Format Converters, or AI OCR?
              </h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                Return to the main toolimg.online homepage to explore all
                browser image utilities.
              </p>
            </div>
            <Link
              href="/"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED] hover:text-[#EA580C]"
            >
              <span>Go to toolimg.online Homepage</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
