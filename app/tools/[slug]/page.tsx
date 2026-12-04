import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { ArrowRight, CheckCircle2, FileText, Languages, Sparkles } from 'lucide-react';
import { CREATOR_TOOLS, resolveCreatorToolBySlug } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';

interface CreatorToolPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

const HINDI_OCR_FAQS = [
  {
    question: 'How do I convert handwritten notes to editable text in Hindi?',
    answer:
      'Upload or paste a clear photo of your handwritten Hindi notebook or letter into our hindi handwriting ocr tool and click Extract Text. You will receive clean Unicode Devanagari text ready to edit, copy, or download.',
  },
  {
    question: 'Can this hindi handwriting to text tool also translate writing to text in English?',
    answer:
      'Yes. Simply tick the "Also include English translation below Hindi text" option before running extraction to translate writing to text into English alongside the original Hindi script.',
  },
  {
    question: 'Can I use this as a handwriting to word converter online for Hindi documents?',
    answer:
      'Yes. Once extracted, click Copy Output and paste directly into Microsoft Word, Google Docs, or Notepad—acting as a fast handwriting to word converter online for Devanagari scripts.',
  },
  {
    question: 'Does handwriting to text hindi work with matras, conjunct characters, and mixed English terms?',
    answer:
      'Yes. Our vision OCR accurately preserves Hindi matras (ा, ि, ी, ु, ू, े, ै, ो, ौ), half-letters (संयुक्ताक्षर), punctuation (।), and mixed English terms commonly written inside Hindi class notes.',
  },
];

export function generateStaticParams() {
  return CREATOR_TOOLS.filter((t) => t.slug !== 'handwriting-to-text')
    .slice(0, 24)
    .map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: CreatorToolPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === 'handwriting-to-text') {
    permanentRedirect('/ocr/handwriting-to-text');
  }

  const tool = resolveCreatorToolBySlug(slug);
  if (!tool) {
    return { title: 'Tool Not Found | toolimg.online' };
  }

  const canonicalUrl = `https://toolimg.online${tool.href}`;

  if (tool.slug === 'hindi-handwriting-to-text') {
    return {
      title:
        'Hindi Handwriting to Text (Hindi Handwriting OCR) — Convert Handwritten Notes to Editable Text',
      description:
        'Free hindi handwriting ocr tool to convert handwritten notes to editable text, translate writing to text in English, and use as a fast handwriting to text hindi and handwriting to word converter online.',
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
      alternates: { canonical: canonicalUrl },
      openGraph: {
        type: 'website',
        url: canonicalUrl,
        title:
          'Hindi Handwriting to Text (Hindi Handwriting OCR) | toolimg.online',
        description:
          'Convert handwritten notes to editable text with free hindi handwriting ocr and optional English translation.',
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Hindi Handwriting to Text (Hindi Handwriting OCR)',
        description:
          'Convert Hindi handwritten notes to editable text and translate writing to text online free.',
      },
    };
  }

  return {
    title: tool.metaTitle,
    description: tool.description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      url: canonicalUrl,
      title: tool.metaTitle,
      description: tool.description,
    },
  };
}

export default async function CreatorToolPage({ params }: CreatorToolPageProps) {
  const { slug } = await params;

  if (slug === 'handwriting-to-text') {
    permanentRedirect('/ocr/handwriting-to-text');
  }

  const tool = resolveCreatorToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  if (tool.slug === 'hindi-handwriting-to-text') {
    const hindiStructuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SoftwareApplication',
          '@id': 'https://toolimg.online/tools/hindi-handwriting-to-text#software',
          name: 'Hindi Handwriting to Text (Hindi Handwriting OCR) — toolimg.online',
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          url: 'https://toolimg.online/tools/hindi-handwriting-to-text',
          description:
            'Convert handwritten notes to editable text in Devanagari with free hindi handwriting ocr, translate writing to text, and copy cleanly like a handwriting to word converter online.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://toolimg.online/tools/hindi-handwriting-to-text#faq',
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

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hindiStructuredData) }}
        />

        <CreatorToolWorkspace tool={tool} />

        <article className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6">
            <section className="space-y-4">
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                Accurate{' '}
                <span className="text-orange-gradient">Hindi Handwriting OCR</span>{' '}
                to Convert Handwritten Notes to Editable Text
              </h2>
              <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                Digitizing Hindi notebooks, exam preparation sheets, or handwritten letters
                manually takes huge effort. Our{' '}
                <strong className="font-semibold text-[#111827]">
                  hindi handwriting to text
                </strong>{' '}
                engine lets you{' '}
                <strong className="font-semibold text-[#111827]">
                  Convert handwritten notes to editable text
                </strong>{' '}
                instantly using Unicode Devanagari output. Designed specifically for{' '}
                <strong className="font-semibold text-[#111827]">
                  hindi handwriting ocr
                </strong>
                , it recognizes matras, conjunct consonants, and paragraph structure cleanly.
              </p>
            </section>

            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Languages className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                  Translate Writing to Text in One Click
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  Need an English summary alongside your Devanagari transcription? Enable the
                  translation checkbox to{' '}
                  <strong className="font-medium text-[#111827]">
                    translate writing to text
                  </strong>{' '}
                  automatically—making it effortless to share{' '}
                  <strong className="font-medium text-[#111827]">
                    handwriting to text hindi
                  </strong>{' '}
                  with multilingual teams.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                  Fast Handwriting to Word Converter Online Workflow
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  Standard legacy fonts break when pasted into documents. Our Unicode{' '}
                  <strong className="font-medium text-[#111827]">
                    handwriting to word converter online
                  </strong>{' '}
                  workflow lets you copy crisp Devanagari text straight into Microsoft Word,
                  Google Docs, or WhatsApp without garbled characters.
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-[#F3F4F6] bg-[#FAFAFA] p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                Benefits of Our Hindi Handwriting to Text Tool
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-[#4B5563] sm:grid-cols-2">
                {[
                  'Preserves Hindi Unicode Devanagari characters and line breaks cleanly.',
                  'Optional English translation directly below the extracted Hindi text.',
                  'Works as an instant handwriting to word converter online via copy or .txt export.',
                  'No sign-ups, watermarks, or daily caps on desktop or mobile browsers.',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
                Hindi Handwriting OCR — Frequently Asked Questions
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

            {/* Reverse-Silo Navigation CTA: ONLY Homepage + /ocr/handwriting-to-text */}
            <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                Explore Related OCR Pages
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Switch to our English Handwriting to Text OCR tool or return to the homepage.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/ocr/handwriting-to-text"
                  className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Handwriting to Text Converter Online Free</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
                >
                  <span>Back to Homepage</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>
          </div>
        </article>
      </>
    );
  }

  return (
    <>
      <CreatorToolWorkspace tool={tool} />
      <section className="border-t border-[#F3F4F6] bg-white py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
            About {tool.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#6B7280]">
            {tool.description} Built by toolimg.online for instant browser-based
            workflows with clean output, zero watermarks, and no account
            required.
          </p>
        </div>
      </section>
    </>
  );
}
