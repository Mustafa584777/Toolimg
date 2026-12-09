import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Camera, Layers, Sparkles } from 'lucide-react';
import { resolveCreatorToolBySlug } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/tools/gemini-image-to-prompt';

const IMAGE_TO_PROMPT_FAQS = [
  {
    question:
      'How does this image to prompt generator reverse-engineer an uploaded picture?',
    answer:
      'Our visual OCR and scene analysis engine reads embedded text, subject anatomy, lighting direction, camera focal length, color grading, and composition style from your image, then compiles a structured text prompt ready to copy.',
  },
  {
    question:
      'Which AI generators work with prompts created by the image to prompt generator?',
    answer:
      'You can switch between four preset styles above the dropzone: Midjourney / Flux descriptive prose, Stable Diffusion weighted keyword tags, AI Video Prompt motion cues (Sora, Runway, Kling), and structured JSON schema.',
  },
  {
    question:
      'Can it detect text, typography, and graphic design styles inside an image?',
    answer:
      'Yes. Because it runs on our visual OCR pipeline, the analyzer captures visible lettering, badge labels, UI/poster layout hierarchy, and artistic rendering medium alongside scene details.',
  },
  {
    question:
      'Do I need an account or paid credits to convert a photo to a prompt?',
    answer:
      'No. You can upload PNG, JPG, or WebP images, paste directly with Ctrl+V, or run the built-in sample without signing up, hitting daily paywalls, or installing software.',
  },
  {
    question:
      'How do I export a structured JSON description instead of plain descriptive text?',
    answer:
      'Select JSON Schema in the style selector strip right above the upload zone before clicking Generate Prompt, then copy the formatted JSON or save it as a .TXT file.',
  },
];

const imageToPromptStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Image to Prompt Generator — toolimg.online',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Free image to prompt generator in our OCR category that turns photos, digital art, and screenshots into Midjourney, Flux, Stable Diffusion, AI video, and structured JSON prompts.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: IMAGE_TO_PROMPT_FAQS.map((item) => ({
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
  title: 'Image to Prompt Generator | Free AI Photo to Prompt Converter',
  description:
    'Use our free image to prompt generator to turn any photo, artwork, or screenshot into detailed Midjourney, Flux, Stable Diffusion, AI video, or JSON prompts online.',
  keywords: [
    'image to prompt generator',
    'image to prompt ai free',
    'photo to prompt converter',
    'image to midjourney prompt',
    'stable diffusion prompt from image',
    'image to json prompt',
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
    title: 'Image to Prompt Generator | Free AI Photo to Prompt Converter',
    description:
      'Reverse-engineer photos, illustrations, and screenshots into Midjourney, Flux, Stable Diffusion, video, and JSON prompts with our free image to prompt generator.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Image to Prompt Generator',
    description:
      'Extract detailed Midjourney, Flux, Stable Diffusion, AI video, and JSON prompts from any image in seconds.',
  },
};

const PROMPT_STYLE_COMPARISON = [
  {
    style: 'Midjourney / Flux',
    bestFor: 'Natural-language creative prompts for Flux.1, Midjourney v6 & Ideogram',
    outputFormat: 'Rich sentence structure covering subject, lighting, lens & mood',
  },
  {
    style: 'Stable Diffusion Tags',
    bestFor: 'Comma-separated booru/descriptive tokens for SDXL & ComfyUI workflows',
    outputFormat: 'Ordered keyword tags with quality, lighting & composition descriptors',
  },
  {
    style: 'AI Video Prompt',
    bestFor: 'Image-to-video keyframes for Runway Gen-3, Kling, Luma & Veo',
    outputFormat: 'Scene description plus natural camera motion and atmosphere cues',
  },
  {
    style: 'JSON Schema',
    bestFor: 'Programmatic pipelines, dataset labeling & structured visual OCR metadata',
    outputFormat: 'Clean key-value JSON separating subject, colors, text & environment',
  },
];

export default function ImageToPromptPage() {
  const tool = resolveCreatorToolBySlug('gemini-image-to-prompt');
  if (!tool) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(imageToPromptStructuredData),
        }}
      />

      <CreatorToolWorkspace tool={tool} />

      <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/* Editorial Section 1 */}
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Turn Any Reference Photo Into Precise AI Instructions With Our{' '}
              <span className="text-orange-gradient">
                Image to Prompt Generator
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Describing complex lighting, camera angles, typography, and
              textures from scratch takes trial and error. Our{' '}
              <strong className="font-semibold text-[#111827]">
                image to prompt generator
              </strong>{' '}
              inspects every visual layer—subject pose, focal depth, color
              palette, rendering medium, and embedded text via visual OCR—and
              produces crisp, reusable prompts tailored to your target model.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Whether you are replicating the look of a studio product shot in
              Flux, extracting weighted tags for Stable Diffusion, planning camera
              motion for AI video, or parsing structured metadata via{' '}
              <strong className="font-semibold text-[#111827]">
                JSON Schema
              </strong>
              , you can generate and copy clean output in a single browser tab
              with zero logins.
            </p>
          </section>

          {/* Section 2: Prompt Style Matrix */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Pick the Right Output Style in the Image to Prompt Generator
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Choose one of the four prompt formats right above the upload zone
              to match your generator or automation pipeline.
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Prompt Mode</th>
                      <th className="px-5 py-3.5">Best For</th>
                      <th className="px-5 py-3.5">Structure Generated</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {PROMPT_STYLE_COMPARISON.map((row) => (
                      <tr key={row.style} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#EA580C]">
                          {row.style}
                        </td>
                        <td className="px-5 py-3.5 font-medium text-[#111827]">
                          {row.bestFor}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.outputFormat}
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
              Getting Cleaner Prompts From Reference Images
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              A few smart habits help our{' '}
              <strong className="font-medium text-[#111827]">
                image to prompt generator
              </strong>{' '}
              capture subtle aesthetic details cleanly:
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Use Uncropped Clean Frames
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Remove browser toolbars or phone status bars before pasting
                  with Ctrl+V so framing and camera-angle detection stays focused
                  solely on the artwork.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Re-Run Across Multiple Modes
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Your image stays loaded after each run—toggle from Midjourney
                  to JSON Schema or AI Video Prompt to reuse the same reference
                  across formats.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Edit Inline Before Exporting
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Tweak lighting words, swap subject attributes, or refine color
                  notes directly inside the output editor before copying or saving
                  as a .TXT file.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Frequently Asked Questions About Image to Prompt Extraction
            </h2>
            <div className="mt-5 space-y-4">
              {IMAGE_TO_PROMPT_FAQS.map((faq) => (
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
              Browse our full OCR archive, extract English or Devanagari Hindi
              handwritten notes, or convert UI screenshots into clean markup.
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
                href="/tools/image-to-code"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>Image to Code AI Converter</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
