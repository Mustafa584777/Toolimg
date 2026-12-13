import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Binary,
  CheckCircle2,
  Code2,
  Lock,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/privacy-dev/image-to-base64';

const IMAGE_TO_BASE64_FAQS = [
  {
    question:
      'When should developers inline an image as a Base64 Data URI instead of linking a file?',
    answer:
      'Base64 Data URIs shine for tiny icons, critical-path SVG favicons, offline single-file HTML reports, and HTML email templates because they eliminate extra HTTP requests and prevent broken image paths.',
  },
  {
    question:
      'What MIME prefix does Image to Base64 Encoder generate?',
    answer:
      'It outputs a ready-to-paste Data URI matching your exact source format—such as data:image/png;base64,..., data:image/jpeg;base64,..., or data:image/svg+xml;base64,...—ready for <img src="..."> or CSS background-image: url(...).',
  },
  {
    question:
      'Can I also convert an existing Base64 string back into a downloadable PNG or JPG?',
    answer:
      'Yes. Click Base64 to Image Decoder right above the workspace—or open our dedicated Base64 to Image Decoder tool linked below.',
  },
  {
    question:
      'Are internal company logos or proprietary screenshots sent over the network?',
    answer:
      'Never. FileReader converts binary bytes to Base64 directly inside your browser memory with zero network calls.',
  },
];

const structuredDataImgToB64 = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Image to Base64 Encoder — toolimg.online',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser developer tool to convert PNG, JPG, WebP, and SVG images into copy-ready Base64 Data URIs for HTML, CSS, and JSON payloads offline.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: IMAGE_TO_BASE64_FAQS.map((item) => ({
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
  title: 'Image to Base64 Encoder Online Free — Data URI & CSS String Generator',
  description:
    'Convert PNG, JPG, WebP, or SVG images directly into copy-ready Base64 Data URIs for HTML, CSS background-image, and API fixtures 100% locally in your browser.',
  keywords: [
    'image to base64 encoder',
    'convert image to base64 data uri online free',
    'png to base64 css string',
    'svg to data uri converter',
    'encode photo to base64 offline',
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
    title: 'Image to Base64 & Data URI Encoder | toolimg.online',
    description:
      'Encode PNG, JPG, WebP, and SVG icons to copy-ready Base64 Data URIs privately in browser memory.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image to Base64 Encoder Online Free',
    description:
      'Zero-upload Data URI & Base64 encoder built for frontend developers.',
  },
};

const DATA_URI_EXAMPLES = [
  {
    target: 'HTML <img> Tag',
    snippet: '<img src="data:image/png;base64,iVBOR..." alt="Icon" />',
    bestUse: 'Single-file HTML emails, printable PDFs & offline exports',
  },
  {
    target: 'CSS Background Image',
    snippet: 'background-image: url("data:image/svg+xml;base64,PHN2...");',
    bestUse: 'Critical above-the-fold UI badges & custom cursors',
  },
  {
    target: 'JSON / Test Fixture',
    snippet: '{ "avatarDataUri": "data:image/webp;base64,UklGR..." }',
    bestUse: 'API payload testing & local mock data payloads',
  },
];

export default function ImageToBase64Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataImgToB64),
        }}
      />

      <ToolWorkspace
        title="Image to Base64 Encoder"
        description="Generate inline Data URIs and Base64 strings from PNG, JPG, WebP, or SVG images for HTML, CSS backgrounds, and JSON payloads—100% locally."
        category="privacy-dev"
        mode="base64"
        preset={{ base64Direction: 'encode' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Zero-Latency Asset Inlining with{' '}
              <span className="text-orange-gradient">
                Image to Base64 Encoder
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Embedding small UI icons, signatures, or vector markers directly
              inside HTML templates, CSS stylesheets, or JSON configs removes
              external asset dependencies completely. Our{' '}
              <strong className="font-semibold text-[#111827]">
                Image to Base64 encoder
              </strong>{' '}
              reads any dropped file directly via browser FileReader and outputs
              a clean Data URI ready to copy with one click.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Have a raw Base64 payload from an API log that you need to view
              and download instead? Switch to our dedicated{' '}
              <Link
                href="/base64-to-image"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Base64 to Image Decoder
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Where Encoded Data URIs Plug Directly Into Code
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Context</th>
                      <th className="px-5 py-3.5">Usage Pattern</th>
                      <th className="px-5 py-3.5">Ideal Scenario</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {DATA_URI_EXAMPLES.map((row) => (
                      <tr key={row.target} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.target}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#EA580C]">
                          {row.snippet}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.bestUse}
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
              Built for Frontend Engineers &amp; Email Designers
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Binary className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Full Data URI Header
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Includes exact MIME type prefix automatically so HTML and CSS
                  browsers render pasted URIs immediately.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Bidirectional Switcher
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Flip cleanly between encoding local files and decoding Base64
                  strings right in the mode bar.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Offline Encoding
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Proprietary client icons and internal screenshots encode
                  strictly inside your browser memory.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Image to Base64 Encoder
            </h2>
            <div className="mt-5 space-y-4">
              {IMAGE_TO_BASE64_FAQS.map((faq) => (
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
              Decode Base64 payloads back into PNGs, strip hidden EXIF GPS
              headers, or sample exact pixel HEX palettes below.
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
                href="/base64-to-image"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Base64 to Image Decoder</span>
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
