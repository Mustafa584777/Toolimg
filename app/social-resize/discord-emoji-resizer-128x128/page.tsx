import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Image as ImageIcon,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL =
  'https://toolimg.online/social-resize/discord-emoji-resizer-128x128';

const DISCORD_FAQS = [
  {
    question:
      'What is Discord’s exact pixel size and file size limit for custom server emojis?',
    answer:
      'Discord recommends 128×128 pixels for custom server emojis (rendered at 32×32 in chat) and enforces a strict 256KB maximum file ceiling. Our resizer locks dimensions to 128×128 and keeps exports safely under 256KB.',
  },
  {
    question:
      'Does Discord Emoji Resizer preserve transparent backgrounds on PNGs and WebPs?',
    answer:
      'Yes. Transparent stickers, cutouts, and icons keep full alpha transparency so custom server emojis blend cleanly into both Light and Dark Discord chat themes.',
  },
  {
    question:
      'Can I also resize a Discord Server Invite Banner here?',
    answer:
      'Yes. Click the Server Banner (960x540) button in the preset bar above the upload dropzone to format a crisp 960×540 16:9 server splash or invite banner.',
  },
  {
    question:
      'Are my custom community emotes or memes uploaded to an external server?',
    answer:
      'No. All resizing and byte-limit optimization run inside browser memory using HTML5 Canvas with zero file uploads.',
  },
];

const structuredDataDiscord = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Discord Emoji & Banner Resizer — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to resize custom Discord server emojis to 128x128 strictly under 256KB and format 960x540 server invite banners privately.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: DISCORD_FAQS.map((item) => ({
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
    'Discord Emoji Resizer 128x128 Online Free — Under 256KB Emote & Banner Tool',
  description:
    'Resize custom Discord server emojis to 128x128 strictly under 256KB with transparent backgrounds, or size 960x540 server banners locally in your browser.',
  keywords: [
    'discord emoji resizer 128x128',
    'resize image for discord emoji under 256kb',
    'discord emote maker 128x128 transparent',
    'discord server banner resizer 960x540',
    'make discord emoji online free',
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
    title: 'Discord Emoji & Banner Resizer 128x128 | toolimg.online',
    description:
      'Format 128x128 custom Discord emojis under 256KB and 960x540 server banners privately.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Discord Emoji Resizer 128x128 Under 256KB',
    description:
      'Instant client-side Discord server emoji & invite banner sizing tool.',
  },
};

const DISCORD_SPECS = [
  {
    assetType: 'Custom Server Emoji',
    dimensions: '128 × 128 px',
    ceiling: '≤ 256 KB',
    notes: 'Preserves transparent PNG/WebP background for dark & light themes',
  },
  {
    assetType: 'Server Banner / Invite Splash',
    dimensions: '960 × 540 px (16:9)',
    ceiling: 'Compact Web/PNG',
    notes: 'Sized cleanly for Discord Nitro server header & invite screens',
  },
  {
    assetType: 'Round Server Icon / PFP',
    dimensions: '600 × 600 px PNG',
    ceiling: 'Alpha Circle',
    notes: 'Pair with our Circle Crop tool for clean round community badges',
  },
];

export default function DiscordEmojiResizerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataDiscord),
        }}
      />

      <ToolWorkspace
        title="Discord Emoji & Banner Resizer"
        description="Resize custom Discord server emotes to exact 128x128 pixels strictly under 256KB, or switch to 960x540 Server Banner mode right in your browser."
        category="social-resize"
        mode="discord-resize"
        preset={{ width: 128, height: 128, targetKb: 256 }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Pass Discord’s 256KB Limit Instantly with{' '}
              <span className="text-orange-gradient">
                128×128 Emoji Resizing
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Uploading memes, reaction faces, or PNG stickers into Server
              Settings frequently fails with Discord’s &ldquo;File cannot be
              larger than 256 kb&rdquo; error. Our{' '}
              <strong className="font-semibold text-[#111827]">
                Discord emoji resizer 128×128
              </strong>{' '}
              automatically scales artwork into a centered 128×128 canvas while
              keeping alpha transparency intact and checking exported byte size
              below 256KB.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Setting up a brand-new server avatar too? Cut round community
              icons cleanly with our{' '}
              <Link
                href="/social-resize/circle-crop-image"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Circle Crop Image
              </Link>{' '}
              tool.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Discord Server Asset Sizing Cheat Sheet
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Discord Asset</th>
                      <th className="px-5 py-3.5">Pixel Dimensions</th>
                      <th className="px-5 py-3.5">Size Limit</th>
                      <th className="px-5 py-3.5">Format Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {DISCORD_SPECS.map((row) => (
                      <tr key={row.assetType} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.assetType}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs text-[#4B5563]">
                          {row.dimensions}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.ceiling}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.notes}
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
              Built for Community Admins &amp; Emote Designers
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Smile className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Guaranteed &lt; 256KB Output
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Automatically exports PNG or crisp WebP strictly beneath
                  Discord’s upload cap every single time.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ImageIcon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  1-Click Banner Mode
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Switch seamlessly from 128×128 emoji sizing to 960×540 server
                  banner cropping without leaving the page.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Clean Alpha Transparency
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Retains transparent cutouts so custom badges never show white
                  boxes in Dark Mode chat.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Discord Emoji &amp; Banner Resizer
            </h2>
            <div className="mt-5 space-y-4">
              {DISCORD_FAQS.map((faq) => (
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
              Cut round Discord PFPs, slice Instagram carousels and 3x3 murals,
              or format official passport photos below.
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
