import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Crop, Lock, Zap } from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/compress-image-to-20kb';

const COMPRESS_20KB_FAQS = [
  {
    question:
      'How do I compress image to 20KB without making my signature unreadable?',
    answer:
      'Our compress image to 20KB tool preserves stroke contrast by optimizing JPEG/WebP compression first and only downscaling oversized megapixel dimensions gradually so dark ink on white paper remains crisp and legible under 20KB.',
  },
  {
    question:
      'Which forms require a JPG compressed under 20KB?',
    answer:
      'Government exam portals (SSC, UPSC, IBPS, RRB), passport/PAN signature fields, and university registration forms commonly require scanned signatures or thumb impressions between 10KB and 20KB in JPG format.',
  },
  {
    question:
      'Can I compress a PNG signature or mobile photo directly to 20KB?',
    answer:
      'Yes. Upload any PNG, JPG, WebP, or mobile camera photo—our binary-search engine flattens transparent backgrounds cleanly onto white and exports a compliant JPG or WebP safely under 20KB.',
  },
  {
    question:
      'Does my signature or ID image get uploaded to a remote server?',
    answer:
      'Never. Compression runs 100% inside local browser memory via HTML5 Canvas so private signatures and personal IDs never leave your device.',
  },
];

const structuredData20Kb = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Compress Image to 20KB — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser-based tool to compress image to 20KB with binary-search precision for signatures, exam forms, and strict portal uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: COMPRESS_20KB_FAQS.map((item) => ({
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
  title: 'Compress Image to 20KB Online Free — Exact Signature & Photo JPG',
  description:
    'Compress image to 20KB online free with zero uploads. Shrink JPG, PNG, or WebP signatures and portal photos strictly under 20KB in seconds inside your browser.',
  keywords: [
    'compress image to 20kb',
    'reduce image size to 20kb',
    'compress signature to 20kb',
    '20kb jpg converter online free',
    'resize photo under 20kb',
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
    title: 'Compress Image to 20KB Online Free | toolimg.online',
    description:
      'Shrink signatures, exam photos, and portal JPGs strictly below 20KB locally in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to 20KB Online Free',
    description:
      'Exact-KB binary-search compression under 20KB with zero server uploads.',
  },
};

const PORTAL_20KB_SPECS = [
  {
    portal: 'Exam Signature Scan (SSC / IBPS / UPSC)',
    recommendedFormat: 'JPG',
    typicalWidth: '140 × 60 px to 300 × 120 px',
    ceiling: '10 KB – 20 KB',
  },
  {
    portal: 'Left Thumb Impression / Declaration',
    recommendedFormat: 'JPG',
    typicalWidth: '240 × 240 px',
    ceiling: '≤ 20 KB',
  },
  {
    portal: 'Legacy Portal Avatar / Micro Thumbnail',
    recommendedFormat: 'JPG or WebP',
    typicalWidth: '200 × 200 px',
    ceiling: '≤ 20 KB',
  },
];

export default function CompressTo20KbPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData20Kb),
        }}
      />

      <ToolWorkspace
        title="Compress Image to 20KB"
        description="Compress image to 20KB strictly inside your browser. Built for scanned signatures, exam application portals, and tiny JPG uploads with crisp contrast."
        category="compress"
        mode="compress-kb"
        preset={{ targetKb: 20, outputFormat: 'image/jpeg' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              How to{' '}
              <span className="text-orange-gradient">
                Compress Image to 20KB
              </span>{' '}
              Without Blurring Fine Ink Strokes
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Hitting a strict 20KB file cap is notoriously tricky when starting
              from a 3MB smartphone photo. Standard compressors either fail to go
              low enough or turn black pen strokes into blurry gray blocks. Our{' '}
              <strong className="font-semibold text-[#111827]">
                compress image to 20KB
              </strong>{' '}
              tool pairs binary-search quality tuning with automatic dimension
              scaling so signatures, stamps, and portrait thumbnails stay sharp
              while landing safely under 20KB.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Because the entire conversion runs inside local Canvas memory,
              sensitive signatures and official form documents never travel over
              an external upload queue.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Common Portals Requiring ≤ 20KB Images
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Upload Requirement</th>
                      <th className="px-5 py-3.5">Format</th>
                      <th className="px-5 py-3.5">Typical Dimensions</th>
                      <th className="px-5 py-3.5">File Ceiling</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {PORTAL_20KB_SPECS.map((row) => (
                      <tr key={row.portal} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.portal}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.recommendedFormat}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#6B7280]">
                          {row.typicalWidth}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.ceiling}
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
              Best Practices Before Reducing to 20KB
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Crop className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Crop White Margins First
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Trim excess empty paper around your signature so all 20KB of
                  data preserve ink strokes instead of background paper grain.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Use JPG for Exam Forms
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Keep JPG selected when uploading to government or banking
                  portals that validate .jpg/.jpeg extensions strictly.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  100% On-Device Privacy
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Zero signature scans or personal documents are ever stored or
                  transmitted over remote APIs.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — 20KB Compression
            </h2>
            <div className="mt-5 space-y-4">
              {COMPRESS_20KB_FAQS.map((faq) => (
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
              Need a larger kilobyte ceiling for portraits, forms, or web
              banners? Switch to our other exact-KB presets or browse the full
              compress archive.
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
                href="/compress/compress-image-to-50kb"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Compress Image to 50KB</span>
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
