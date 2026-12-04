import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Languages, PenLine, ShieldCheck } from 'lucide-react';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'AI Handwriting OCR Tools — Handwriting to Text Online Free | toolimg.online',
  description:
    'Free online AI handwriting OCR tools to convert English and Hindi handwritten notes into clean, editable digital text.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://toolimg.online/ocr',
  },
  openGraph: {
    url: 'https://toolimg.online/ocr',
    title: 'AI Handwriting OCR Tools | toolimg.online',
    description:
      'Convert English and Hindi handwritten notes into editable text online for free.',
  },
};

export default function OcrSiloPage() {
  return (
    <section className="hero-orange-glow py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280] hover:text-[#EA580C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to toolimg.online Hub</span>
        </Link>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              AI Handwriting <span className="text-orange-gradient">OCR Tools</span>
            </h1>
            <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
              Convert handwritten notebooks, cursive letters, and Devanagari notes into clean,
              editable text online for free.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Free Online OCR</span>
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <article className="card-orange-sheen group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] p-6 shadow-[0_1px_3px_rgba(17,24,39,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#FDBA74] hover:shadow-[0_12px_28px_-10px_rgba(234,88,12,0.14)]">
            <div>
              <div className="flex items-start justify-between">
                <Link
                  href="/ocr/handwriting-to-text"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF7ED] text-[#EA580C]"
                >
                  <PenLine className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/ocr/handwriting-to-text"
                  aria-label="Open Handwriting to Text Converter Online Free"
                  className="p-1.5 text-[#9CA3AF] group-hover:text-[#EA580C]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                <Link href="/ocr/handwriting-to-text" className="hover:text-[#EA580C]">
                  Handwriting to Text Converter Online Free
                </Link>
              </h2>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Turn cursive or print handwritten notes, classroom boards, and scans into editable
                text with our Handwriting to text AI free online scanner.
              </p>
            </div>
          </article>

          <article className="card-orange-sheen group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] p-6 shadow-[0_1px_3px_rgba(17,24,39,0.04)] transition-all hover:-translate-y-0.5 hover:border-[#FDBA74] hover:shadow-[0_12px_28px_-10px_rgba(234,88,12,0.14)]">
            <div>
              <div className="flex items-start justify-between">
                <Link
                  href="/tools/hindi-handwriting-to-text"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF7ED] text-[#EA580C]"
                >
                  <Languages className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/tools/hindi-handwriting-to-text"
                  aria-label="Open Hindi Handwriting to Text"
                  className="p-1.5 text-[#9CA3AF] group-hover:text-[#EA580C]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                <Link href="/tools/hindi-handwriting-to-text" className="hover:text-[#EA580C]">
                  Hindi Handwriting to Text (Hindi OCR)
                </Link>
              </h2>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Convert handwritten notes to editable text in Devanagari script with optional
                English translation and easy export to Word or Docs.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
