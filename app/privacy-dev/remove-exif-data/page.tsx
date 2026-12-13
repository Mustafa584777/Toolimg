import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  EyeOff,
  Lock,
  MapPinOff,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/privacy-dev/remove-exif-data';

const EXIF_REMOVER_FAQS = [
  {
    question:
      'What sensitive information stays hidden inside smartphone EXIF metadata?',
    answer:
      'Smartphones and digital cameras embed GPS latitude, longitude, and altitude (often pinpointing your home or workplace), exact capture timestamps, camera make/model serials, lens aperture, and editing app signatures inside every JPG or HEIC header.',
  },
  {
    question:
      'Does EXIF Metadata Remover visibly degrade photo quality?',
    answer:
      'No. Our tool redraws pure RGBA pixel data onto a clean local HTML5 Canvas frame—discarding 100% of EXIF, IPTC, and XMP metadata blocks while preserving crisp full-resolution pixels.',
  },
  {
    question:
      'Why strip EXIF locally instead of using an online server metadata cleaner?',
    answer:
      'Sending a GPS-tagged photo across the internet to a third-party server hands that remote server the exact coordinates you wanted to hide. Browser-local Canvas scrubbing keeps the original tagged file strictly on your device.',
  },
  {
    question:
      'Does removing EXIF data also strip camera orientation and color profile tags?',
    answer:
      'Because the browser decodes orientation cleanly before painting onto the Canvas, your scrubbed JPG or PNG opens upright everywhere without relying on fragile EXIF rotation flags.',
  },
];

const structuredDataExif = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'EXIF Metadata Remover — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser tool to remove hidden GPS coordinates, camera serial numbers, timestamps, and EXIF headers from photos privately with zero server uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: EXIF_REMOVER_FAQS.map((item) => ({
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
    'EXIF Metadata Remover Online Free — Strip GPS Location & Camera Tags',
  description:
    'Remove hidden GPS coordinates, device serial numbers, timestamps, and camera EXIF headers from photos 100% locally in your browser before sharing online.',
  keywords: [
    'remove exif data online free',
    'strip gps metadata from photo',
    'exif metadata remover without uploading',
    'delete location from iphone jpg',
    'photo privacy scrubber browser tool',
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
    title: 'EXIF & GPS Metadata Remover Online Free | toolimg.online',
    description:
      'Scrub GPS coordinates, device serials, and EXIF camera telemetry offline inside your browser.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EXIF Metadata Remover Online Free',
    description:
      '100% private client-side GPS & EXIF scrubbing directly inside HTML5 Canvas.',
  },
};

const EXIF_TAGS_REMOVED = [
  {
    category: 'GPS & Geolocation Headers',
    examples: 'Latitude, Longitude, Altitude, Compass Direction',
    status: '100% Stripped',
  },
  {
    category: 'Device & Camera Telemetry',
    examples: 'iPhone/Camera Serial, Lens Model, ISO, Shutter Speed',
    status: '100% Stripped',
  },
  {
    category: 'Timestamps & Author Software',
    examples: 'DateTimeOriginal, SubSecTime, Editing Software Name',
    status: '100% Stripped',
  },
];

export default function RemoveExifDataPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataExif),
        }}
      />

      <ToolWorkspace
        title="EXIF Metadata Remover"
        description="Scrub GPS coordinates, device serials, timestamps, and camera EXIF headers cleanly before sharing photos—100% locally in your browser."
        category="privacy-dev"
        mode="exif-remove"
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Erase Hidden GPS Coordinates with{' '}
              <span className="text-orange-gradient">
                EXIF Metadata Remover
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Every time you photograph an item for Craigslist, Facebook
              Marketplace, forums, or public journalism, smartphones silently
              attach invisible EXIF data detailing your exact street address
              coordinates and device serials. Using our{' '}
              <strong className="font-semibold text-[#111827]">
                EXIF metadata remover
              </strong>
              , pixels are drawn onto a fresh browser Canvas buffer—creating a
              clean download with zero embedded metadata blocks.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Need to embed a privacy-scrubbed icon straight into CSS or email
              templates? Encode it locally in our{' '}
              <Link
                href="/privacy-dev/image-to-base64"
                className="font-medium text-[#EA580C] underline decoration-[#FDBA74] underline-offset-4 hover:text-[#C2410C]"
              >
                Image to Base64 Encoder
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Metadata Headers Stripped During Local Export
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Metadata Group</th>
                      <th className="px-5 py-3.5">Fields Scrubbed</th>
                      <th className="px-5 py-3.5">Export Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {EXIF_TAGS_REMOVED.map((row) => (
                      <tr key={row.category} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.category}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.examples}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#059669]">
                          {row.status}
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
              Why Local Canvas Scrubbing Is Safer
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <MapPinOff className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Removes Home Coordinates
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Strips exact GPS latitude and longitude before posting
                  classified listings or personal photography online.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  No Thumbnail Leaks
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Also drops old embedded EXIF preview thumbnails that sometimes
                  retain uncropped parts of edited photos.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  100% Browser Offline
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Tagged originals never leave your computer or phone memory
                  during scrubbing.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — EXIF Metadata Remover
            </h2>
            <div className="mt-5 space-y-4">
              {EXIF_REMOVER_FAQS.map((faq) => (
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

          {/* Related Privacy & Dev Category Tools */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Explore More Tools in the Privacy &amp; Dev Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Convert assets into Base64 Data URIs, decode Base64 strings, or
              sample HEX color palettes privately below.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/privacy-dev"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Privacy &amp; Dev Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy-dev/image-to-base64"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image to Base64 Encoder</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/base64-to-image"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Base64 to Image Decoder</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/privacy-dev/pick-color-from-image"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image Color Picker</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
