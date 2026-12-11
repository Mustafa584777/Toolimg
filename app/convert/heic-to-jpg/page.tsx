import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/convert/heic-to-jpg';

const HEIC_TO_JPG_FAQS = [
  {
    question:
      'Why do Windows PCs and web upload forms reject .HEIC files from my iPhone?',
    answer:
      'Apple uses High Efficiency Image Container (HEIC / HEVC) by default on iOS cameras to save storage space, while many desktop apps, Windows viewers, and official application portals only accept .jpg or .webp files. Converting HEIC to JPG unlocks immediate universal compatibility.',
  },
  {
    question:
      'Does converting HEIC to JPG keep my personal camera roll private?',
    answer:
      'Yes. Our HEIC to JPG converter decodes and exports your images directly inside local browser memory rather than uploading family photos or ID snapshots to remote cloud buckets.',
  },
  {
    question:
      'Can I export iPhone HEIC photos as WebP or PNG instead of JPG?',
    answer:
      'Yes. Use the Output Format buttons right above the upload dropzone to switch between JPG, PNG, and WebP—or use our dedicated lossless HEIC to PNG tool linked below.',
  },
  {
    question:
      'Are hidden GPS location coordinates stripped during HEIC to JPG export?',
    answer:
      'Yes. Rendering onto HTML5 Canvas strips embedded Apple GPS latitude/longitude coordinates, device serial strings, and EXIF headers automatically from the downloaded JPG.',
  },
];

const structuredDataHeicToJpg = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'HEIC to JPG Converter — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser-based HEIC to JPG converter for Apple iPhone and iPad photos. Convert HEIC to universal JPG or WebP privately with zero server uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: HEIC_TO_JPG_FAQS.map((item) => ({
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
  title: 'HEIC to JPG Converter Online Free — Convert iPhone Photos Privately',
  description:
    'Convert Apple iPhone HEIC photos into universal JPG, WebP, or PNG files online free. Zero server uploads—decodes and exports locally inside your browser.',
  keywords: [
    'heic to jpg converter',
    'convert heic to jpg online free',
    'iphone heic photo converter',
    'heif to jpeg browser tool',
    'open heic file as jpg',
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
    title: 'HEIC to JPG Converter Online Free | toolimg.online',
    description:
      'Turn iPhone HEIC camera shots into universal JPG or WebP images locally without uploading personal photos.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HEIC to JPG Converter Online Free',
    description:
      'Private client-side Apple HEIC to JPG converter for Windows, Android, and web uploads.',
  },
};

const HEIC_COMPATIBILITY_TABLE = [
  {
    platform: 'Windows Explorer & Legacy Office Apps',
    heicNative: 'Requires Paid Codec',
    afterConvert: '100% Native Support (.JPG)',
    recommendedQuality: '92%',
  },
  {
    platform: 'Government, Visa & HR Job Portals',
    heicNative: 'Rejected on Upload',
    afterConvert: 'Accepted Worldwide (.JPG)',
    recommendedQuality: '85% – 92%',
  },
  {
    platform: 'Modern Web CMS & Blogs',
    heicNative: 'Not Supported in Chrome',
    afterConvert: 'Fast Delivery (.JPG / .WebP)',
    recommendedQuality: '85%',
  },
];

export default function HeicToJpgPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataHeicToJpg),
        }}
      />

      <ToolWorkspace
        title="HEIC to JPG Converter"
        description="Turn Apple HEIC photos from your iPhone or iPad into universal JPG, WebP, or PNG files privately inside your browser with automatic EXIF & GPS stripping."
        category="convert"
        mode="convert-format"
        preset={{ outputFormat: 'image/jpeg' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Unlock iPhone Camera Photos with Our{' '}
              <span className="text-orange-gradient">HEIC to JPG Converter</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Transferring photos off an iPhone to a Windows laptop, Android
              device, or online form often stops dead when files arrive with a{' '}
              <code className="font-mono text-xs text-[#111827]">.heic</code>{' '}
              or <code className="font-mono text-xs text-[#111827]">.heif</code>{' '}
              extension. Instead of emailing private camera roll pictures to a
              third-party server, our{' '}
              <strong className="font-semibold text-[#111827]">
                HEIC to JPG converter
              </strong>{' '}
              processes images right inside your browser tab.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Pick 92% quality for crisp everyday photography or drop to 85% when
              trimming megabytes for email attachments. Need lossless RGB pixel
              preservation instead? Switch directly to our{' '}
              <Link
                href="/heic-to-png"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                HEIC to PNG converter
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Why Converting HEIC to JPG Solves Compatibility Errors
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Destination</th>
                      <th className="px-5 py-3.5">Raw .HEIC Behavior</th>
                      <th className="px-5 py-3.5">After HEIC → JPG</th>
                      <th className="px-5 py-3.5">Ideal Quality</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {HEIC_COMPATIBILITY_TABLE.map((row) => (
                      <tr key={row.platform} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.platform}
                        </td>
                        <td className="px-5 py-3.5 text-[#6B7280]">
                          {row.heicNative}
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#059669]">
                          {row.afterConvert}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.recommendedQuality}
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
              Built for Personal iPhone Libraries &amp; Sensitive IDs
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  iOS &amp; macOS Native Speed
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Decodes Apple HEIC/HEIF streams cleanly without installing
                  external desktop packs or signing into accounts.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Auto GPS Scrubbing
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Fresh Canvas rendering removes home location coordinates and
                  iPhone device metadata before saving your JPG.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  JPG, PNG &amp; WebP Options
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Flip between universal JPG, lossless PNG, or next-gen WebP
                  using the format bar above the workspace.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — HEIC to JPG
            </h2>
            <div className="mt-5 space-y-4">
              {HEIC_TO_JPG_FAQS.map((faq) => (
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
              Need lossless PNG exports from your iPhone photos or vector-to-4K
              conversion? Jump to any sibling tool or return to the Convert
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
