import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FileDown,
  Lock,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/base64-to-image';

const BASE64_TO_IMAGE_FAQS = [
  {
    question:
      'Can I paste both raw Base64 strings and full Data URIs?',
    answer:
      'Yes. Whether your string begins with a full prefix like data:image/png;base64,... or contains only raw Base64 characters copied from a JSON response or database column, our decoder automatically handles both and previews the image.',
  },
  {
    question:
      'Which image formats can Base64 to Image Decoder preview and export?',
    answer:
      'It decodes PNG, JPEG, WebP, GIF, and SVG Data URIs natively inside your browser, displays exact pixel width, height, and byte size, and lets you download the restored file immediately.',
  },
  {
    question:
      'How can I convert an image file back into Base64 code?',
    answer:
      'Click Image to Base64 Encoder in the mode toggle right above the input box—or open our dedicated Image to Base64 Encoder page linked below.',
  },
  {
    question:
      'Are confidential API tokens or encoded documents ever logged on a server?',
    answer:
      'Never. Base64 decoding happens strictly inside your browser tab memory via native Blob & Fetch Data URI APIs.',
  },
];

const structuredDataB64ToImg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Base64 to Image Decoder — toolimg.online',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to decode any Base64 string or Data URI into a previewable, downloadable PNG, JPG, WebP, or SVG image offline.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: BASE64_TO_IMAGE_FAQS.map((item) => ({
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
  title: 'Base64 to Image Decoder Online Free — Preview & Download PNG/JPG',
  description:
    'Paste any Base64 string or Data URI to preview image dimensions, inspect byte size, and download cleanly as PNG, JPG, WebP, or SVG right inside your browser.',
  keywords: [
    'base64 to image decoder',
    'convert base64 string to png online free',
    'data uri to image previewer',
    'decode base64 jpg browser tool',
    'view base64 image offline',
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
    title: 'Base64 to Image Decoder Online Free | toolimg.online',
    description:
      'Decode Base64 payloads and Data URIs back into downloadable PNG, JPG, and WebP files locally.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Base64 to Image Decoder Online Free',
    description:
      'Instant client-side Base64 & Data URI image previewer and downloader.',
  },
};

const SUPPORTED_PAYLOADS = [
  {
    prefix: 'data:image/png;base64,...',
    detectedExt: '.PNG',
    typicalSource: 'Canvas exports, screenshots & transparent icons',
  },
  {
    prefix: 'data:image/jpeg;base64,...',
    detectedExt: '.JPG / .JPEG',
    typicalSource: 'REST API image blobs, user uploads & thumbnails',
  },
  {
    prefix: 'Raw Base64 (no header)',
    detectedExt: '.PNG (auto-wrapped)',
    typicalSource: 'Database text fields, webhook JSON payloads & logs',
  },
];

export default function Base64ToImagePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataB64ToImg),
        }}
      />

      <ToolWorkspace
        title="Base64 to Image Decoder"
        description="Paste any Base64 string or Data URI from JSON payloads, CSS files, or API logs to preview dimensions and download as PNG, JPG, or WebP locally."
        category="privacy-dev"
        mode="base64"
        preset={{ base64Direction: 'decode' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Inspect &amp; Save Encoded Payloads with{' '}
              <span className="text-orange-gradient">
                Base64 to Image Decoder
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Debugging API responses, inspecting CSS{' '}
              <code className="font-mono text-xs text-[#111827]">
                url(data:image/...)
              </code>{' '}
              rules, or recovering embedded assets from JSON fixtures is
              painful when staring at thousands of Base64 characters. Our{' '}
              <strong className="font-semibold text-[#111827]">
                Base64 to Image decoder
              </strong>{' '}
              turns raw Base64 text back into a live visual preview along with
              exact pixel width, height, and file size.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Need to generate a new Base64 string from a local logo or icon
              instead? Switch directly to our{' '}
              <Link
                href="/privacy-dev/image-to-base64"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Image to Base64 Encoder
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Supported Data URI &amp; Raw Base64 Formats
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Input Format</th>
                      <th className="px-5 py-3.5">Restored Extension</th>
                      <th className="px-5 py-3.5">Common Developer Source</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {SUPPORTED_PAYLOADS.map((row) => (
                      <tr key={row.prefix} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#111827]">
                          {row.prefix}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.detectedExt}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.typicalSource}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Fast, Safe Payload Inspection in Browser Memory
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Dimension &amp; Size Telemetry
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Verifies exact natural pixel width, height, and byte payload
                  right inside the output card.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  1-Click File Export
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Save decoded strings back to your drive with the right MIME
                  file extension automatically.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Safe for Internal Payloads
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Production API responses and internal assets decode locally
                  without leaving your workstation.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Base64 to Image Decoder
            </h2>
            <div className="mt-5 space-y-4">
              {BASE64_TO_IMAGE_FAQS.map((faq) => (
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

          {/* Related Privacy & Dev Category Tools */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Explore More Tools in the Privacy &amp; Dev Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Encode local icons to Base64, clean hidden EXIF GPS location tags,
              or sample HEX/RGB palettes below.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/privacy-dev"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Privacy &amp; Dev Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy-dev/image-to-base64"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image to Base64 Encoder</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy-dev/remove-exif-data"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>EXIF Metadata Remover</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy-dev/pick-color-from-image"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image Color Picker</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
