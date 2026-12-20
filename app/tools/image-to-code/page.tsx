import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Code2, Eye, LayoutGrid } from 'lucide-react';
import { resolveCreatorToolBySlug } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/tools/image-to-code';

const IMAGE_TO_CODE_FAQS = [
  {
    question:
      'How does this image to code ai converter turn screenshots into clean markup?',
    answer:
      'Our visual layout engine combines UI text OCR with spatial container analysis to detect cards, navigation bars, buttons, spacing ratios, and color tokens—generating responsive HTML, React JSX, or Tailwind CSS markup in seconds.',
  },
  {
    question:
      'Which frontend output frameworks are supported by the image to code ai converter?',
    answer:
      'You can switch between HTML + Tailwind CSS, React JSX + Tailwind CSS, and pure standalone HTML + CSS right above the upload zone before running conversion.',
  },
  {
    question:
      'Can I preview the generated HTML layout before downloading or copying it?',
    answer:
      'Yes. For HTML + Tailwind CSS and Vanilla HTML + CSS outputs, toggle between Code and Preview directly inside the result toolbar to inspect the rendered layout in a sandboxed frame.',
  },
  {
    question:
      'Does it work on hand-drawn UI wireframes as well as Figma or browser screenshots?',
    answer:
      'Yes. Upload crisp desktop/mobile screenshots, Figma frame exports, or clear whiteboard/paper UI sketches to generate structured frontend starter code without manual boilerplate.',
  },
  {
    question:
      'Is this image to code ai converter free to use without sign-ups or watermarks?',
    answer:
      'Yes. You can paste screenshots with Ctrl+V, test the built-in UI sample, copy production-ready code, or export a clean .HTML file completely free with zero account walls.',
  },
];

const imageToCodeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Image to Code AI Converter — toolimg.online',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free image to code ai converter in our OCR category that turns UI screenshots, Figma mockups, and wireframes into responsive HTML, React JSX, and Tailwind CSS.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: IMAGE_TO_CODE_FAQS.map((item) => ({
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
  title: 'Image to Code AI Converter — Screenshot to HTML & Tailwind',
  description:
    'Turn any UI screenshot, Figma design, or wireframe into clean HTML, React JSX & Tailwind CSS with live sandboxed preview. 100% free, no signup required.',
  keywords: [
    'image to code ai converter',
    'image to html tailwind css',
    'screenshot to code online free',
    'ui screenshot to react jsx',
    'wireframe to html code generator',
    'ai frontend code from image',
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
    title: 'Image to Code AI Converter — Screenshot to HTML & Tailwind',
    description:
      'Turn any UI screenshot, Figma design, or wireframe into clean HTML, React JSX & Tailwind CSS with live sandboxed preview. 100% free, no signup required.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image to Code AI Converter — Screenshot to HTML & Tailwind',
    description:
      'Turn screenshots and UI mockups into clean HTML, React JSX, and Tailwind CSS code instantly.',
  },
};

const CODE_STACK_COMPARISON = [
  {
    stack: 'HTML + Tailwind CSS',
    bestFor: 'Landing page blocks, hero sections, pricing cards & rapid prototypes',
    previewSupport: 'Live Sandboxed Preview + .HTML Export',
  },
  {
    stack: 'React JSX + Tailwind',
    bestFor: 'Next.js, Vite & React component libraries using utility classes',
    previewSupport: 'Clean Copy-Ready Component Markup',
  },
  {
    stack: 'Vanilla HTML + CSS',
    bestFor: 'Standalone widgets, email-ready layouts & dependency-free embeds',
    previewSupport: 'Live Sandboxed Preview + .HTML Export',
  },
];

export default function ImageToCodePage() {
  const tool = resolveCreatorToolBySlug('image-to-code');
  if (!tool) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(imageToCodeStructuredData),
        }}
      />

      <CreatorToolWorkspace tool={tool} />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/* Editorial Section 1 */}
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Convert UI Screenshots &amp; Wireframes With Our{' '}
              <span className="text-orange-gradient">
                Image to Code AI Converter
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Rebuilding a landing page card, dashboard widget, or pricing table
              from a static mockup by hand slows down frontend shipping. Our{' '}
              <strong className="font-semibold text-[#111827]">
                image to code ai converter
              </strong>{' '}
              combines visual OCR text extraction with layout geometry detection
              to translate screenshots, Figma exports, and hand-drawn UI
              wireframes into clean, readable markup within seconds.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Instead of bloated absolute positioning, the converter reads
              hierarchy—headers, flex/grid rows, badges, buttons, and spacing—so
              you get maintainable{' '}
              <strong className="font-semibold text-[#111827]">
                HTML, React JSX, and Tailwind CSS
              </strong>{' '}
              code you can paste straight into your codebase without an account
              or paywall.
            </p>
          </section>

          {/* Section 2: Stack Comparison Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Choose Your Output Format in the Image to Code AI Converter
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Select the stack above the dropzone before scanning your UI image
              so classes, tags, and styling match your project setup.
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Target Code Stack</th>
                      <th className="px-5 py-3.5">Best Use Case</th>
                      <th className="px-5 py-3.5">Output &amp; Preview</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {CODE_STACK_COMPARISON.map((row) => (
                      <tr key={row.stack} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#EA580C]">
                          {row.stack}
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#111827]">
                          {row.bestFor}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.previewSupport}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 3: 3-Card Best Practices Grid */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Tips for Pixel-Accurate Screenshot to Code Results
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              A clean input screenshot helps the{' '}
              <strong className="font-medium text-[#111827]">
                image to code ai converter
              </strong>{' '}
              detect typography scale, padding, and color contrast accurately:
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Crop Tight to the Component
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Capture a specific section, pricing table, or card rather than
                  an entire 5-fold webpage so grid columns and button alignments
                  stay razor-sharp.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Paste Directly With Ctrl + V
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Copy a frame directly from Figma, Snipping Tool, or macOS
                  Screenshot and press Ctrl+V on this page to skip saving files
                  to disk first.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Verify With Live Preview
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Switch to the Preview tab right above the generated output to
                  visually compare your rendered HTML layout before exporting.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions About Image to Code Conversion
            </h2>
            <div className="mt-5 space-y-4">
              {IMAGE_TO_CODE_FAQS.map((faq) => (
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

          {/* Related OCR Category Tools */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Explore More Tools in the OCR Category
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Browse our full OCR archive or extract handwritten English and
              Devanagari Hindi notes into editable text.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/ocr"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>OCR Tools Archive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/ocr/handwriting-to-text"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Handwriting to Text OCR</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/ocr/hindi-handwriting-to-text"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Hindi Handwriting to Text</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/tools/gemini-image-to-prompt"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image to Prompt Generator</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
