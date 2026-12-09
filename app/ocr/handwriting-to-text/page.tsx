import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Camera, Contrast, Crop } from 'lucide-react';
import { resolveCreatorToolBySlug } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/ocr/handwriting-to-text';
const GERMAN_ALTERNATE_URL =
  'https://toolimg.online/de/ocr/handschrift-in-text-umwandeln-kostenlos';

const ENGLISH_OCR_FAQS = [
  {
    question: 'What makes this handwriting to text converter online free different from basic scanners?',
    answer:
      'Traditional OCR engines expect uniform printed fonts and break on looped cursive or slanted handwriting. Our AI handwriting to text converter interprets full word shapes and sentence context, letting you choose dedicated presets for notebook pages, whiteboards, or structured forms.',
  },
  {
    question: 'Does the Handwriting to text AI free online tool put limits on page length or downloads?',
    answer:
      'No. You can run this Handwritten to text converter free online on classroom lectures, journal entries, or recipe cards without logins, watermarks, or paywalls.',
  },
  {
    question: 'When should I switch between Notebook, Whiteboard, and Forms presets in the Handwriting to text AI scanner tool?',
    answer:
      'Pick Notebook & Cursive for continuous paragraphs, Whiteboard & Lecture when bullets and diagram headings matter, and Forms & Receipts when preserving dates, totals, and row labels.',
  },
  {
    question: 'Can I also use a Handwritten text translator AI tool for Devanagari pages?',
    answer:
      'Yes. For Hindi pages that require Devanagari recognition or English translation, open our dedicated hindi handwriting to text utility linked below.',
  },
  {
    question: 'How do I fix awkward mid-sentence line breaks after converting handwritten to text?',
    answer:
      'Right inside the result toolbar above, click Merge Line Wraps to join premature line breaks from narrow notebook margins into smooth paragraphs before copying or exporting .TXT.',
  },
];

const ocrStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Handwriting to Text Converter Online Free — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Handwriting to text AI free online utility with scan-source presets and line-wrap cleanup to turn cursive notes, whiteboards, and handwritten forms into editable text.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: ENGLISH_OCR_FAQS.map((item) => ({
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
  title: 'Handwriting to Text Converter Online Free | AI Handwriting OCR',
  description:
    'Use our handwriting to text converter online free to digitize cursive notes, whiteboards, and receipts. Fast Handwriting to text AI free online scanner with zero sign-ups.',
  keywords: [
    'handwriting to text converter online free',
    'Handwriting to text AI free online',
    'handwritten to text',
    'Handwritten text translator AI tool',
    'AI handwriting to text converter',
    'Handwriting to text AI scanner tool',
    'Handwritten to text converter free online',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: CANONICAL_URL,
    languages: {
      en: CANONICAL_URL,
      de: GERMAN_ALTERNATE_URL,
      'x-default': CANONICAL_URL,
    },
  },
  openGraph: {
    type: 'website',
    url: CANONICAL_URL,
    title: 'Handwriting to Text Converter Online Free | AI Handwriting OCR',
    description:
      'Convert cursive notebooks, classroom boards, and handwritten forms into clean digital text with our Handwriting to text AI free online tool.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Handwriting to Text Converter Online Free',
    description:
      'Fast AI handwriting to text converter and Handwriting to text AI scanner tool—100% browser accessible.',
  },
};

const SCAN_PRESET_MATRIX = [
  {
    source: 'Cursive & Lined Notebooks',
    preset: 'Notebook & Cursive',
    outcome: 'Joins multi-line sentences cleanly and keeps paragraph breaks intact.',
  },
  {
    source: 'Classroom Whiteboards & Slides',
    preset: 'Whiteboard & Lecture',
    outcome: 'Retains bullet lists, numbered steps, and header hierarchies.',
  },
  {
    source: 'Paper Receipts, Invoices & Checklists',
    preset: 'Forms & Receipts',
    outcome: 'Keeps field labels, quantities, dates, and line totals readable.',
  },
  {
    source: 'Hindi / Bilingual Handwritten Pages',
    preset: 'Switch to Hindi OCR',
    outcome: 'Use our specialized Devanagari engine for accurate Hindi & English output.',
  },
];

export default function HandwritingToTextOcrPage() {
  const tool = resolveCreatorToolBySlug('handwriting-to-text');
  if (!tool) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ocrStructuredData) }}
      />

      <CreatorToolWorkspace tool={tool} locale="en" />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/* Editorial Section 1 */}
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              From Cursive Notebooks to Searchable Copy With an{' '}
              <span className="text-orange-gradient">
                AI Handwriting to Text Converter
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Real handwriting rarely looks like clean print. Slanted loops, crossed-out edits,
              narrow margins, and uneven ink pressure trip up older desktop OCR software. This{' '}
              <strong className="font-semibold text-[#111827]">
                handwriting to text converter online free
              </strong>{' '}
              evaluates full words and surrounding sentence cues rather than isolated characters,
              making it far easier to bring paper journals, research logs, and sticky notes{' '}
              <strong className="font-semibold text-[#111827]">handwritten to text</strong> in a
              single pass.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Because everything runs directly in the browser without account walls, you can rely on
              it as a daily{' '}
              <strong className="font-semibold text-[#111827]">
                Handwriting to text AI free online
              </strong>{' '}
              utility whenever you need quick transcription on a laptop or phone.
            </p>
          </section>

          {/* Section 2: Unique Scan-Preset Matrix Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Choose the Right Mode in Our Handwriting to Text AI Scanner Tool
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Before scanning, pick the preset above the upload zone that matches your paper source
              or switch to our Devanagari Hindi OCR engine below when acting as a{' '}
              <strong className="font-medium text-[#111827]">
                Handwritten text translator AI tool
              </strong>{' '}
              for Hindi pages.
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Source Material</th>
                      <th className="px-5 py-3.5">Recommended Mode</th>
                      <th className="px-5 py-3.5">How Output Formats</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {SCAN_PRESET_MATRIX.map((row) => (
                      <tr key={row.source} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.source}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#EA580C]">
                          {row.preset}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">{row.outcome}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 3: Pre-Scan Photo Checklist */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Getting Crisp Output From a Handwritten to Text Converter Free Online
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Clean camera input cuts down proofreading time after you convert{' '}
              <strong className="font-medium text-[#111827]">handwritten to text</strong>. Keep
              these three capture habits in mind:
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Contrast className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Even Side Lighting
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Avoid overhead phone shadows across lined paper. Natural daylight near a window
                  helps our{' '}
                  <strong className="font-medium text-[#111827]">
                    Handwriting to text AI scanner tool
                  </strong>{' '}
                  separate light blue pen strokes from ruled lines.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Overhead Flat Angle
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Hold the lens parallel to the sheet rather than at a steep tilt so margin words
                  stay sharp for the{' '}
                  <strong className="font-medium text-[#111827]">
                    AI handwriting to text converter
                  </strong>
                  .
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Crop className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Tight Page Framing
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Crop out background desks or keyboard edges before running this{' '}
                  <strong className="font-medium text-[#111827]">
                    Handwritten to text converter free online
                  </strong>{' '}
                  so every pixel focuses on your writing.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Common Questions About Digitizing Handwritten Notes
            </h2>
            <div className="mt-5 space-y-4">
              {ENGLISH_OCR_FAQS.map((faq) => (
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

          {/* Footer Category Box: /ocr, /ocr/hindi-handwriting-to-text, and /tools/image-to-code */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Explore Our OCR Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Return to the OCR archive hub, switch to Devanagari handwritten recognition, or
              convert UI screenshots into frontend markup.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/ocr/hindi-handwriting-to-text"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>hindi handwriting to text</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/tools/image-to-code"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image to Code AI Converter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/tools/gemini-image-to-prompt"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image to Prompt Generator</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/ocr"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>OCR Tools Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
