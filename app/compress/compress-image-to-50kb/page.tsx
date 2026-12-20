import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Gauge, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/compress/compress-image-to-50kb';

const COMPRESS_50KB_FAQS = [
  {
    question:
      'How does Compress Image to 50KB guarantee my photo stays under 50KB?',
    answer:
      'Our client-side compressor runs a binary search over JPEG/WebP quality values and automatically lowers oversized pixel widths only if needed, stopping at the sharpest output strictly beneath 50KB (51,200 bytes).',
  },
  {
    question:
      'Is 50KB ideal for visa applications, UPSC, SSC, and passport photo portals?',
    answer:
      'Yes. Most Indian and international online application portals cap passport-style portrait uploads between 20KB and 50KB in JPG format. Exporting just under 50KB keeps facial features clear without portal rejections.',
  },
  {
    question:
      'Can I also use this tool to hit a custom size like 30KB or 45KB?',
    answer:
      'Yes. Type any custom number directly into the KB target field above the upload area—or switch to our dedicated 20KB, 100KB, and 200KB tools linked below.',
  },
  {
    question:
      'Does compressing my portrait strip hidden GPS location tags too?',
    answer:
      'Yes. Re-encoding through HTML5 Canvas removes camera EXIF headers and GPS coordinates automatically while bringing your JPG or WebP under 50KB.',
  },
];

const structuredData50Kb = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Compress Image to 50KB — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to compress image to 50KB and compress image to exact KB targets for visa portals, job applications, and portrait uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: COMPRESS_50KB_FAQS.map((item) => ({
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
  title: 'Compress Image to 50KB Online Free — Exact KB Compressor',
  description:
    'Compress JPG, PNG & WebP photos strictly under 50KB in 1 click inside your browser. Zero server uploads—built for visa, passport & exam photo forms.',
  keywords: [
    'compress image to 50kb',
    'compress image to exact kb',
    '50kb jpg compressor online free',
    'reduce photo size to 50kb',
    'compress photo under 50kb',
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
    title: 'Compress Image to 50KB Online Free — Exact KB Compressor',
    description:
      'Compress JPG, PNG & WebP photos strictly under 50KB in 1 click inside your browser. Zero server uploads—built for visa, passport & exam photo forms.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to 50KB Online Free — Exact KB Compressor',
    description:
      'Exact 50KB binary-search image compression directly in browser memory.',
  },
};

const PORTAL_50KB_MATRIX = [
  {
    scenario: 'Visa & Passport Online Portals',
    format: 'JPG',
    target: '35 KB – 50 KB',
    benefit: 'Clean facial sharpness without exceeding 50KB caps',
  },
  {
    scenario: 'Competitive Exam & Job Applications',
    format: 'JPG',
    target: '20 KB – 50 KB',
    benefit: 'Passes strict server validators on first upload',
  },
  {
    scenario: 'Web Profile Avatars & Directory Cards',
    format: 'WebP',
    target: '≤ 50 KB',
    benefit: 'Extra clarity per kilobyte for modern browsers',
  },
];

export default function CompressTo50KbPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData50Kb),
        }}
      />

      <ToolWorkspace
        title="Compress Image to 50KB"
        description="Compress image to 50KB online free using binary-search precision. Shrink JPG, PNG, or WebP files safely below 50KB right inside your browser."
        category="compress"
        mode="compress-kb"
        preset={{ targetKb: 50, outputFormat: 'image/jpeg' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Exact-Byte Precision When You{' '}
              <span className="text-orange-gradient">
                Compress Image to 50KB
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Application portals rarely accept &ldquo;around 55KB.&rdquo; One
              kilobyte over the ceiling triggers an immediate upload error. Our{' '}
              <strong className="font-semibold text-[#111827]">
                compress image to 50KB
              </strong>{' '}
              utility locks onto your 50KB target automatically using an
              adaptive binary search inside HTML5 Canvas—delivering the sharpest
              possible JPG or WebP without guesswork.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              If a high-megapixel DSLR or phone photo cannot fit under 50KB
              purely through quality encoding, the engine gradually steps down
              pixel dimensions so faces, text, and ID edges stay crisp.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Where the 50KB Compression Preset Shines
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Scenario</th>
                      <th className="px-5 py-3.5">Format</th>
                      <th className="px-5 py-3.5">Recommended Size</th>
                      <th className="px-5 py-3.5">Why It Works</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {PORTAL_50KB_MATRIX.map((row) => (
                      <tr key={row.scenario} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.scenario}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.format}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.target}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.benefit}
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
              Built for Fast, Private Form Submissions
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Gauge className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Binary-Search Ceiling Lock
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Never overshoots 50KB—you always get the highest visual
                  quality possible just beneath 51,200 bytes.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Instant JPG or WebP Switch
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Convert heavy PNGs or iPhone screenshots straight into compact
                  50KB JPG or WebP files in one click.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  EXIF &amp; GPS Scrubbed
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Canvas export strips camera metadata automatically and keeps
                  your ID photo 100% private on your device.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — 50KB Compression
            </h2>
            <div className="mt-5 space-y-4">
              {COMPRESS_50KB_FAQS.map((faq) => (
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

          {/* Related Compress Category Tools */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Explore More Tools in the Compress Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Compare all exact-KB compressors in our archive or switch directly
              to 20KB, 100KB, or 200KB targets.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/compress"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compress Tools Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/compress-image-to-20kb"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Compress Image to 20KB</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/compress-image-to-100kb"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Compress Image to 100KB</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/compress-image-to-200kb"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Compress Image to 200KB</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
