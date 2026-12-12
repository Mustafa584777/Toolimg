import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleDot,
  Grid,
  Grid3x3,
  Lock,
  Printer,
  Ruler,
  ShieldCheck,
  Smile,
  UserSquare2,
} from 'lucide-react';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/social-resize';

const SOCIAL_ARCHIVE_FAQS = [
  {
    question:
      'Are my passport photos, portraits, or social graphics uploaded to a server?',
    answer:
      'No. Every tool in our Social & Resize archive processes photos 100% locally inside your browser using HTML5 Canvas. Sensitive ID headshots, Discord assets, and personal photographs never leave your device.',
  },
  {
    question:
      'What is the difference between Instagram Carousel Splitter and Split Image into 3x3 Grid?',
    answer:
      'Instagram Carousel Splitter defaults to seamless 3x1 horizontal swipe slides for multi-photo carousel posts, while Split Image into 3x3 Grid slices portraits or banners into 9 aligned square tiles for Instagram profile murals.',
  },
  {
    question:
      'How does Discord Emoji Resizer ensure files stay under Discord’s 256KB emoji limit?',
    answer:
      'It resizes transparent logos or memes to an exact 128x128 pixel box and applies automatic WebP/PNG byte checks so custom server emotes upload to Discord cleanly without size rejections.',
  },
  {
    question:
      'Can I print US 2x2" or UK 35x45mm passport photos on a standard 4x6 pharmacy sheet?',
    answer:
      'Yes. Both Passport Photo tools let you preview biometric proportions and switch to the 300 DPI 4x6" print sheet layout containing 6 compliant photos ready for home or pharmacy printing.',
  },
];

const socialArchiveStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${CANONICAL_URL}#collection`,
      name: 'Social Media, Discord & Passport Resizer Archive — toolimg.online',
      url: CANONICAL_URL,
      description:
        'Client-side archive of image resizing, grid splitting, Discord 128x128 emoji sizing, circle-cropping, and compliant US/UK passport photo tools.',
      hasPart: [
        {
          '@type': 'SoftwareApplication',
          name: 'Instagram Grid & Carousel Splitter',
          url: 'https://toolimg.online/social-resize/instagram-carousel-splitter',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Split Image into 3x3 Grid',
          url: 'https://toolimg.online/split-image-into-3x3-grid',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Discord Emoji & Banner Resizer',
          url: 'https://toolimg.online/social-resize/discord-emoji-resizer-128x128',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'US Passport Photo 2x2" Maker',
          url: 'https://toolimg.online/social-resize/us-passport-photo-2x2',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'UK Passport Photo 35x45mm Maker',
          url: 'https://toolimg.online/uk-passport-photo-35x45mm',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Circle Crop Image Online',
          url: 'https://toolimg.online/social-resize/circle-crop-image',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: SOCIAL_ARCHIVE_FAQS.map((item) => ({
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
    'Social Media, Discord & Passport Photo Resizer Archive | toolimg.online',
  description:
    'Free browser tools to resize images for social media, split Instagram 3x3 grids and carousels, make 128x128 Discord emojis under 256KB, circle-crop round avatars, and format US 2x2" or UK 35x45mm passport photos.',
  keywords: [
    'resize image for social media',
    'instagram carousel splitter',
    'split image into 3x3 grid',
    'discord emoji resizer 128x128',
    'us passport photo 2x2',
    'uk passport photo 35x45mm',
    'circle crop image online',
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
    title: 'Social Media, Discord & Passport Resizer Archive | toolimg.online',
    description:
      'Split Instagram grids, resize Discord emotes under 256KB, circle-crop round PNGs, and format compliant passport photos offline.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Social & Resize Archive — toolimg.online',
    description:
      'All client-side social media, Discord, avatar, and passport photo resizing utilities in one archive.',
  },
};

const SOCIAL_TOOLS = [
  {
    href: '/social-resize/instagram-carousel-splitter',
    title: 'Instagram Grid & Carousel Splitter',
    target: '3×1 Swipe',
    icon: Grid3x3,
    description:
      'Slice wide panoramas and multi-frame artwork into seamless 3-slide Instagram carousels (or switch to 3×2 and 3×3 layouts) with zero edge gaps.',
    bullets: [
      'Seamless 3×1 swipeable carousel & 3×2 / 3×3 grid presets',
      'Click any tile for instant crisp PNG export',
    ],
    cta: 'Open Instagram carousel splitter',
  },
  {
    href: '/split-image-into-3x3-grid',
    title: 'Split Image into 3x3 Grid',
    target: '9 Tiles',
    icon: Grid,
    description:
      'Turn any poster, brand announcement, or portrait into 9 perfectly aligned square profile tiles ready to post as an Instagram feed mural.',
    bullets: [
      'Pre-locked 3×3 square slicing (9 numbered PNG tiles)',
      'Exact row & column labeling (R1·C1 through R3·C3)',
    ],
    cta: 'Open 3x3 grid splitter',
  },
  {
    href: '/social-resize/discord-emoji-resizer-128x128',
    title: 'Discord Emoji & Banner Resizer',
    target: '128×128 <256KB',
    icon: Smile,
    description:
      'Scale custom server emotes to exact 128×128 pixels strictly under Discord’s 256KB ceiling, or switch to 960×540 Server Banner mode.',
    bullets: [
      'Auto-locked <256KB file size check for PNG/WebP emojis',
      'Includes 960×540 Discord Server Banner crop mode',
    ],
    cta: 'Open Discord emoji resizer',
  },
  {
    href: '/social-resize/us-passport-photo-2x2',
    title: 'US Passport Photo 2x2" Maker',
    target: '600×600 px',
    icon: UserSquare2,
    description:
      'Crop compliant 2×2 inch (600×600 px at 300 DPI) US passport, visa, and green card photos, or export a 6-photo 4×6" printable sheet locally.',
    bullets: [
      'Official 2×2" (600×600 px) biometric aspect ratio',
      '1-click 4×6" pharmacy print sheet generator (6 photos)',
    ],
    cta: 'Open US 2x2" passport tool',
  },
  {
    href: '/uk-passport-photo-35x45mm',
    title: 'UK & Schengen Passport Photo 35x45mm',
    target: '35×45 mm',
    icon: Printer,
    description:
      'Pre-configured for 35×45mm UK, EU, Schengen, Australian, and Indian passport/visa proportions—processed privately without uploading your ID face.',
    bullets: [
      'Exact 35:45mm vertical passport & visa aspect lock',
      'Includes 300 DPI 4×6" print layout option',
    ],
    cta: 'Open 35x45mm passport tool',
  },
  {
    href: '/social-resize/circle-crop-image',
    title: 'Circle Crop Image Online',
    target: 'Round PNG',
    icon: CircleDot,
    description:
      'Cut crisp circular profile pictures with true alpha transparent corners for GitHub, Slack, LinkedIn, X/Twitter, and team bios.',
    bullets: [
      'Smooth anti-aliased 600×600 transparent circular PNG',
      'No jagged edges or white square corners',
    ],
    cta: 'Open circle crop tool',
  },
];

const SOCIAL_SPEC_MATRIX = [
  {
    tool: 'Instagram Carousel',
    href: '/social-resize/instagram-carousel-splitter',
    spec: '3×1 / 3×2 / 3×3 PNG Tiles',
    bestFor: 'Seamless swipeable panorama posts on Instagram & LinkedIn',
  },
  {
    tool: '3x3 Grid Splitter',
    href: '/split-image-into-3x3-grid',
    spec: '9 Equal Square Tiles',
    bestFor: 'Instagram profile feed murals & product reveal campaigns',
  },
  {
    tool: 'Discord Emoji / Banner',
    href: '/social-resize/discord-emoji-resizer-128x128',
    spec: '128×128 (<256KB) / 960×540',
    bestFor: 'Custom server emotes & Nitro server invite banners',
  },
  {
    tool: 'US Passport 2x2"',
    href: '/social-resize/us-passport-photo-2x2',
    spec: '600×600 px (300 DPI)',
    bestFor: 'US Department of State passports, DS-160 & Green Card',
  },
  {
    tool: 'UK / EU Passport 35x45mm',
    href: '/uk-passport-photo-35x45mm',
    spec: '35×45 mm (7:9 Ratio)',
    bestFor: 'UK HMPO, Schengen visas, EU IDs & global visa forms',
  },
  {
    tool: 'Circle Crop Avatar',
    href: '/social-resize/circle-crop-image',
    spec: '600×600 Transparent PNG',
    bestFor: 'Round Slack, GitHub, Discord & author profile avatars',
  },
];

export default function SocialResizeArchivePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(socialArchiveStructuredData),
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
                Social Media, Discord &amp;{' '}
                <span className="text-orange-gradient">
                  Passport Resizer Archive
                </span>
              </h1>
              <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
                Precision client-side utilities to{' '}
                <strong className="font-semibold text-[#111827]">
                  resize for social media
                </strong>
                , slice Instagram 3×3 profile murals and carousels, format
                128×128 Discord emotes under 256KB, circle-crop round PNGs, and
                prepare compliant US 2×2&quot; or UK 35×45mm passport photos
                without uploading files.
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>6 Dimension &amp; Crop Engines</span>
            </span>
          </div>

          {/* All 6 Social & Resize Tools */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SOCIAL_TOOLS.map((item) => {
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
              Pixel-Exact Framing for{' '}
              <span className="text-orange-gradient">
                Feeds, Discord &amp; Official IDs
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Generic photo editors force you to calculate aspect ratios, file
              ceilings, and print DPIs manually. Our{' '}
              <strong className="font-semibold text-[#111827]">
                Social &amp; Resize archive
              </strong>{' '}
              bundles dedicated single-purpose presets—from slicing seamless{' '}
              <Link
                href="/social-resize/instagram-carousel-splitter"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Instagram carousels
              </Link>{' '}
              and{' '}
              <Link
                href="/split-image-into-3x3-grid"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                3×3 grid murals
              </Link>{' '}
              to locking{' '}
              <Link
                href="/social-resize/discord-emoji-resizer-128x128"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                128×128 Discord emotes
              </Link>{' '}
              under 256KB and preparing{' '}
              <Link
                href="/social-resize/us-passport-photo-2x2"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                US 2×2&quot;
              </Link>{' '}
              or{' '}
              <Link
                href="/uk-passport-photo-35x45mm"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                UK 35×45mm
              </Link>{' '}
              biometric ID sheets privately inside your browser.
            </p>
          </section>

          {/* Section 2: Spec Matrix Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Platform Dimensions &amp; Preset Specifications
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Jump directly to the exact dimension preset required for your
              upload or print layout:
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Tool Preset</th>
                      <th className="px-5 py-3.5">Exact Export Spec</th>
                      <th className="px-5 py-3.5">Primary Use Case</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {SOCIAL_SPEC_MATRIX.map((row) => (
                      <tr key={row.tool} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-bold">
                          <Link
                            href={row.href}
                            className="text-[#EA580C] hover:underline"
                          >
                            {row.tool} &rarr;
                          </Link>
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-medium text-[#111827]">
                          {row.spec}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.bestFor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 3: 3-Card Highlights */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Why Creators &amp; Applicants Use Local Canvas Sizing
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Passport Photo Privacy
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Your biometric face photos never touch external servers—crop
                  US 2×2&quot; or UK 35×45mm headshots completely offline.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Ruler className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Zero Seam &amp; Edge Misalignment
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Grid splitting divides source pixel widths cleanly so
                  Instagram swipe slides and 3×3 murals line up without gaps.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <CircleDot className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  True Alpha Transparency
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Round PNG circle crops and 128×128 Discord emojis preserve
                  smooth see-through outer backgrounds.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Social &amp; Passport Tools
            </h2>
            <div className="mt-5 space-y-4">
              {SOCIAL_ARCHIVE_FAQS.map((faq) => (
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
                Need Exact-KB Compression, Format Converters, or EXIF Removal?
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
