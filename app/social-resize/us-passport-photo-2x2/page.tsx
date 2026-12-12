import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Printer,
  UserSquare2,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/social-resize/us-passport-photo-2x2';

const US_PASSPORT_FAQS = [
  {
    question:
      'What pixel size equals an official US 2x2 inch passport photo?',
    answer:
      'At the standard 300 DPI print and digital portal resolution, a 2×2 inch US passport photo measures exactly 600 × 600 pixels in sRGB JPG format.',
  },
  {
    question:
      'How do I print multiple 2x2" US passport photos on a 4x6 card at CVS or Walgreens?',
    answer:
      'Select the 4x6" Print Sheet (6 Photos) preset directly above the upload area. It arranges six crisp 2×2" photos on a 1800×1200 px (300 DPI) sheet ready to print on a single 4×6 photo print for pennies.',
  },
  {
    question:
      'Can I also format a UK, EU, or Schengen 35x45mm biometric size?',
    answer:
      'Yes. Click UK / EU 35x45mm right in the Country Spec bar above—or open our dedicated 35x45mm passport photo tool linked below.',
  },
  {
    question:
      'Is my personal face photo ever uploaded or stored on your servers?',
    answer:
      'Never. Passport cropping runs 100% locally in your browser via HTML5 Canvas, automatically removing camera EXIF/GPS tags while keeping biometric photos completely private.',
  },
];

const structuredDataUsPassport = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'US Passport Photo 2x2" Maker — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to crop compliant US 2x2 inch (600x600 px) passport, visa, and DS-160 photos or create a printable 4x6 sheet of 6 photos privately.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: US_PASSPORT_FAQS.map((item) => ({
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
    'US Passport Photo 2x2 Maker Online Free — 600x600 px & 4x6 Print Sheet',
  description:
    'Create compliant US 2x2 inch (600x600 px at 300 DPI) passport, visa, and Green Card photos or generate a 6-photo 4x6" printable sheet 100% privately in your browser.',
  keywords: [
    'us passport photo 2x2',
    '2x2 inch passport photo maker online free',
    '600x600 passport photo cropper',
    '4x6 passport photo print sheet 6 photos',
    'ds-160 visa photo resizer',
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
    title: 'US Passport Photo 2x2" & 4x6" Print Sheet Maker | toolimg.online',
    description:
      'Crop 600x600 px US 2x2" passport photos and generate printable 4x6" sheets locally without uploading ID pictures.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'US Passport Photo 2x2" Maker Online Free',
    description:
      'Private client-side 2x2" (600x600 px) passport photo & 4x6" print sheet generator.',
  },
};

const US_PASSPORT_REQUIREMENTS = [
  {
    spec: 'Single Digital Upload (2×2")',
    resolution: '600 × 600 px (300 DPI)',
    applications: 'US Passport Renewal, DS-160 Visa, DV Lottery',
  },
  {
    spec: '4×6" Printable Sheet (6 Photos)',
    resolution: '1800 × 1200 px (300 DPI)',
    applications: 'Home inkjet printers, CVS, Walgreens, Walmart 4×6 prints',
  },
  {
    spec: 'Indian OCI / US Consulate Forms',
    resolution: '600 × 600 px (2×2")',
    applications: 'Strictly square 1:1 headshots with neutral white background',
  },
];

export default function UsPassportPhotoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataUsPassport),
        }}
      />

      <ToolWorkspace
        title="Passport Size Photo Maker"
        description='Crop compliant US 2x2" (600x600 px) passport & visa photos, switch to UK 35x45mm, or export a 6-photo 4x6" printable sheet privately in your browser.'
        category="social-resize"
        mode="passport-photo"
        preset={{ passportPreset: 'us-2x2' }}
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Compliant{' '}
              <span className="text-orange-gradient">
                US 2×2&quot; Passport Photos
              </span>{' '}
              &amp; 4×6 Print Sheets in Seconds
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Retail stores routinely charge $15 to $18 for two printed
              passport pictures. Taking a clear portrait against a plain light
              wall with your phone and running it through our{' '}
              <strong className="font-semibold text-[#111827]">
                US passport photo 2×2&quot; maker
              </strong>{' '}
              crops your image to the exact 600×600 px square proportion or lays
              out six copies onto a standard 4×6&quot; 300 DPI print sheet for a
              fraction of the cost.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Applying for a European, Schengen, or UK passport instead? Open
              our dedicated{' '}
              <Link
                href="/uk-passport-photo-35x45mm"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                UK Passport Photo 35x45mm
              </Link>{' '}
              preset.
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              US 2×2&quot; &amp; Print Sheet Resolution Standards
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Export Mode</th>
                      <th className="px-5 py-3.5">Exact Pixel Size</th>
                      <th className="px-5 py-3.5">Accepted Forms</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {US_PASSPORT_REQUIREMENTS.map((row) => (
                      <tr key={row.spec} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.spec}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.resolution}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.applications}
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
              Private ID Framing Without Upload Risk
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <UserSquare2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Exact 600×600 Pixel Lock
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Automatically outputs the 1:1 2×2 inch digital square ratio
                  accepted by DS-160 and US passport portals.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Printer className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  6-Up 4×6&quot; Print Layout
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Tiles six clean 2×2&quot; prints with crisp cut lines on a
                  single 300 DPI 4×6 JPG sheet.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Zero Biometric Storage
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Never upload passport faces to cloud websites—every pixel
                  processes locally on your device.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — US 2x2&quot; Passport Photos
            </h2>
            <div className="mt-5 space-y-4">
              {US_PASSPORT_FAQS.map((faq) => (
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
              Need UK 35x45mm biometric dimensions, Instagram carousels, Discord
              emotes, or circular avatars? Jump directly below.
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
                href="/uk-passport-photo-35x45mm"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>UK Passport Photo 35x45mm</span>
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
