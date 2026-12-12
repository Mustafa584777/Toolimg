import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Grid,
  ListOrdered,
  ShieldCheck,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/split-image-into-3x3-grid';

const GRID_3X3_FAQS = [
  {
    question:
      'In what order should I post the 9 tiles so my Instagram profile forms a complete 3x3 mural?',
    answer:
      'Because Instagram pushes new posts into the top-left slot of your profile grid, start posting from the bottom-right tile (R3·C3) backward to R3·C2, R3·C1, row 2 right-to-left, and finish with top-left R1·C1.',
  },
  {
    question:
      'What photo aspect ratio works best when splitting an image into a 3x3 grid?',
    answer:
      'A square (1:1) image such as 3000×3000 px divides into nine crisp 1000×1000 px squares with zero edge stretching. Non-square images also slice cleanly into equal proportional grid rectangles.',
  },
  {
    question:
      'Can I export the tiles individually without signing up or adding watermarks?',
    answer:
      'Yes. All 9 numbered PNG tiles appear immediately below the workspace—click any tile (R1·C1 through R3·C3) to download it directly onto your phone or desktop.',
  },
  {
    question:
      'Are my brand posters or photographs uploaded anywhere?',
    answer:
      'Never. Canvas slicing executes 100% inside local browser memory so pre-launch product posters and personal photos stay completely private.',
  },
];

const structuredData3x3 = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Split Image into 3x3 Grid — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to split any photo or poster into 9 aligned 3x3 square tiles for Instagram profile grid murals without watermarks or uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: GRID_3X3_FAQS.map((item) => ({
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
  title: 'Split Image into 3x3 Grid Online Free — 9-Tile Instagram Mural Cutter',
  description:
    'Slice any photo into 9 perfectly aligned 3x3 square tiles for Instagram profile grids and visual murals locally in your browser. Zero watermarks, zero uploads.',
  keywords: [
    'split image into 3x3 grid',
    '3x3 photo grid maker instagram',
    'cut image into 9 squares online free',
    'instagram 9 grid splitter',
    'grid post maker without watermark',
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
    title: 'Split Image into 3x3 Grid Online Free | toolimg.online',
    description:
      'Slice any square or portrait graphic into 9 crisp numbered PNG tiles for Instagram murals.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Split Image into 3x3 Grid Online Free',
    description:
      'Instant 9-tile browser grid splitter with numbered download order.',
  },
};

const MURAL_ORDER_ROWS = [
  {
    postStep: 'Posts 1 → 3 (Bottom Row)',
    tileIds: 'R3·C3 → R3·C2 → R3·C1',
    purpose: 'Anchors the bottom edge of your 3-column Instagram feed',
  },
  {
    postStep: 'Posts 4 → 6 (Middle Row)',
    tileIds: 'R2·C3 → R2·C2 → R2·C1',
    purpose: 'Connects central subject or typography across the center band',
  },
  {
    postStep: 'Posts 7 → 9 (Top Row)',
    tileIds: 'R1·C3 → R1·C2 → R1·C1',
    purpose: 'Completes the top banner with R1·C1 finishing at top-left',
  },
];

export default function Split3x3GridPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData3x3),
        }}
      />

      <ToolWorkspace
        title="Split Image into 3x3 Grid"
        description="Slice any photo or brand campaign poster into 9 perfectly aligned square PNG tiles for Instagram profile grid murals—with zero watermarks or uploads."
        category="social-resize"
        mode="instagram-split"
        preset={{ gridCols: 3, gridRows: 3 }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Build Cohesive Profile Murals with{' '}
              <span className="text-orange-gradient">
                Split Image into 3x3 Grid
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Turning a product launch poster or artwork into a giant 9-square
              Instagram profile mural makes your grid stand out immediately.
              Our{' '}
              <strong className="font-semibold text-[#111827]">
                split image into 3x3 grid
              </strong>{' '}
              tool cuts your high-resolution graphic into nine clean, numbered
              PNG tiles right inside your browser—with zero blurred resize
              steps or app store sign-ups.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Prefer a single swipeable horizontal panorama post instead of 9
              separate profile squares? Switch to our{' '}
              <Link
                href="/social-resize/instagram-carousel-splitter"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Instagram Carousel Splitter
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Exact Instagram Upload Order for a 3×3 Grid Mural
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Publishing Batch</th>
                      <th className="px-5 py-3.5">Tile Sequence</th>
                      <th className="px-5 py-3.5">Mural Placement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {MURAL_ORDER_ROWS.map((row) => (
                      <tr key={row.postStep} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.postStep}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.tileIds}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.purpose}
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
              Why Creators Love Our Browser 3×3 Cutter
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Grid className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Aligned Pixel Boundaries
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Divides width and height cleanly into 9 crisp PNG rectangles
                  with zero visible border seams.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ListOrdered className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Clear Row &amp; Column Labels
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Every tile displays its exact R·C coordinate (like R3·C3) so
                  you never lose posting sequence.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  On-Device Canvas Speed
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Zero upload waiting—high-DPI 3000px posters slice in under a
                  second inside your browser tab.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — 3x3 Grid Splitter
            </h2>
            <div className="mt-5 space-y-4">
              {GRID_3X3_FAQS.map((faq) => (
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

          {/* Related Social & Resize Category Tools */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Explore More Tools in the Social &amp; Resize Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Switch to swipe carousels, 128x128 Discord emotes, round avatars,
              or compliant passport photos below or open the full archive.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/social-resize"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Social &amp; Resize Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/social-resize/instagram-carousel-splitter"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Instagram Carousel Splitter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/social-resize/discord-emoji-resizer-128x128"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Discord Emoji Resizer</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/social-resize/us-passport-photo-2x2"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>US Passport Photo 2x2&quot;</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/uk-passport-photo-35x45mm"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>UK Passport Photo 35x45mm</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/social-resize/circle-crop-image"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Circle Crop Image</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
