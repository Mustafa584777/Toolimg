import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  FileCode2,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/convert/svg-to-png';

const SVG_TO_PNG_FAQS = [
  {
    question:
      'Why convert SVG to a 2048px or 4K (3840px) PNG instead of using the raw vector?',
    answer:
      'While browsers render SVGs cleanly, social networks, slide decks (PowerPoint / Google Slides), email clients, and marketplace listings routinely block .svg uploads for security reasons. Rasterizing to 2048px or 3840px PNG gives you razor-sharp clarity across every platform.',
  },
  {
    question:
      'Does SVG to PNG preserve transparent backgrounds?',
    answer:
      'Yes. Unlike JPG exporters that flatten transparency onto white or black, our SVG to PNG converter exports true 32-bit RGBA PNG files with crisp, smooth anti-aliased transparent edges.',
  },
  {
    question:
      'Which export width should I choose: 1024px, 2048px, or 3840px (4K)?',
    answer:
      'Choose 1024px for standard blog thumbnails and UI icons, 2048px for Retina landing page graphics and presentations, and 3840px (4K) for hero banners, print materials, or high-DPI studio displays.',
  },
  {
    question:
      'Are proprietary company SVG logos uploaded to any external server?',
    answer:
      'No. Your SVG XML paths are parsed and rasterized directly inside your browser HTML5 Canvas—unreleased brand assets never leave your machine.',
  },
];

const structuredDataSvgToPng = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'SVG to PNG High-Res Converter — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to convert SVG vector graphics to crisp 1024px, 2048px, or 4K (3840px) transparent PNG or WebP images privately.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: SVG_TO_PNG_FAQS.map((item) => ({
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
  title: 'SVG to PNG Converter Online Free — Export 4K Transparent Vector Graphics',
  description:
    'Convert SVG to PNG online free up to crisp 4K (3840px) resolution with full alpha transparency preserved. Ideal for logos, app icons, and slide decks—zero uploads.',
  keywords: [
    'svg to png converter',
    'convert svg to high res png',
    'svg to 4k png transparent',
    'vector svg to raster png online free',
    'svg converter browser tool',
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
    title: 'SVG to PNG High-Res Converter Online Free | toolimg.online',
    description:
      'Rasterize crisp vector SVG logos into 1024px, 2048px, or 4K transparent PNG images privately.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SVG to PNG Converter Online Free — Up to 4K',
    description:
      'Client-side vector SVG to crisp transparent PNG exporter supporting up to 3840px width.',
  },
};

const SVG_WIDTH_GUIDE = [
  {
    widthPreset: '1024px',
    bestFor: 'Blog embeds, documentation icons, email signatures',
    transparency: 'Full Alpha PNG',
    fileSize: 'Compact (~40–150 KB)',
  },
  {
    widthPreset: '2048px (2K)',
    bestFor: 'Retina UI assets, pitch decks, social preview banners',
    transparency: 'Full Alpha PNG',
    fileSize: 'Medium (~100–350 KB)',
  },
  {
    widthPreset: '3840px (4K)',
    bestFor: '4K hero banners, merchandise mockups, high-DPI print',
    transparency: 'Full Alpha PNG',
    fileSize: 'High-Res (~250–800 KB)',
  },
];

export default function SvgToPngPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataSvgToPng),
        }}
      />

      <ToolWorkspace
        title="SVG to PNG High-Res Converter"
        description="Rasterize crisp vector logos, brand marks, and illustrations into 1024px, 2048px, or 4K (3840px) transparent PNGs right inside your browser."
        category="convert"
        mode="svg-to-png"
        preset={{ width: 3840, outputFormat: 'image/png' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Razor-Sharp Vector Exports with Our{' '}
              <span className="text-orange-gradient">SVG to PNG Converter</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Even in modern design systems, there are dozens of destinations—email
              campaigns, PowerPoint presentations, LinkedIn posts, and merchant
              storefronts—that reject raw{' '}
              <code className="font-mono text-xs text-[#111827]">.svg</code>{' '}
              markup. If you screenshot an SVG or export at low resolution,
              diagonal curves and typography immediately look jagged. Our{' '}
              <strong className="font-semibold text-[#111827]">
                SVG to PNG converter
              </strong>{' '}
              computes smooth vector anti-aliasing at exact pixel widths up to
              4K (3840px) directly in browser memory.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Once exported, if you later need a flat white-background JPG for
              forms that disallow transparency, open your rasterized asset in
              our{' '}
              <Link
                href="/convert/png-to-jpg"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                PNG to JPG converter
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Choosing Between 1024px, 2048px, and 4K (3840px) Exports
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Export Width</th>
                      <th className="px-5 py-3.5">Ideal Destination</th>
                      <th className="px-5 py-3.5">Alpha Channel</th>
                      <th className="px-5 py-3.5">Typical Payload</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {SVG_WIDTH_GUIDE.map((row) => (
                      <tr key={row.widthPreset} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.widthPreset}
                        </td>
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.bestFor}
                        </td>
                        <td className="px-5 py-3.5 text-[#059669]">
                          {row.transparency}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#6B7280]">
                          {row.fileSize}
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
              Built for Brand Teams &amp; Frontend Engineers
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Mathematically Crisp Scaling
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Renders vector curves directly at 1024px, 2048px, or 3840px
                  width—zero blurry bitmap upscaling.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <FileCode2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Preserves Full Transparency
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Keeps drop shadows and see-through cutouts completely clean
                  ready for light or dark slide decks.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Private Client Assets
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Proprietary client SVG files and pre-launch icons never get
                  transmitted over remote APIs.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — SVG to PNG Conversion
            </h2>
            <div className="mt-5 space-y-4">
              {SVG_TO_PNG_FAQS.map((faq) => (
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
              Convert transparent PNGs into JPGs, unlock iPhone HEIC camera
              photos, or jump back to the full Convert category archive.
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
                href="/heic-to-png"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>HEIC to PNG Converter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
