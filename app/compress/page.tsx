import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  Gauge,
  ImageDown,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/compress';

const COMPRESS_ARCHIVE_FAQS = [
  {
    question:
      'How does Compress Image to Exact KB hit strict 20KB, 50KB, 100KB, or 200KB limits?',
    answer:
      'Instead of guessing with a vague percentage slider, each exact-KB compressor runs a client-side binary search across JPEG or WebP quality values inside HTML5 Canvas. When quality reduction alone cannot stay sharp under tight ceilings like 20KB or 50KB, it gently scales down oversized dimensions until the exported file lands safely below your exact KB limit.',
  },
  {
    question:
      'Are my ID photos, signatures, or documents uploaded to any server?',
    answer:
      'No. All exact-KB image compression runs 100% locally inside your browser memory using Web APIs and HTML5 Canvas. Your passport photos, signatures, and forms never leave your device.',
  },
  {
    question:
      'Should I choose JPG or WebP when compressing an image to an exact KB target?',
    answer:
      'Pick JPG when government portals, exam applications, or HR forms explicitly require .jpg or .jpeg uploads under 20KB or 50KB. Choose WebP for websites, CMS thumbnails, and e-commerce banners under 100KB or 200KB where smaller payloads improve Core Web Vitals.',
  },
  {
    question:
      'Can I enter a custom KB size besides 20KB, 50KB, 100KB, and 200KB?',
    answer:
      'Yes. Inside any of our four exact-KB compressors linked above, you can click the quick target presets or type any custom limit between 5KB and 5,000KB directly into the target box.',
  },
];

const compressArchiveStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${CANONICAL_URL}#collection`,
      name: 'Compress Image to Exact KB Archive — toolimg.online',
      url: CANONICAL_URL,
      description:
        'Client-side image compression archive for shrinking JPG, PNG, and WebP photos under exact 20KB, 50KB, 100KB, and 200KB limits locally with zero server uploads.',
      hasPart: [
        {
          '@type': 'SoftwareApplication',
          name: 'Compress Image to 20KB',
          url: 'https://toolimg.online/compress-image-to-20kb',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Compress Image to 50KB',
          url: 'https://toolimg.online/compress/compress-image-to-50kb',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Compress Image to 100KB',
          url: 'https://toolimg.online/compress-image-to-100kb',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Compress Image to 200KB',
          url: 'https://toolimg.online/compress-image-to-200kb',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: COMPRESS_ARCHIVE_FAQS.map((item) => ({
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
    'Compress Image to Exact KB Archive — 20KB, 50KB, 100KB & 200KB Free | toolimg.online',
  description:
    'Compress image to exact KB online free with zero server uploads. Dedicated tools to reduce JPG, PNG, and WebP file sizes under 20KB, 50KB, 100KB, or 200KB in browser memory.',
  keywords: [
    'compress image to exact kb',
    'compress image online free',
    'compress image to 20kb',
    'compress image to 50kb',
    'compress image to 100kb',
    'compress image to 200kb',
    'reduce image size in kb',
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
    title: 'Compress Image to Exact KB Archive | toolimg.online',
    description:
      'Choose 20KB, 50KB, 100KB, or 200KB binary-search image compression tools with 100% browser privacy.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to Exact KB Archive — toolimg.online',
    description:
      'Hit strict 20KB, 50KB, 100KB, and 200KB file size limits instantly in your browser.',
  },
};

const COMPRESS_TOOLS = [
  {
    href: '/compress-image-to-20kb',
    title: 'Compress Image to 20KB',
    target: '≤ 20 KB',
    icon: Zap,
    description:
      'Built for strict government exam signatures, Aadhaar/PAN micro-uploads, and tiny form thumbnails requiring an exact 20KB ceiling.',
    bullets: [
      'Clean signature legibility under 20KB JPG/WebP',
      'Adaptive dimension downscaling when needed',
    ],
    cta: 'Open compress image to 20KB tool',
  },
  {
    href: '/compress/compress-image-to-50kb',
    title: 'Compress Image to 50KB',
    target: '≤ 50 KB',
    icon: Gauge,
    description:
      'Most popular preset for visa portals, SSC/UPSC applications, university admissions, and job application portraits capped at 50KB.',
    bullets: [
      'Binary-search KB lock with JPG & WebP output',
      'Preserves sharp facial edges & portrait contrast',
    ],
    cta: 'Open compress image to 50KB tool',
  },
  {
    href: '/compress-image-to-100kb',
    title: 'Compress Image to 100KB',
    target: '≤ 100 KB',
    icon: FileCheck2,
    description:
      'Balanced visual clarity under 100KB for blog featured images, resume attachments, ID document scans, and fast CMS uploads.',
    bullets: [
      'Crisp detail with small email-ready payloads',
      'Zero watermarks & instant before/after KB diff',
    ],
    cta: 'Open compress image to 100KB tool',
  },
  {
    href: '/compress-image-to-200kb',
    title: 'Compress Image to 200KB',
    target: '≤ 200 KB',
    icon: ImageDown,
    description:
      'High-DPI optimization under 200KB for WooCommerce/Shopify product galleries, landing page hero banners, and Core Web Vitals speed.',
    bullets: [
      'High-resolution WebP or JPG under 200KB',
      'Ideal for web performance & product listings',
    ],
    cta: 'Open compress image to 200KB tool',
  },
];

const KB_SPEC_MATRIX = [
  {
    target: '20 KB',
    href: '/compress-image-to-20kb',
    useCase: 'Digital signatures, thumbprints, micro portal avatars',
    format: 'JPG (compatibility)',
    resolution: '200–450 px wide',
  },
  {
    target: '50 KB',
    href: '/compress/compress-image-to-50kb',
    useCase: 'Passport forms, visa photos, UPSC/SSC & job portals',
    format: 'JPG (portal standard)',
    resolution: '400–800 px wide',
  },
  {
    target: '100 KB',
    href: '/compress-image-to-100kb',
    useCase: 'Scanned certificates, email attachments, CMS thumbnails',
    format: 'JPG or WebP',
    resolution: '800–1200 px wide',
  },
  {
    target: '200 KB',
    href: '/compress-image-to-200kb',
    useCase: 'E-commerce product shots, portfolio cards, hero banners',
    format: 'WebP (web speed)',
    resolution: '1200–1920 px wide',
  },
];

export default function CompressArchivePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(compressArchiveStructuredData),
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
                Compress Image to{' '}
                <span className="text-orange-gradient">Exact KB Archive</span>
              </h1>
              <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
                Every tool you need to{' '}
                <strong className="font-semibold text-[#111827]">
                  compress image to exact KB
                </strong>{' '}
                targets online for free—shrink JPG, PNG, and WebP photos under
                20KB, 50KB, 100KB, or 200KB directly inside your browser with
                zero server uploads.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>4 Exact-KB Engines</span>
            </span>
          </div>

          {/* All 4 Exact-KB Compression Tools */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {COMPRESS_TOOLS.map((item) => {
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
              Why Precision Binary-Search Compression Beats Generic{' '}
              <span className="text-orange-gradient">Quality Sliders</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Standard image compressors ask you to drag an arbitrary percentage
              slider, download the file, check its byte count, and repeat until
              an application portal accepts it. Every tool in our{' '}
              <strong className="font-semibold text-[#111827]">
                Compress Image to Exact KB
              </strong>{' '}
              archive eliminates that guesswork by performing an automated
              binary search over JPEG and WebP encoding quality right inside
              browser memory.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Whether you need to{' '}
              <strong className="font-semibold text-[#111827]">
                reduce image size in KB
              </strong>{' '}
              for a strict 20KB digital signature field, a 50KB visa portrait, a
              100KB PDF/CMS thumbnail, or a 200KB storefront hero banner, the
              compressor targets the highest possible clarity that stays safely
              below your chosen kilobyte ceiling.
            </p>
          </section>

          {/* Section 2: KB Spec Matrix Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Which Exact-KB Compressor Preset Should You Pick?
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Compare common portal and web ceilings below and jump straight to
              the matching preset tool:
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Target Ceiling</th>
                      <th className="px-5 py-3.5">Common Use Case</th>
                      <th className="px-5 py-3.5">Best Format</th>
                      <th className="px-5 py-3.5">Typical Width</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {KB_SPEC_MATRIX.map((row) => (
                      <tr key={row.target} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-bold">
                          <Link
                            href={row.href}
                            className="text-[#EA580C] hover:underline"
                          >
                            {row.target} Tool &rarr;
                          </Link>
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#111827]">
                          {row.useCase}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.format}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#6B7280]">
                          {row.resolution}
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
              Built for Sensitive Documents &amp; Instant Speed
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Zero Server Uploads
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Your ID cards, signatures, and personal photos stay inside
                  local HTML5 Canvas memory and never touch an external server.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Adaptive Pixel Scaling
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  When a 12MP phone photo cannot fit under 20KB or 50KB at full
                  width without blocky artifacts, dimensions smoothly scale down
                  for clean output.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Custom KB Support
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Need an unusual target like 35KB, 75KB, or 150KB? Every tool
                  includes a live custom KB numeric input right above the
                  dropzone.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions About Exact-KB Compression
            </h2>
            <div className="mt-5 space-y-4">
              {COMPRESS_ARCHIVE_FAQS.map((faq) => (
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
                Need Format Converters, EXIF Removal, or AI OCR?
              </h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                Return to the main toolimg.online homepage to browse all browser
                image utilities.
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
