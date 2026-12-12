import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/uk-passport-photo-35x45mm';

const UK_PASSPORT_FAQS = [
  {
    question:
      'Which countries and visas require a 35x45mm biometric photo?',
    answer:
      'The 35mm wide by 45mm tall (7:9 vertical ratio) format is the official standard across UK HM Passport Office applications, EU & Schengen visas, Australia, Singapore, New Zealand, and many national ID cards.',
  },
  {
    question:
      'What pixel resolution does 35x45mm export at?',
    answer:
      'Our preset formats crisp 7:9 biometric dimensions cleanly for digital visa portals while ensuring clean sharp edges and stripped GPS metadata.',
  },
  {
    question:
      'Can I generate a printable 4x6 sheet or US 2x2" size instead?',
    answer:
      'Yes. Click either 4x6" Print Sheet (6 Photos) or US 2x2" in the Country Spec bar right above the upload box—or jump to our dedicated US 2x2" tool linked below.',
  },
  {
    question:
      'Are personal passport portraits kept strictly private?',
    answer:
      'Yes. All biometric photo cropping runs locally in your browser via HTML5 Canvas—zero facial images are uploaded to any server.',
  },
];

const structuredDataUkPassport = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'UK Passport Photo 35x45mm Maker — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to format compliant 35x45mm UK, EU, Schengen, and international biometric passport photos privately with zero server uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: UK_PASSPORT_FAQS.map((item) => ({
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
    'UK Passport Photo 35x45mm Online Free — EU & Schengen Biometric Photo Maker',
  description:
    'Format compliant 35x45mm UK, EU, and Schengen biometric passport photos or export a 4x6 print sheet 100% locally inside your browser without uploading ID pictures.',
  keywords: [
    'uk passport photo 35x45mm',
    '35x45mm passport photo maker online free',
    'schengen visa photo 35x45mm cropper',
    'eu biometric passport photo size',
    'passport photo resizer 35x45 mm',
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
    title: 'UK & Schengen Passport Photo 35x45mm Maker | toolimg.online',
    description:
      'Crop 35x45mm UK, EU, and Schengen biometric passport photos locally in browser memory.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UK Passport Photo 35x45mm Online Free',
    description:
      'Private browser-based 35x45mm biometric passport & visa photo formatter.',
  },
};

const BIOMETRIC_COUNTRY_LIST = [
  {
    region: 'United Kingdom (HMPO)',
    dimensions: '35 × 45 mm (7:9)',
    notes: 'Plain light grey or cream backdrop, neutral closed-mouth expression',
  },
  {
    region: 'Schengen & European Union Visas',
    dimensions: '35 × 45 mm (7:9)',
    notes: 'Face covers roughly 70–80% of vertical frame with no shadows',
  },
  {
    region: 'Australia, India Visas & Singapore',
    dimensions: '35 × 45 mm (7:9)',
    notes: 'Requires clean JPG output with no glasses glare or filters',
  },
];

export default function UkPassportPhotoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataUkPassport),
        }}
      />

      <ToolWorkspace
        title="UK Passport Photo 35x45mm"
        description="Format compliant 35x45mm UK, EU, and Schengen biometric passport photos or export a 4x6 print sheet directly inside your browser."
        category="social-resize"
        mode="passport-photo"
        preset={{ passportPreset: 'uk-35x45' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Precision Framing for{' '}
              <span className="text-orange-gradient">
                UK &amp; Schengen 35×45mm Photos
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Square 2×2 inch crops work for US passports, but UK HM Passport
              Office renewals, Schengen visa appointments, and European IDs
              strictly require a taller vertical{' '}
              <strong className="font-semibold text-[#111827]">
                35×45mm passport photo
              </strong>{' '}
              ratio. Our browser tool locks the exact 7:9 biometric aspect ratio
              and scrubs phone GPS/EXIF metadata cleanly during export.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Also preparing a US passport, Green Card, or DS-160 upload? Open
              our dedicated{' '}
              <Link
                href="/social-resize/us-passport-photo-2x2"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                US Passport Photo 2x2&quot;
              </Link>{' '}
              preset.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Countries &amp; Visas Accepting the 35×45mm Format
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Issuing Authority</th>
                      <th className="px-5 py-3.5">Standard Size</th>
                      <th className="px-5 py-3.5">Submission Checklist</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {BIOMETRIC_COUNTRY_LIST.map((row) => (
                      <tr key={row.region} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.region}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.dimensions}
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
              Built for Digital Visa Portals &amp; Home Printing
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Ruler className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Locked 35:45mm Proportions
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Prevents awkward vertical stretching so biometric validators
                  read eye and chin geometry accurately.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Global Country Switching
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Flip instantly between UK 35×45mm, US 2×2&quot;, or 4×6&quot;
                  6-photo printable sheets in one click.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  100% On-Device Security
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  ID portraits never leave your browser memory and leave zero
                  server footprint.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — UK &amp; Schengen 35x45mm Photos
            </h2>
            <div className="mt-5 space-y-4">
              {UK_PASSPORT_FAQS.map((faq) => (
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
              Switch to US 2x2&quot; passports, Instagram grid splitters,
              128x128 Discord emotes, or transparent round avatars below.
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
                href="/social-resize/us-passport-photo-2x2"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>US Passport Photo 2x2&quot;</span>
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
