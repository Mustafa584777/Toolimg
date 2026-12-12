import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Columns3,
  Layers,
  Lock,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL =
  'https://toolimg.online/social-resize/instagram-carousel-splitter';

const CAROUSEL_FAQS = [
  {
    question:
      'How do seamless Instagram swipe carousel posts work?',
    answer:
      'When you slice a wide landscape or panoramic image horizontally into 3 equal slides (3x1) with zero seam gap and upload them in order as an Instagram multi-photo post, followers experience a continuous panoramic swipe from frame 1 to frame 3.',
  },
  {
    question:
      'Can I switch from 3x1 swipe slides to a 3x2 or 3x3 profile grid?',
    answer:
      'Yes. Click the Grid Layout buttons directly above the dropzone to toggle between 3x1 Carousel (3 Tiles), 3x2 Grid (6 Tiles), or 3x3 Grid (9 Tiles)—or open our pre-locked 3x3 Grid Splitter linked below.',
  },
  {
    question:
      'Which PNG upload order should I select inside Instagram?',
    answer:
      'Select R1·C1 first, followed by R1·C2, and then R1·C3 so the left-to-right flow stays continuous as users swipe across your carousel.',
  },
  {
    question:
      'Does splitting panoramas compress or lower image sharpness?',
    answer:
      'No. Each tile exports directly from HTML5 Canvas as a clean lossless PNG slice matching your source pixel height.',
  },
];

const structuredDataCarousel = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Instagram Grid & Carousel Splitter — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to split wide panoramas into seamless Instagram 3x1 swipe carousels, 3x2 banners, or 3x3 grid murals with zero uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: CAROUSEL_FAQS.map((item) => ({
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
    'Instagram Carousel Splitter Online Free — Seamless 3x1 Swipe Panorama Slicer',
  description:
    'Split wide panoramas or storyboards into seamless 3x1 Instagram swipe carousels, 3x2 grids, or 3x3 profile murals locally in your browser without watermarks.',
  keywords: [
    'instagram carousel splitter',
    'seamless panorama swipe instagram',
    'split panorama for instagram carousel',
    'instagram grid splitter online free',
    'crop wide photo into carousel slides',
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
    title: 'Instagram Carousel & Grid Splitter Online Free | toolimg.online',
    description:
      'Slice wide panoramas into seamless swipeable Instagram carousels and grids directly in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Instagram Carousel Splitter Online Free',
    description:
      'Create seamless swipeable panorama carousels and multi-tile grids locally.',
  },
};

const CAROUSEL_PRESETS = [
  {
    layout: '3 × 1 Carousel (3 Tiles)',
    idealSource: 'Wide landscapes, Ultrawide mockups (3:1 or 3240×1080)',
    postingTip: 'Upload left-to-right (R1·C1 → R1·C3) in a single swipe post',
  },
  {
    layout: '3 × 2 Grid (6 Tiles)',
    idealSource: 'Widescreen banners & event reveals (3:2 ratio)',
    postingTip: 'Upload R2·C3 down to R1·C1 in reverse order for profile grids',
  },
  {
    layout: '3 × 3 Grid (9 Tiles)',
    idealSource: 'Square posters & editorial portraits (1:1 ratio)',
    postingTip: 'Upload bottom-right tile (R3·C3) first up to R1·C1',
  },
];

export default function InstagramCarouselSplitterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataCarousel),
        }}
      />

      <ToolWorkspace
        title="Instagram Grid Splitter"
        description="Slice wide panoramas or portraits into seamless 3x1 Instagram swipe carousels, 3x2 rows, and 3x3 profile grids—100% locally in your browser."
        category="social-resize"
        mode="instagram-split"
        preset={{ gridCols: 3, gridRows: 1 }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Seamless Swipe Panoramas with Our{' '}
              <span className="text-orange-gradient">
                Instagram Carousel Splitter
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Uploading a wide travel panorama or design showcase straight onto
              Instagram forces heavy vertical letterboxing or cuts off the
              edges. Using our{' '}
              <strong className="font-semibold text-[#111827]">
                Instagram carousel splitter
              </strong>
              , you can slice horizontal imagery into pixel-aligned swipe slides
              so details flow cleanly across card boundaries without white seams.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Want to turn a square poster into 9 separate profile tiles instead?
              Jump straight to our{' '}
              <Link
                href="/split-image-into-3x3-grid"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Split Image into 3x3 Grid
              </Link>{' '}
              preset.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Carousel &amp; Grid Split Layout Reference
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Layout Mode</th>
                      <th className="px-5 py-3.5">Best Source Ratio</th>
                      <th className="px-5 py-3.5">Upload Sequence Tip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {CAROUSEL_PRESETS.map((row) => (
                      <tr key={row.layout} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.layout}
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#111827]">
                          {row.idealSource}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.postingTip}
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
              Designed for Photographers &amp; Social Teams
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Columns3 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Seamless Edge Cuts
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Exact integer slicing prevents missing 1px borders between
                  adjacent carousel swipe frames.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Full-Res PNG Downloads
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Download numbered R·C PNG tiles directly without account gates
                  or watermarks.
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
                  Unreleased campaign visuals and personal panoramas stay strictly
                  in your local browser memory.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Instagram Carousel Splitter
            </h2>
            <div className="mt-5 space-y-4">
              {CAROUSEL_FAQS.map((faq) => (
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
              Need a 9-tile 3x3 mural, 128x128 Discord emotes, round avatars, or
              compliant passport photos? Switch below or open the full archive.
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
                href="/split-image-into-3x3-grid"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Split Image into 3x3 Grid</span>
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
