import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ImageDown, ShoppingBag, Sparkles } from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/compress-image-to-200kb';

const COMPRESS_200KB_FAQS = [
  {
    question:
      'Why compress product photos and hero banners specifically to 200KB?',
    answer:
      '200KB gives enough headroom for crisp 1400px–1920px hero images and detailed e-commerce product shots while preventing multi-megabyte PNG or JPG bloat that slows mobile checkout and hurts Core Web Vitals.',
  },
  {
    question:
      'Should I pick WebP or JPG when compressing an image under 200KB?',
    answer:
      'Pick WebP for modern websites, blogs, Shopify/WooCommerce stores, and landing pages because WebP packs noticeably finer detail under 200KB. Pick JPG when an upload portal or older CMS only accepts .jpg files.',
  },
  {
    question:
      'Will my high-resolution photo lose aspect ratio during 200KB compression?',
    answer:
      'No. Our compressor always preserves your original aspect ratio strictly, tuning quality first via binary search and scaling proportions evenly only when a file exceeds extreme pixel sizes.',
  },
  {
    question:
      'Is this compress image to 200KB tool free for commercial store images?',
    answer:
      'Yes. Process unlimited product shots, real estate listings, and hero graphics with zero watermarks or accounts directly inside your browser.',
  },
];

const structuredData200Kb = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Compress Image to 200KB — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free online tool to compress image to 200KB locally in browser memory for high-DPI web banners, WooCommerce/Shopify galleries, and document PDFs.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: COMPRESS_200KB_FAQS.map((item) => ({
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
  title: 'Compress Image to 200KB Online Free — Fast WebP & JPG Under 200KB',
  description:
    'Compress image to 200KB online free with zero uploads. Optimize high-resolution product photos, hero banners, and scanned documents cleanly under 200KB in your browser.',
  keywords: [
    'compress image to 200kb',
    'reduce photo to 200kb online',
    '200kb webp compressor',
    'compress image under 200kb',
    'ecommerce image compression 200kb',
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
    title: 'Compress Image to 200KB Online Free | toolimg.online',
    description:
      'Keep hero banners, product cards, and high-DPI documents crisp while staying strictly under 200KB.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Image to 200KB Online Free',
    description:
      'High-DPI JPG and WebP compression under 200KB right inside your browser.',
  },
};

const WEB_200KB_GUIDE = [
  {
    asset: 'Shopify / WooCommerce Product Gallery',
    format: 'WebP',
    impact: 'Retina zoom detail with ultra-fast mobile gallery loading',
  },
  {
    asset: 'Landing Page Hero Banners (1600–1920 px)',
    format: 'WebP',
    impact: 'Passes Core Web Vitals LCP checks without visible banding',
  },
  {
    asset: 'Full-Page Scanned Contracts & Forms',
    format: 'JPG',
    impact: 'Fits strict 200KB portal caps while keeping small clauses legible',
  },
];

export default function CompressTo200KbPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData200Kb),
        }}
      />

      <ToolWorkspace
        title="Compress Image to 200KB"
        description="Compress image to 200KB online free right in your browser. Ideal for sharp e-commerce galleries, hero banners, and high-DPI portal documents."
        category="compress"
        mode="compress-kb"
        preset={{ targetKb: 200, outputFormat: 'image/jpeg' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Retina Sharpness Without 4MB Bloat:{' '}
              <span className="text-orange-gradient">
                Compress Image to 200KB
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Modern cameras and design exports routinely produce 3MB to 8MB
              files that stall page loads and trip upload limits. Our{' '}
              <strong className="font-semibold text-[#111827]">
                compress image to 200KB
              </strong>{' '}
              tool shrinks bulky PNG, JPG, or HEIC images safely below 200KB
              using binary-search compression—keeping gradients smooth and
              fine textures crisp.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Switch effortlessly between JPG and WebP output above the
              dropzone, preview the exact byte savings live, and download with
              zero watermarks or server storage.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Best Uses for a 200KB File Budget
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Image Asset Type</th>
                      <th className="px-5 py-3.5">Best Format</th>
                      <th className="px-5 py-3.5">Performance Benefit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {WEB_200KB_GUIDE.map((row) => (
                      <tr key={row.asset} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.asset}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.format}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.impact}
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
              Engineered for Web Teams &amp; Store Owners
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  E-Commerce Speed
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Trim storefront product photos under 200KB so mobile shoppers
                  scroll collections instantaneously.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ImageDown className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Proportional Aspect Lock
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Every export preserves exact width-to-height proportions with
                  zero stretching or cropping.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Custom Size Any Time
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Want 150KB or 250KB instead? Adjust the live target box above
                  to hit any exact kilobyte cap.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — 200KB Compression
            </h2>
            <div className="mt-5 space-y-4">
              {COMPRESS_200KB_FAQS.map((faq) => (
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
              Return to the Compress archive hub or choose tighter 20KB, 50KB,
              and 100KB compression targets.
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
                href="/compress-image-to-100kb"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Compress Image to 100KB</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
