import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Palette,
  Pipette,
} from 'lucide-react';
import { ToolWorkspace } from '@/components/ToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL =
  'https://toolimg.online/privacy-dev/pick-color-from-image';

const COLOR_PICKER_FAQS = [
  {
    question:
      'How do I inspect an exact pixel HEX or RGB color code from an image?',
    answer:
      'Upload or paste (Ctrl+V) any screenshot, logo, or photograph. Click any exact spot on the canvas preview above—the Picked Pixel Color card immediately reads the 24-bit RGBA pixel data and shows both #HEX and rgb(...) values.',
  },
  {
    question:
      'Does Image Color Picker automatically extract a full dominant color palette?',
    answer:
      'Yes. Alongside interactive point-and-click eyedropper sampling, the workspace extracts the 6 most prominent brand colors into a 1-click copy list for Figma, Tailwind CSS, or brand guides.',
  },
  {
    question:
      'Can I paste a clipboard screenshot directly without saving it as a file first?',
    answer:
      'Yes. Take a screenshot with Win+Shift+S or Cmd+Ctrl+Shift+4 and press Ctrl+V (Cmd+V on Mac) anywhere on the page—your palette and eyedropper canvas load instantly.',
  },
  {
    question:
      'Are unreleased UI designs or client brand moodboards uploaded anywhere?',
    answer:
      'No. Canvas getImageData pixel inspection executes 100% locally inside your browser tab memory.',
  },
];

const structuredDataColorPicker = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Image Color Picker & Palette — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free browser eyedropper tool to pick exact pixel HEX and RGB color codes from any photo or screenshot and extract dominant palettes offline.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: COLOR_PICKER_FAQS.map((item) => ({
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
    'Image Color Picker Online Free — Exact Pixel HEX, RGB & Palette Extractor',
  description:
    'Sample exact pixel HEX and RGB codes from any image or pasted screenshot and extract dominant brand color palettes 100% locally in your browser.',
  keywords: [
    'pick color from image online free',
    'image color picker hex rgb',
    'extract color palette from photo',
    'canvas eyedropper screenshot tool',
    'get hex code from logo offline',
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
    title: 'Image Color Picker & Palette Extractor | toolimg.online',
    description:
      'Click any pixel to grab HEX/RGB values and extract dominant palettes locally without extensions.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image Color Picker & Palette Online Free',
    description:
      'Offline browser eyedropper and dominant palette generator for designers & developers.',
  },
};

const COLOR_WORKFLOW_MATRIX = [
  {
    task: 'UI Screenshot Color Match',
    output: 'Exact Pixel #HEX + rgb()',
    workflow: 'Paste screenshot (Ctrl+V), click button or header pixel',
  },
  {
    task: 'Brand Moodboard Extraction',
    output: '6 Dominant Color Swatches',
    workflow: 'Drop reference photo and copy primary/accent swatches in 1 click',
  },
  {
    task: 'CSS / Tailwind Token Setup',
    output: '6-Digit Uppercase HEX',
    workflow: 'Copy #HEX values straight into globals.css or Tailwind classes',
  },
];

export default function PickColorFromImagePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredDataColorPicker),
        }}
      />

      <ToolWorkspace
        title="Image Color Picker & Palette"
        description="Inspect exact pixel HEX and RGB codes from any photo or pasted screenshot and extract dominant brand palettes locally inside your browser."
        category="privacy-dev"
        mode="color-picker"
      />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Pixel-Accurate Sampling with{' '}
              <span className="text-orange-gradient">
                Image Color Picker &amp; Palette
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Whether you are matching a client brand accent from a logo PNG or
              pulling warm tones from an editorial photograph for a CSS theme,
              installing heavy desktop suites or sketchy browser extensions
              slows you down. Our{' '}
              <strong className="font-semibold text-[#111827]">
                image color picker
              </strong>{' '}
              renders your asset onto an interactive eyedropper canvas and
              extracts dominant HEX swatches simultaneously in browser memory.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Also converting sampled brand icons to inline CSS Data URIs? Try
              our{' '}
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
              Designer &amp; Frontend Color Sampling Workflows
            </h2>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Task</th>
                      <th className="px-5 py-3.5">Captured Values</th>
                      <th className="px-5 py-3.5">Fastest Shortcut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {COLOR_WORKFLOW_MATRIX.map((row) => (
                      <tr key={row.task} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.task}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#EA580C]">
                          {row.output}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.workflow}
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
              Built for UI Teams &amp; Brand Systems
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Pipette className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Direct Canvas Eyedropper
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Reads exact RGB bytes underneath your cursor click with zero
                  blur or compression shift.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Palette className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Automatic 6-Color Palette
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Surfaces balanced dominant shades from your image immediately on
                  load for quick moodboarding.
                </p>
              </div>
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Copy className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  1-Click HEX Clipboard Copy
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Tap any swatch button to copy its clean 6-digit HEX code
                  straight into your editor or design file.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Image Color Picker
            </h2>
            <div className="mt-5 space-y-4">
              {COLOR_PICKER_FAQS.map((faq) => (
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
              Scrub GPS location metadata, encode assets to Base64 Data URIs, or
              decode Base64 payloads back to files below.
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
                href="/privacy-dev/remove-exif-data"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>EXIF Metadata Remover</span>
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
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
