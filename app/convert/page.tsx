import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCode2,
  FileImage,
  Layers,
  Lock,
  Palette,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/convert';

const CONVERT_ARCHIVE_FAQS = [
  {
    question:
      'Are my iPhone HEIC photos, SVG logos, or PNG graphics uploaded to a server?',
    answer:
      'No. Every format converter in our Convert archive processes files 100% locally inside your browser using HTML5 Canvas and Web APIs. Personal photos, client brand logos, and screenshots stay strictly on your device.',
  },
  {
    question:
      'What is the difference between HEIC to JPG and HEIC to PNG conversion?',
    answer:
      'HEIC to JPG produces smaller, universally accepted camera photos ideal for websites, job portals, and Android/Windows sharing. HEIC to PNG performs lossless pixel decoding without JPEG compression artifacts, making it best for screenshots, text, and archival editing.',
  },
  {
    question:
      'What happens to transparent areas when I convert a PNG to JPG?',
    answer:
      'Because JPG does not support an alpha transparency channel, transparent backgrounds would otherwise turn black. Our PNG to JPG converter lets you choose a clean White, Black, or Light Gray backdrop fill before exporting.',
  },
  {
    question:
      'Can I export SVG vector graphics at crisp 4K resolution?',
    answer:
      'Yes. Our SVG to PNG converter lets you pick 1024px, 2048px, or 4K (3840px) export width while keeping transparent backgrounds completely intact for logos, UI assets, and presentations.',
  },
];

const convertArchiveStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${CANONICAL_URL}#collection`,
      name: 'Image Format Converters Archive — toolimg.online',
      url: CANONICAL_URL,
      description:
        'Client-side image format conversion archive to convert PNG to JPG, Apple HEIC photos to JPG or lossless PNG, and SVG vectors up to 4K PNG locally.',
      hasPart: [
        {
          '@type': 'SoftwareApplication',
          name: 'PNG to JPG Converter',
          url: 'https://toolimg.online/convert/png-to-jpg',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'HEIC to JPG Converter',
          url: 'https://toolimg.online/convert/heic-to-jpg',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'HEIC to PNG Converter',
          url: 'https://toolimg.online/heic-to-png',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'SVG to PNG High-Res Converter',
          url: 'https://toolimg.online/convert/svg-to-png',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: CONVERT_ARCHIVE_FAQS.map((item) => ({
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
    'Image Format Converters Archive — PNG to JPG, HEIC & 4K SVG | toolimg.online',
  description:
    'Convert image formats online free with zero server uploads. Dedicated browser tools for PNG to JPG, Apple HEIC to JPG, lossless HEIC to PNG, and 4K SVG to PNG.',
  keywords: [
    'image format converter online free',
    'png to jpg converter',
    'heic to jpg converter',
    'heic to png converter',
    'svg to png converter',
    'convert heic photos online',
    'free online image converter',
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
    title: 'Image Format Converters Archive | toolimg.online',
    description:
      'Convert PNG to JPG, decode iPhone HEIC to JPG or lossless PNG, and rasterize SVG vectors up to 4K locally in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image Format Converters Archive — toolimg.online',
    description:
      'Fast, private client-side conversion between PNG, JPG, HEIC, SVG, and WebP.',
  },
};

const CONVERT_TOOLS = [
  {
    href: '/convert/png-to-jpg',
    title: 'PNG to JPG Converter',
    target: 'PNG → JPG',
    icon: RefreshCw,
    description:
      'Turn heavy transparent PNG graphics and screenshots into lightweight JPG files with customizable White, Black, or Light Gray backdrops.',
    bullets: [
      'Selectable transparency backdrop fill (#FFF / #000 / Gray)',
      'Adjustable 85%, 92%, and 100% JPEG quality',
    ],
    cta: 'Open PNG to JPG converter',
  },
  {
    href: '/convert/heic-to-jpg',
    title: 'HEIC to JPG Converter',
    target: 'HEIC → JPG',
    icon: FileImage,
    description:
      'Decode Apple iPhone and iPad HEIC camera photos into universal JPG or WebP files privately without uploading family pictures anywhere.',
    bullets: [
      'Universal compatibility for Windows, Android & portals',
      'Instant EXIF & GPS stripping during Canvas export',
    ],
    cta: 'Open HEIC to JPG converter',
  },
  {
    href: '/heic-to-png',
    title: 'HEIC to PNG Converter',
    target: 'HEIC → PNG',
    icon: Layers,
    description:
      'Convert iPhone HEIC photos and UI captures directly into lossless PNG files to avoid JPEG compression halos around sharp text.',
    bullets: [
      'Lossless 24-bit RGBA pixel preservation',
      'Zero color banding on Apple HDR screenshots',
    ],
    cta: 'Open HEIC to PNG converter',
  },
  {
    href: '/convert/svg-to-png',
    title: 'SVG to PNG High-Res Converter',
    target: 'SVG → 4K PNG',
    icon: FileCode2,
    description:
      'Rasterize scalable SVG logos, app icons, and vector illustrations cleanly into 1024px, 2048px, or ultra-sharp 4K (3840px) transparent PNGs.',
    bullets: [
      'Preserves full alpha transparency with crisp anti-aliasing',
      'Selectable 1K, 2K, and 4K (3840px) export widths',
    ],
    cta: 'Open SVG to PNG converter',
  },
];

const FORMAT_SPEC_MATRIX = [
  {
    conversion: 'PNG → JPG',
    href: '/convert/png-to-jpg',
    bestFor: 'Shrinking screenshots, hero banners, and transparent graphics for portals',
    alphaSupport: 'Replaced by backdrop',
    compression: 'Lossy (85%–100%)',
  },
  {
    conversion: 'HEIC → JPG',
    href: '/convert/heic-to-jpg',
    bestFor: 'Opening iPhone photos on Windows PCs, CMS, and job/visa portals',
    alphaSupport: 'Opaque photo',
    compression: 'Lossy (compact)',
  },
  {
    conversion: 'HEIC → PNG',
    href: '/heic-to-png',
    bestFor: 'Lossless editing, print archival, and text-heavy iPhone screenshots',
    alphaSupport: 'Full 8-bit Alpha',
    compression: 'Lossless',
  },
  {
    conversion: 'SVG → 4K PNG',
    href: '/convert/svg-to-png',
    bestFor: 'Exporting scalable brand logos, pitch deck assets, and app icons',
    alphaSupport: 'Full Alpha Transparent',
    compression: 'Lossless up to 3840px',
  },
];

export default function ConvertArchivePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(convertArchiveStructuredData),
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
                Image Format{' '}
                <span className="text-orange-gradient">Converters Archive</span>
              </h1>
              <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
                Fast, private utilities to{' '}
                <strong className="font-semibold text-[#111827]">
                  convert image formats online free
                </strong>{' '}
                inside your browser—switch transparent PNG to JPG, decode iPhone
                HEIC to JPG or lossless PNG, and export crisp 4K SVG vectors
                with zero server uploads.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>4 Format Converters</span>
            </span>
          </div>

          {/* All 4 Format Conversion Tools */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CONVERT_TOOLS.map((item) => {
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
              Client-Side Conversion Without Compromising{' '}
              <span className="text-orange-gradient">Privacy or Sharpness</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Different platforms demand incompatible image formats: iPhones save
              camera shots as HEIC, design suites export logos in SVG, and web
              application portals still strictly ask for JPG or PNG. Using our{' '}
              <strong className="font-semibold text-[#111827]">
                image format converter archive
              </strong>
              , every conversion runs locally in browser memory instead of
              queuing private files on remote cloud servers.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Pick the exact converter workflow you need above: flatten
              transparent PNGs onto a crisp backdrop color with{' '}
              <Link
                href="/convert/png-to-jpg"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                PNG to JPG
              </Link>
              , unlock iPhone shots with{' '}
              <Link
                href="/convert/heic-to-jpg"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                HEIC to JPG
              </Link>{' '}
              or{' '}
              <Link
                href="/heic-to-png"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                HEIC to PNG
              </Link>
              , or rasterize vector artwork up to 4K with{' '}
              <Link
                href="/convert/svg-to-png"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                SVG to PNG
              </Link>
              .
            </p>
          </section>

          {/* Section 2: Format Spec Matrix Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Choose the Right Format Converter for Your Workflow
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Compare transparency handling, compression behavior, and ideal use
              cases across all four conversion paths:
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Converter Tool</th>
                      <th className="px-5 py-3.5">Best Use Case</th>
                      <th className="px-5 py-3.5">Transparency</th>
                      <th className="px-5 py-3.5">Output Behavior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {FORMAT_SPEC_MATRIX.map((row) => (
                      <tr key={row.conversion} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-bold">
                          <Link
                            href={row.href}
                            className="text-[#EA580C] hover:underline"
                          >
                            {row.conversion} &rarr;
                          </Link>
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#111827]">
                          {row.bestFor}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.alphaSupport}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#6B7280]">
                          {row.compression}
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
              Engineered for Color Accuracy &amp; Complete Privacy
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Zero Server Transfers
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  HEIC camera roll shots, client SVG logos, and transparent PNG
                  assets decode purely inside your browser tab memory.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Palette className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Controlled Alpha Fill
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Prevent ugly black boxes behind transparent icons by picking
                  White, Black, or Light Gray fill when saving to JPG.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  4K Vector Rasterization
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Scale lightweight SVG code cleanly up to 3840px wide PNGs or
                  modern WebP without jagged pixel stair-stepping.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions About Format Conversion
            </h2>
            <div className="mt-5 space-y-4">
              {CONVERT_ARCHIVE_FAQS.map((faq) => (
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
                Need Exact-KB Compression, EXIF Removal, or AI OCR?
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
