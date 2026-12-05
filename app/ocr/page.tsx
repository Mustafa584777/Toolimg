import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Languages,
  PenLine,
  ShieldCheck,
} from 'lucide-react';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'AI Handwriting OCR Tools Archive — English & Hindi OCR | toolimg.online',
  description:
    'Browse the toolimg.online OCR archive to convert English, cursive, and Hindi Devanagari handwritten notes into clean, editable digital text online for free.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://toolimg.online/ocr',
  },
  openGraph: {
    url: 'https://toolimg.online/ocr',
    title: 'AI Handwriting OCR Tools Archive | toolimg.online',
    description:
      'Choose between our English Handwriting to Text Converter Online Free and Hindi Handwriting to Text OCR tools.',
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
          <span>Back to toolimg.online Homepage</span>
        </Link>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              AI Handwriting <span className="text-orange-gradient">OCR Archive</span>
            </h1>
            <p className="mt-2 max-w-2xl text-base text-[#6B7280]">
              Dedicated optical character recognition utilities for handwritten notebooks,
              whiteboard photos, receipts, and Devanagari Hindi scripts—free online with zero
              sign-ups.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>2 Specialized OCR Engines</span>
          </span>
        </div>

        {/* Both Handwriting to Text Tools */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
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
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                Optimized for English cursive, print notebooks, classroom whiteboards, and
                handwritten forms. Includes scan-source presets and instant paragraph line-wrap
                cleanup.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#4B5563]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>Notebook, Whiteboard &amp; Forms scan presets</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>1-click paragraph line-wrap merger &amp; .TXT export</span>
                </li>
              </ul>
            </div>

            <div className="mt-5 border-t border-[#F3F4F6] pt-4">
              <Link
                href="/ocr/handwriting-to-text"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C] hover:text-[#C2410C]"
              >
                <span>Open handwriting to text converter online free</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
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
                  Hindi Handwriting to Text
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                Specialized Devanagari script recognition for handwritten Hindi notes, UPSC/SSC
                study registers, and letters—with optional English translation, Hinglish mode,
                and direct Word <code className="font-mono text-xs">.DOC</code> export.
              </p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#4B5563]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>Devanagari matra, conjunct &amp; shirorekha preservation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#059669]" aria-hidden="true" />
                  <span>Direct Microsoft Word (.DOC) &amp; English translation export</span>
                </li>
              </ul>
            </div>

            <div className="mt-5 border-t border-[#F3F4F6] pt-4">
              <Link
                href="/tools/hindi-handwriting-to-text"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C] hover:text-[#C2410C]"
              >
                <span>Open hindi handwriting to text tool</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>

        {/* Silo Back-to-Homepage Section */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F3F4F6] bg-white p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
              Looking for Compression, Format Converters, or EXIF Tools?
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Return to the main toolimg.online homepage to explore all browser-based image utilities.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED] hover:text-[#EA580C]"
          >
            <span>Go to toolimg.online Homepage</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
