import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  Lock,
  Sparkles,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/social-resize/circle-crop-image';

const CIRCLE_CROP_FAQS = [
  {
    question:
      'Does Circle Crop Image produce real transparent corners outside the circle?',
    answer:
      'Yes. Instead of painting white square edges around your portrait, the tool applies an HTML5 Canvas circular alpha clip and exports a 32-bit transparent PNG where all corners remain 100% see-through.',
  },
  {
    question:
      'What pixel resolution is the circular cropped avatar?',
    answer:
      'Exports are centered and rendered at crisp 600 × 600 px resolution—sharp on Retina mobile screens, Slack workspaces, GitHub profiles, author bios, and Notion team pages.',
  },
  {
    question:
      'What happens if I upload a rectangular portrait instead of a square photo?',
    answer:
      'Our cropper automatically centers along the shorter edge of your photo so the subject sits cleanly inside the circle without squishing aspect ratios.',
  },
  {
    question:
      'Can I create round transparent avatars without sending my headshots to a cloud server?',
    answer:
      'Yes. Cropping executes purely in local browser memory with zero network uploads.',
  },
];

const structuredDataCircleCrop = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Circle Crop Image Online — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to circle crop any photo into a crisp 600x600 transparent circular PNG avatar for Slack, GitHub, Discord, and team bios.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: CIRCLE_CROP_FAQS.map((item) => ({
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
    'Circle Crop Image Online Free — Transparent Round PNG Avatar Maker',
  description:
    'Cut any photo into a smooth 600x600 transparent circular PNG avatar for Slack, GitHub, LinkedIn, X, and team pages right inside your browser with zero uploads.',
  keywords: [
    'circle crop image online',
    'round profile picture maker transparent png',
    'crop photo into circle free',
    'circular avatar generator browser',
    'transparent round png cropper',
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
    title: 'Circle Crop Image Online Free | toolimg.online',
    description:
      'Cut crisp 600x600 transparent circular PNG avatars locally in your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Circle Crop Image Online Free — Transparent Round PNG',
    description:
      'Zero-upload browser tool for smooth transparent circular profile avatars.',
  },
};

const AVATAR_USE_CASES = [
  {
    platform: 'GitHub, Slack & Discord Icons',
    exportFormat: '600 × 600 Transparent PNG',
    advantage: 'Crisp circular edge with zero corner artifacts on dark themes',
  },
  {
    platform: 'Blog Author Bios & Slide Decks',
    exportFormat: '32-bit RGBA Round PNG',
    advantage: 'Drops directly onto colored headers without masking in Keynote/Slides',
  },
  {
    platform: 'Portfolio Testimonials & SaaS Cards',
    exportFormat: 'Centered 1:1 Cutout',
    advantage: 'Uniform portrait framing without CSS border-radius glitches in email',
  },
];

export default function CircleCropImagePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataCircleCrop),
        }}
      />

      <ToolWorkspace
        title="Circle Crop Image Online"
        description="Cut crisp 600x600 transparent circular PNG avatars for Slack, GitHub, Discord, slide decks, and email signatures—100% locally in your browser."
        category="social-resize"
        mode="circle-crop"
        preset={{ outputFormat: 'image/png' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              True Transparent Edges with{' '}
              <span className="text-orange-gradient">
                Circle Crop Image Online
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Many apps, PDFs, email signatures, and presentation slides do not
              support CSS rounded masks—forcing square portraits to stick out
              awkwardly against colored cards. Our{' '}
              <strong className="font-semibold text-[#111827]">
                circle crop image online
              </strong>{' '}
              tool punches out a smooth 600×600 anti-aliased circle onto a truly
              transparent PNG canvas in one click.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Creating a Discord server icon? Also check our{' '}
              <Link
                href="/social-resize/discord-emoji-resizer-128x128"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Discord Emoji &amp; Banner Resizer
              </Link>{' '}
              for 128×128 emotes under 256KB.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Where Transparent Circular PNG Avatars Shine
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Destination</th>
                      <th className="px-5 py-3.5">Output Spec</th>
                      <th className="px-5 py-3.5">Key Advantage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {AVATAR_USE_CASES.map((row) => (
                      <tr key={row.platform} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.platform}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.exportFormat}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.advantage}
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
              Crisp Anti-Aliasing &amp; Instant Privacy
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <CircleDot className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Alpha Transparent Corners
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Zero white square corners—your round PNG drops cleanly onto
                  any colored slide or web backdrop.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  High-DPI 600×600 Resolution
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Exported large enough for crisp Retina team cards, LinkedIn
                  banners, and email signatures.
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
                  Headshots stay completely inside local Canvas memory—never
                  stored or uploaded remotely.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Circle Crop Image
            </h2>
            <div className="mt-5 space-y-4">
              {CIRCLE_CROP_FAQS.map((faq) => (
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
              Format Instagram carousels, 3x3 murals, 128x128 Discord emotes, or
              US/UK passport photos below or jump back to the full archive.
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
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
