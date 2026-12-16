import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  BookOpenCheck,
  FileCheck2,
  Languages,
  Type,
} from 'lucide-react';
import { resolveCreatorToolBySlug } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';
import { HindiToolComparisonAndChangelog } from '@/components/HindiToolComparisonAndChangelog';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/ocr/hindi-handwriting-to-text';
const HINDI_ALTERNATE_URL =
  'https://toolimg.online/ocr/hindi-handwriting-to-text/hi';

const HINDI_OCR_FAQS = [
  {
    question:
      'Why does standard OCR fail on handwritten Devanagari and how does hindi handwriting ocr solve it?',
    answer:
      'Legacy optical readers slice letters vertically, which breaks when the continuous top shirorekha bar joins handwritten Hindi characters together. Our hindi handwriting ocr reads full Devanagari word contours, keeping vowel matras, anusvara dots, and half-letters accurate when you Convert handwritten notes to editable text.',
  },
  {
    question:
      'How can I translate writing to text into English from a Hindi notebook photo?',
    answer:
      'Select the "Hindi + English Translation" mode above the upload area before clicking Extract Hindi Text. The tool transcribes your original hindi handwriting to text first and places a clear English translation right below a divider.',
  },
  {
    question:
      'How does the handwriting to word converter online (.DOC) export work?',
    answer:
      'Once your Devanagari notes are extracted, click Download .DOC (Word). It packages the Unicode text inside a UTF-8 Microsoft Word compatible document styled for Noto Sans Devanagari and Mangal so paragraphs open cleanly without scrambled symbols.',
  },
  {
    question:
      'Can handwriting to text hindi recognize mixed English technical terms inside coaching notes?',
    answer:
      'Yes. Students preparing for UPSC, SSC, or university exams often mix Hindi sentences with English dates, formulas, and proper nouns. Both scripts are preserved inline cleanly.',
  },
  {
    question:
      'What if my handwritten notes are purely in English instead of Hindi?',
    answer:
      'For English cursive, classroom whiteboards, or Latin-script documents, use the dedicated English handwriting to text converter linked at the bottom of this page.',
  },
];

const DEVANAGARI_ELEMENTS = [
  {
    element: 'Shirorekha (शिरोरेखा)',
    detail:
      'Detects word boundaries even when horizontal top bars connect quickly across fast handwritten lines.',
  },
  {
    element: 'Matras (ा, ि, ी, ु, ू, े, ै, ो, ौ)',
    detail:
      'Separates curved upper and lower vowel hooks from neighboring consonants so words stay grammatically intact.',
  },
  {
    element: 'Samyuktakshar (क्ष, त्र, ज्ञ, प्र)',
    detail:
      'Accurately reconstructs handwritten half-consonants and conjunct ligatures into valid Unicode sequences.',
  },
  {
    element: 'Anusvara, Chandrabindu & Viram (ं, ँ, ।)',
    detail:
      'Preserves nasal marks and traditional Hindi purna viram sentence stops for clean handwriting to text hindi.',
  },
];

const EXAM_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Capture Handwritten Coaching Registers & Essays',
    body: 'Photograph handwritten Hindi class notes, editorial summaries, or practice answers and upload them to Convert handwritten notes to editable text without manual typing.',
  },
  {
    step: '02',
    title: 'Pick Hindi Unicode, English Translation, or Hinglish',
    body: 'Keep pure Devanagari for Hindi-medium revision, or switch modes to translate writing to text into English or Romanized Hinglish for bilingual study groups.',
  },
  {
    step: '03',
    title: 'Save Directly via Handwriting to Word Converter Online Export',
    body: 'Download a UTF-8 .DOC file for Microsoft Word and Google Docs—or copy Unicode Devanagari straight into Notion, Anki flashcards, or WhatsApp.',
  },
];

const hindiStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Hindi Handwriting to Text (Hindi Handwriting OCR) — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Devanagari hindi handwriting ocr that lets you Convert handwritten notes to editable text, translate writing to text into English, and export Word .DOC files.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: HINDI_OCR_FAQS.map((item) => ({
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
    'Hindi Handwriting to Text (Hindi Handwriting OCR) — Convert Handwritten Notes to Editable Text',
  description:
    'Use our free hindi handwriting ocr to Convert handwritten notes to editable text, translate writing to text in English, and export handwriting to text hindi via a clean handwriting to word converter online.',
  keywords: [
    'Convert handwritten notes to editable text',
    'translate writing to text',
    'hindi handwriting ocr',
    'handwriting to text hindi',
    'hindi handwriting to text',
    'handwriting to word converter online',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: CANONICAL_URL,
    languages: {
      en: CANONICAL_URL,
      hi: HINDI_ALTERNATE_URL,
      'x-default': CANONICAL_URL,
    },
  },
  openGraph: {
    type: 'website',
    url: CANONICAL_URL,
    title: 'Hindi Handwriting to Text (Hindi Handwriting OCR) | toolimg.online',
    description:
      'Convert handwritten notes to editable text in Devanagari script, translate writing to text, and export Word .DOC files online.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hindi Handwriting to Text (Hindi Handwriting OCR)',
    description:
      'Convert handwritten Hindi notes to editable Unicode text, translate to English, and download Word .DOC online.',
  },
};

export default function HindiHandwritingToTextOcrPage() {
  const tool = resolveCreatorToolBySlug('hindi-handwriting-to-text');
  if (!tool) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hindiStructuredData) }}
      />

      <CreatorToolWorkspace tool={tool} />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/* Section 1: Devanagari Script Mechanics + Clean White Editorial Infographic */}
          <section className="space-y-6">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                  Built for{' '}
                  <span className="text-orange-gradient">Devanagari Script Mechanics</span>{' '}
                  &amp; Hindi Handwriting OCR
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  Digitizing Devanagari penmanship is completely different from scanning Latin
                  alphabets. Words hang from a continuous top shirorekha bar, vowels attach above and
                  below consonants as matras, and fast cursive writers often blend conjunct letters
                  together. Purpose-built{' '}
                  <strong className="font-semibold text-[#111827]">
                    hindi handwriting ocr
                  </strong>{' '}
                  recognizes these structural rules so your{' '}
                  <strong className="font-semibold text-[#111827]">
                    hindi handwriting to text
                  </strong>{' '}
                  output stays readable without broken symbols.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white p-3 lg:col-span-5">
                <Image
                  src="/assets/images/illus_devanagari_script_1797396536007.jpg"
                  alt="Illustration of fountain pen nib and magnifying glass scanning ink strokes"
                  width={800}
                  height={600}
                  referrerPolicy="no-referrer"
                  className="h-auto w-full rounded-xl bg-white object-contain"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DEVANAGARI_ELEMENTS.map((item) => (
                <div
                  key={item.element}
                  className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#111827]">
                    <Type className="h-4 w-4 shrink-0 text-[#EA580C]" aria-hidden="true" />
                    <span>{item.element}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#6B7280] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Vertical Workflow + Google Editorial Student Illustration */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
                  How Students &amp; Writers Convert Handwritten Notes to Editable Text
                </h2>
                <p className="mt-1 text-sm text-[#6B7280]">
                  Turn physical coaching registers, drafts, and bilingual pages into clean digital
                  Unicode text or Microsoft Word documents in three quick stages.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C]">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                <span>Exam &amp; Study Ready</span>
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white p-3 lg:col-span-5">
                <Image
                  src="/assets/images/illus_student_workflow_1797396536863.jpg"
                  alt="Editorial illustration of students capturing handwritten notebook pages and reviewing digital notes"
                  width={960}
                  height={540}
                  referrerPolicy="no-referrer"
                  className="h-auto w-full rounded-xl bg-white object-contain"
                />
              </div>

              <ol className="space-y-4 lg:col-span-7">
                {EXAM_WORKFLOW_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="card-orange-sheen flex flex-col gap-3 rounded-2xl border border-[#E5E7EB] p-5 sm:flex-row sm:items-start sm:gap-5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] font-mono text-xs font-bold text-[#EA580C]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#6B7280]">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Section 3: Unicode .DOC Export vs Legacy Fonts + Export Infographic */}
          <section className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-6 lg:grid-cols-12 sm:p-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#EA580C] shadow-2xs">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                  Unicode Output vs. Legacy Font Breakage
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  Old desktop converters spit out Kruti Dev or Chanakya ASCII codes that turn into
                  gibberish boxes when pasted into mobile apps or modern Word documents. As a
                  modern{' '}
                  <strong className="font-medium text-[#111827]">
                    handwriting to word converter online
                  </strong>
                  , our workspace generates universal UTF-8 Unicode Devanagari and builds a ready
                  <code className="mx-1 font-mono text-xs text-[#111827]">.DOC</code> file.
                </p>
              </div>

              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#EA580C] shadow-2xs">
                  <Languages className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                  Translate Writing to Text Without Extra Apps
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  Switching between a Hindi scanner and a separate translator doubles your copy-paste
                  work. Toggle the Devanagari mode strip above the dropzone to{' '}
                  <strong className="font-medium text-[#111827]">
                    translate writing to text
                  </strong>{' '}
                  into English or Romanized Hinglish alongside your{' '}
                  <strong className="font-medium text-[#111827]">
                    handwriting to text hindi
                  </strong>{' '}
                  transcript.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white p-3 lg:col-span-5">
              <Image
                src="/assets/images/illus_export_share_1797396536750.jpg"
                alt="Editorial vector illustration showing clean document sheets, audio waves, and export folders"
                width={800}
                height={600}
                referrerPolicy="no-referrer"
                className="h-auto w-full rounded-xl bg-white object-contain"
              />
            </div>
          </section>

          {/* Competitor Comparison Table + Feature Changelog */}
          <HindiToolComparisonAndChangelog locale="en" />

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Devanagari &amp; Hindi OCR
            </h2>
            <div className="mt-5 space-y-4">
              {HINDI_OCR_FAQS.map((faq) => (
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

          {/* Footer Category Box: /ocr, /ocr/handwriting-to-text, and /tools/image-to-code */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Continue Within the OCR Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Switch to our English cursive scanner, convert UI screenshots to markup, or browse
              the complete OCR category archive.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/ocr/hindi-handwriting-to-text/hi"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>Hindi Version (हिन्दी संस्करण)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/ocr/handwriting-to-text"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>handwriting to text converter online free</span>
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
