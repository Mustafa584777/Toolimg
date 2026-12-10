import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileCheck2, Globe, Mail } from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/compress-image-to-100kb';

const COMPRESS_100KB_FAQS = [
  {
    question:
      'When is Compress Image to 100KB the best choice over 50KB or 200KB?',
    answer:
      '100KB is the sweet spot for scanned certificates, resume/CV portraits, CMS blog featured images, and sharp email attachments where 50KB feels slightly tight for wide documents yet smaller than 100KB loads nearly instantly.',
  },
  {
    question:
      'Will a 1200px wide blog thumbnail still look sharp under 100KB?',
    answer:
      'Yes—especially when choosing WebP output, which often keeps crisp 1200px typography and product edges cleanly beneath 100KB with zero visible compression artifacts.',
  },
  {
    question:
      'Can I reduce multiple formats like PNG, HEIC, or large JPG down to 100KB?',
    answer:
      'Yes. Drop or paste JPG, PNG, WebP, or browser-supported HEIC images directly into the workspace above to export a clean JPG or WebP under 100KB.',
  },
  {
    question:
      'Are there any daily file limits or watermarks on downloads?',
    answer:
      'No. All processing happens locally inside your browser without limits, accounts, or watermarks.',
  },
];

const structuredData100Kb = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Compress Image to 100KB — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free online tool to compress image to 100KB for document scans, email attachments, CMS thumbnails, and web speed optimization.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: COMPRESS_100KB_FAQS.map((item) => ({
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
  title: 'Compress Image to 100KB Online Free — Sharp JPG & WebP Under 100KB',
  description:
    'Compress image to 100KB online free in your browser. Balance high visual clarity with a strict 100KB file limit for resumes, CMS thumbnails, document scans, and email.',
  keywords: [
    'compress image to 100kb',
    'reduce image size under 100kb',
    '100kb photo compressor free',
    'compress jpg to 100kb',
    'webp under 100kb',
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
    title: 'Compress Image to 100KB Online Free | toolimg.online',
    description:
      'Shrink document scans, CMS featured graphics, and photos cleanly under 100KB with zero uploads.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to 100KB Online Free',
    description:
      'Sharp 100KB JPG and WebP compression directly in browser memory.',
  },
};

const WORKFLOW_100KB_TABLE = [
  {
    workflow: 'WordPress / Shopify Thumbnails',
    format: 'WebP',
    expectedQuality: 'High clarity at 800–1200 px width under 100KB',
  },
  {
    workflow: 'Certificate & Marksheet Scans (Portals)',
    format: 'JPG',
    expectedQuality: 'Readable printed stamps & text safely below 100KB',
  },
  {
    workflow: 'Resume & Email Attachments',
    format: 'JPG',
    expectedQuality: 'Lightweight multi-photo emails without bounce limits',
  },
];

export default function CompressTo100KbPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData100Kb),
        }}
      />

      <ToolWorkspace
        title="Compress Image to 100KB"
        description="Compress image to 100KB online free while keeping crisp text and details. Built for CMS thumbnails, document scans, and fast web images."
        category="compress"
        mode="compress-kb"
        preset={{ targetKb: 100, outputFormat: 'image/jpeg' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              High Visual Clarity Under 100KB:{' '}
              <span className="text-orange-gradient">
                Compress Image to 100KB
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Many educational portals, scholarship applications, and content
              management systems enforce a strict 100KB per-file cap. Instead of
              manually resizing and re-saving repeatedly in heavy desktop
              software, our{' '}
              <strong className="font-semibold text-[#111827]">
                compress image to 100KB
              </strong>{' '}
              compressor dials in the exact encoding parameters needed to stay
              under 100KB with maximum visual fidelity.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Switch between universal JPG for document forms or modern WebP for
              websites—everything computes locally in browser memory with zero
              remote server queues.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Best Formats for 100KB Image Targets
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Workflow</th>
                      <th className="px-5 py-3.5">Recommended Format</th>
                      <th className="px-5 py-3.5">Expected Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {WORKFLOW_100KB_TABLE.map((row) => (
                      <tr key={row.workflow} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.workflow}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.format}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.expectedQuality}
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
              Why Creators &amp; Applicants Choose 100KB Presets
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Sharp Document Text
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  A 100KB budget preserves readable serial numbers, seals, and
                  academic document margins cleanly.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Faster Web Page Loads
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Keeping article and card images under 100KB dramatically
                  improves Largest Contentful Paint (LCP).
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Email-Friendly Attachments
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Shrink multi-megabyte DSLR photos before sending client proofs
                  or application bundles over email.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — 100KB Compression
            </h2>
            <div className="mt-5 space-y-4">
              {COMPRESS_100KB_FAQS.map((faq) => (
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
              Return to the Compress archive hub or switch to 20KB, 50KB, or
              200KB exact-size presets.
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
                href="/compress/compress-image-to-50kb"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Compress Image to 50KB</span>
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
