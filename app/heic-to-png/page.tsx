import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Lock,
  ScanEye,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/heic-to-png';

const HEIC_TO_PNG_FAQS = [
  {
    question:
      'When should I convert HEIC to PNG instead of HEIC to JPG?',
    answer:
      'Choose HEIC to PNG whenever your iPhone file contains crisp text, UI screenshots, scanned documents, diagrams, or artwork you plan to edit further in Figma or Photoshop. PNG uses lossless compression so edges never show JPEG compression rings.',
  },
  {
    question:
      'Will converting Apple HEIC to PNG keep my original pixels intact?',
    answer:
      'Yes. Once decoded in memory, PNG saves every RGB pixel losslessly without re-introducing destructive DCT quantization, making it ideal for design assets and clean document archives.',
  },
  {
    question:
      'Can I switch between PNG, JPG, and WebP outputs if a PNG turns out too large?',
    answer:
      'Yes. You can inspect the exact byte count right after processing and switch to WebP or JPG directly using the format toolbar above the workspace.',
  },
  {
    question:
      'Are my private iPhone HEIC files uploaded to any remote server?',
    answer:
      'Never. All conversion happens locally inside your browser Canvas engine—your files never leave your computer or phone.',
  },
];

const structuredDataHeicToPng = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'HEIC to PNG Converter — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to convert iPhone HEIC images into lossless PNGs locally without uploading personal camera roll photos.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: HEIC_TO_PNG_FAQS.map((item) => ({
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
  title: 'HEIC to PNG Converter Online Free — Lossless iPhone Image Export',
  description:
    'Convert iPhone HEIC images into lossless PNG files right inside your browser without uploading personal photos. Crisp edges for screenshots, edits, and design archives.',
  keywords: [
    'heic to png converter',
    'convert heic to png online free',
    'lossless heic converter',
    'iphone heic to png without uploading',
    'apple heic to png browser tool',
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
    title: 'HEIC to PNG Converter Online Free | toolimg.online',
    description:
      'Convert iPhone HEIC photos and UI captures to lossless PNG privately in browser memory.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HEIC to PNG Converter Online Free',
    description:
      'Lossless browser-based Apple HEIC to PNG conversion with zero server uploads.',
  },
};

const LOSSLESS_COMPARISON = [
  {
    attribute: 'Text & UI Line Sharpness',
    pngResult: 'Razor-sharp, zero mosquito noise',
    jpgResult: 'Slight halos around high-contrast text',
  },
  {
    attribute: 'Design Tool Import (Figma / Photoshop)',
    pngResult: 'Zero generational loss on re-save',
    jpgResult: 'Re-quantizes pixels on every save',
  },
  {
    attribute: 'Typical File Weight',
    pngResult: 'Larger lossless payload',
    jpgResult: 'Smaller compact photo file',
  },
];

export default function HeicToPngPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataHeicToPng),
        }}
      />

      <ToolWorkspace
        title="HEIC to PNG Converter"
        description="Convert iPhone HEIC images into lossless PNGs right inside your browser without uploading personal photos—preserving sharp text and fine details."
        category="convert"
        mode="convert-format"
        preset={{ outputFormat: 'image/png' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Lossless Clarity When You{' '}
              <span className="text-orange-gradient">Convert HEIC to PNG</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Converting camera roll images straight to JPEG is great for quick
              sharing, but if your HEIC capture includes handwritten notes,
              slides, product labels, or app mockups, JPEG compression softens
              sharp typography. Our{' '}
              <strong className="font-semibold text-[#111827]">
                HEIC to PNG converter
              </strong>{' '}
              exports an uncompressed lossless PNG pipeline right in browser
              memory.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Prefer a much smaller JPG file for web forms or visa portals
              instead? Switch anytime to our{' '}
              <Link
                href="/convert/heic-to-jpg"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                HEIC to JPG converter
              </Link>{' '}
              while keeping zero upload privacy.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              HEIC to PNG vs HEIC to JPG: Which Export Fits Best?
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Comparison Criteria</th>
                      <th className="px-5 py-3.5">PNG Output (Lossless)</th>
                      <th className="px-5 py-3.5">JPG Output (Compact)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {LOSSLESS_COMPARISON.map((row) => (
                      <tr key={row.attribute} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.attribute}
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#059669]">
                          {row.pngResult}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.jpgResult}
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
              Why Designers &amp; Archivists Choose HEIC to PNG
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Zero Compression Artifacts
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Lossless RGBA output keeps thin diagrams, whiteboards, and
                  scanned receipts legible without ringing noise.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ScanEye className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Live Size &amp; Dimension Check
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Preview exact pixel width, height, and lossless PNG file
                  weight before clicking download.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Local Device Processing
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Your personal iPhone photos never touch remote storage
                  servers or third-party processing queues.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — HEIC to PNG
            </h2>
            <div className="mt-5 space-y-4">
              {HEIC_TO_PNG_FAQS.map((faq) => (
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

          {/* Related Convert Category Tools */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Explore More Tools in the Convert Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Convert transparent PNGs to JPG, export smaller HEIC-to-JPG
              photos, rasterize SVGs to 4K PNG, or browse the full Convert
              archive.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/convert"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Convert Tools Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/convert/png-to-jpg"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>PNG to JPG Converter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/convert/heic-to-jpg"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>HEIC to JPG Converter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/convert/svg-to-png"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>SVG to PNG Converter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
