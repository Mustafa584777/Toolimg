import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  FileDown,
  Lock,
  Palette,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/convert/png-to-jpg';

const PNG_TO_JPG_FAQS = [
  {
    question:
      'Why does converting PNG to JPG drastically reduce file size?',
    answer:
      'PNG uses lossless compression designed for screenshots and transparent graphics, which produces large payloads for rich photography. Converting PNG to JPG applies efficient DCT chroma compression that often cuts file weight by 65% to 85% while looking identical on screen.',
  },
  {
    question:
      'What happens to transparent backgrounds when converting PNG to JPG?',
    answer:
      'The JPEG specification has no alpha channel, so bare converters turn transparent regions solid black. Our PNG to JPG converter paints transparent pixels cleanly onto your chosen White (#FFFFFF), Black (#000000), or Light Gray (#F3F4F6) backdrop first.',
  },
  {
    question:
      'Which JPEG quality percentage should I pick after converting from PNG?',
    answer:
      'Select 92% for balanced crispness on product photos and blog headers, 85% when trimming file sizes for CMS performance, or 100% when preserving sharp UI screenshot edges for uploads that reject .png files.',
  },
  {
    question:
      'Are my transparent logos or UI screenshots uploaded to any server?',
    answer:
      'No. Conversion runs 100% inside local browser Canvas memory. Your source PNG files never travel across any external upload queue.',
  },
];

const structuredDataPngToJpg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'PNG to JPG Converter — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to convert PNG to JPG online with custom White, Black, or Gray backdrop fill, quality presets, and zero server uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: PNG_TO_JPG_FAQS.map((item) => ({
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
  title: 'PNG to JPG Converter Online Free — Custom Fill & Fast Compression',
  description:
    'Convert PNG to JPG online free right inside your browser. Flatten transparent PNG logos onto White, Black, or Gray backdrops, adjust JPEG quality, and shrink file sizes privately.',
  keywords: [
    'png to jpg converter',
    'convert png to jpg online free',
    'transparent png to jpg white background',
    'png to jpeg converter',
    'change png to jpg smaller size',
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
    title: 'PNG to JPG Converter Online Free | toolimg.online',
    description:
      'Convert transparent PNG graphics and screenshots to compact JPG files with custom background fills.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PNG to JPG Converter Online Free',
    description:
      'Browser-based PNG to JPG converter with selectable backdrop fill and quality controls.',
  },
};

const PNG_JPG_SCENARIOS = [
  {
    scenario: 'Transparent Brand Logos & Stamped Signatures',
    backdrop: 'White (#FFFFFF)',
    quality: '92% – 100%',
    outcome: 'Clean printable JPG on white paper instead of black alpha boxes',
  },
  {
    scenario: 'Large Desktop or Phone Screenshots',
    backdrop: 'Auto / White',
    quality: '85% – 92%',
    outcome: 'Up to 75% smaller file weight for email and web forms',
  },
  {
    scenario: 'Dark Mode UI Mockups & Night Photography',
    backdrop: 'Black (#000000)',
    quality: '92%',
    outcome: 'Seamless dark edges with lightweight web delivery',
  },
];

export default function PngToJpgPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataPngToJpg),
        }}
      />

      <ToolWorkspace
        title="PNG to JPG Converter"
        description="Convert transparent PNG graphics and screenshots into lightweight JPG files with custom White, Black, or Gray backdrop fills—100% locally in your browser."
        category="convert"
        mode="convert-format"
        preset={{ outputFormat: 'image/jpeg' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Clean Alpha Flattening When You{' '}
              <span className="text-orange-gradient">Convert PNG to JPG</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Many portals, CMS uploaders, and printing systems reject oversized
              PNG attachments or refuse alpha channels altogether. Our{' '}
              <strong className="font-semibold text-[#111827]">
                PNG to JPG converter
              </strong>{' '}
              solves both problems in one pass: you select a clean solid
              backdrop color before JPEG encoding so transparent cutouts never
              turn into broken black rectangles.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Because HTML5 Canvas handles decoding and re-encoding locally on
              your CPU, high-resolution product images, app mockups, and signed
              PNG documents convert in milliseconds without leaving your device.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Recommended Backdrop &amp; Quality Settings for PNG to JPG
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Source PNG Type</th>
                      <th className="px-5 py-3.5">Backdrop Fill</th>
                      <th className="px-5 py-3.5">Target Quality</th>
                      <th className="px-5 py-3.5">Resulting Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {PNG_JPG_SCENARIOS.map((row) => (
                      <tr key={row.scenario} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.scenario}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.backdrop}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.quality}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.outcome}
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
              Key Advantages Over Basic Online Converters
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Palette className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Selectable Backdrop Color
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Fill alpha transparency cleanly with White, Black, or Light
                  Gray before saving your JPG file.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Instant Byte Reduction
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Inspect exact exported kilobytes and dimensions immediately
                  alongside 85%, 92%, and 100% quality switches.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Zero Server Uploads
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Client-side Canvas processing ensures private screenshots and
                  documents never touch remote storage.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — PNG to JPG Conversion
            </h2>
            <div className="mt-5 space-y-4">
              {PNG_TO_JPG_FAQS.map((faq) => (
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
              Working with Apple camera shots or scalable vector logos? Switch
              to another converter below or browse the full Convert archive.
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
                href="/convert/heic-to-jpg"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>HEIC to JPG Converter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/heic-to-png"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>HEIC to PNG Converter</span>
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
