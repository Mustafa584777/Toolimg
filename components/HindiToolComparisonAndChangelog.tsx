import Image from 'next/image';
import { Check, History, Minus, Sparkles, Trophy } from 'lucide-react';

interface CompetitorRow {
  feature: string;
  toolimg: string;
  fastOcrAndToolghar: string;
  globalPaidTools: string;
}

const COMPARISON_ROWS_EN: CompetitorRow[] = [
  {
    feature: '100% Free Unlimited Use (No Login / Credits)',
    toolimg: 'Unlimited · Zero Signup',
    fastOcrAndToolghar: 'Daily Limits / Account Needed for PDF',
    globalPaidTools: '2–5 Free Trials Then Paid Plans',
  },
  {
    feature: 'Multi-Page Batch Upload & PDF Scanning',
    toolimg: 'Up to 5 Images Batch + Direct PDF OCR',
    fastOcrAndToolghar: 'Single Page or Paid PDF Tier',
    globalPaidTools: 'Paid Tier for Batch / Multi-Page',
  },
  {
    feature: 'Pre-Scan Rotate 90°, Crop & B&W Ink Filter',
    toolimg: 'Built-in Canvas Enhancer Before OCR',
    fastOcrAndToolghar: 'Missing on Most Free Pages',
    globalPaidTools: 'Basic Crop Only',
  },
  {
    feature: 'Live Camera Scan (Mobile + Desktop)',
    toolimg: '1-Click Live Camera & Rear Cam',
    fastOcrAndToolghar: 'File Upload Only on Most',
    globalPaidTools: 'Separate Mobile App Required',
  },
  {
    feature: 'Side-by-Side Split Proofreading View',
    toolimg: 'Zoomable Original Photo + Live Editor',
    fastOcrAndToolghar: 'Scroll Up/Down Manually',
    globalPaidTools: 'Included Only in Paid Plans',
  },
  {
    feature: 'Custom AI Instructions & Post-Scan AI Editing',
    toolimg: 'Pre-Scan Prompts + Post-Scan AI Edit & Undo',
    fastOcrAndToolghar: 'Raw Plain Text Only',
    globalPaidTools: 'No Interactive AI Refinement',
  },
  {
    feature: 'Devanagari + English Translation & Hinglish',
    toolimg: '3 Modes (Unicode, Translate, Hinglish)',
    fastOcrAndToolghar: 'Hindi Unicode Only',
    globalPaidTools: 'Extra Paid Translation Step',
  },
  {
    feature: 'Exports, Voice Read-Aloud & Scan History',
    toolimg: '.DOC, .PDF, .MD, .CSV, .TXT, WhatsApp & Voice',
    fastOcrAndToolghar: '.TXT or Copy Only',
    globalPaidTools: 'Watermarked or Paid Exports',
  },
];

const COMPARISON_ROWS_HI: CompetitorRow[] = [
  {
    feature: '100% Free Unlimited Use (No Login / Signup)',
    toolimg: 'Unlimited · Zero Login',
    fastOcrAndToolghar: 'Daily Credit Limit / PDF Me Login',
    globalPaidTools: 'Sirf 2–5 Free Scans, Fir Paid Plan',
  },
  {
    feature: 'Multi-Page Batch (5 Pages) & PDF Scan',
    toolimg: '5 Photos Saath + Direct PDF Support',
    fastOcrAndToolghar: 'Aksar 1 Page Ya Paid PDF Tier',
    globalPaidTools: 'Batch Upload Sirf Paid Plan Me',
  },
  {
    feature: 'Pre-Scan Rotate 90°, Crop & B&W Ink Filter',
    toolimg: 'Built-in Photo Enhancer Scan Se Pehle',
    fastOcrAndToolghar: 'Nahi Milta',
    globalPaidTools: 'Basic Crop Only',
  },
  {
    feature: 'Live Camera Scan (Phone + Laptop)',
    toolimg: '1-Click Camera Photo Scan Built-in',
    fastOcrAndToolghar: 'Sirf Gallery Upload',
    globalPaidTools: 'Alag App Install Karna Padta Hai',
  },
  {
    feature: 'Side-by-Side Split Proofreading View',
    toolimg: 'Zoomable Photo + Live Text Editor Saath',
    fastOcrAndToolghar: 'Upar-Neeche Scroll Karna Padta Hai',
    globalPaidTools: 'Paid Subscription Me Milta Hai',
  },
  {
    feature: 'Custom AI Instructions & AI Editing',
    toolimg: 'Custom Prompts + Post-Scan AI Edit & Undo',
    fastOcrAndToolghar: 'Sirf Plain OCR Output',
    globalPaidTools: 'AI Rewriting Support Nahi',
  },
  {
    feature: 'Hindi Unicode + English Translation + Hinglish',
    toolimg: 'Teeno Modes Ek Click Me Available',
    fastOcrAndToolghar: 'Sirf Hindi Output',
    globalPaidTools: 'Translation Alag Tool Me',
  },
  {
    feature: 'Exports, Hindi Audio Listen & History',
    toolimg: '.DOC, .PDF, .MD, .CSV, .TXT, WhatsApp & Audio',
    fastOcrAndToolghar: 'Sirf Copy Ya .TXT Download',
    globalPaidTools: 'Watermark Ya Paid Export',
  },
];

interface ChangelogHighlight {
  text: string;
  requestedBy: string;
}

interface ChangelogRelease {
  version: string;
  date: string;
  title: string;
  highlights: ChangelogHighlight[];
}

const CHANGELOG_ITEMS_EN: ChangelogRelease[] = [
  {
    version: 'v2.5 — Latest Release',
    date: 'December 2026',
    title: 'Natural Hindi Voice Narration, Live Pre-Scan Preview & Separate AI Edit Box',
    highlights: [
      {
        text: 'Upgraded Audio Listen / Sunein to natural Indian Hindi neural speech replacing robotic browser TTS.',
        requestedBy: 'Requested by Pooja Patel · Bhopal',
      },
      {
        text: 'Added auto-opening Pre-Scan Preview & Full-Screen Zoom Modal so users can inspect Rotate 90°, B&W Ink Filter & Trim Margins before OCR.',
        requestedBy: 'Requested by Neha Gupta · Lucknow',
      },
      {
        text: 'Separated AI-Edited Result into its own dedicated box with independent Copy, Audio & Download so Original Extracted Text stays intact.',
        requestedBy: 'Requested by Rohit Verma · Prayagraj',
      },
    ],
  },
  {
    version: 'v2.4',
    date: 'December 2026',
    title: 'Pro Multi-Page Workspace, Pre-Scan Enhancer & Split Proofreading',
    highlights: [
      {
        text: 'Added Multi-Page Batch Upload (up to 5 photos) + Direct PDF Document OCR.',
        requestedBy: 'Requested by Vikas Yadav · Delhi',
      },
      {
        text: 'Added Built-in Pre-Scan Image Toolkit: Rotate 90°, Auto-Crop Margins & B&W High-Contrast Ink Filter.',
        requestedBy: 'Suggested by Manish Kumar · Varanasi',
      },
      {
        text: 'Added Live Camera Capture (works with desktop webcams and rear smartphone cameras).',
        requestedBy: 'Requested by Ananya Singh · Kanpur',
      },
      {
        text: 'Added Side-by-Side Split View with 1.5x Zoom to proofread original handwriting next to Unicode text.',
        requestedBy: 'Suggested by Priya Sharma · Jaipur',
      },
      {
        text: 'Added Save .PDF, Markdown .MD, Table .CSV, WhatsApp 1-Click Share & Local Scan History Merge.',
        requestedBy: 'Requested by Deepak Joshi · Dehradun',
      },
    ],
  },
  {
    version: 'v2.3',
    date: 'December 2026',
    title: 'Custom AI Instructions, Interactive AI Editing & 24h Feature Requests',
    highlights: [
      {
        text: 'Launched Custom AI Instructions before extraction (bullet notes, spelling cleanup, exam summary).',
        requestedBy: 'Requested by Gaurav Chauhan · Agra',
      },
      {
        text: 'Added Post-Extraction AI Editor with Undo & quick 1-click refine chips (including Hindi → English & Table → CSV).',
        requestedBy: 'Requested by Saurabh Mishra · Indore',
      },
      {
        text: 'Added 24-Hour Community Feature Request Form turning daily user feedback directly into live updates.',
        requestedBy: 'Suggested by Kavita Meena · Kota',
      },
    ],
  },
  {
    version: 'v2.2',
    date: 'December 2026',
    title: 'Dedicated Conversational Hindi Edition (/hi) & Clean Word .DOC Export',
    highlights: [
      {
        text: 'Launched native Hindi edition at /ocr/hindi-handwriting-to-text/hi with bidirectional hreflang SEO.',
        requestedBy: 'Requested by Ashutosh Pandey · Ranchi',
      },
      {
        text: 'Added Unicode .DOC Word export compatible with Noto Sans Devanagari and Mangal without Kruti Dev breakage.',
        requestedBy: 'Requested by Ankit Tiwari · Patna',
      },
    ],
  },
];

const CHANGELOG_ITEMS_HI: ChangelogRelease[] = [
  {
    version: 'v2.5 — Latest Update',
    date: 'December 2026',
    title: 'Natural Hindi Voice, Pre-Scan Live Preview & Alag AI Edited Result Box',
    highlights: [
      {
        text: 'Robotic audio hata kar natural Indian Hindi neural voice (Listen / Sunein) add ki gayi.',
        requestedBy: 'Pooja Patel (Bhopal) ki request par',
      },
      {
        text: 'Rotate 90°, B&W Ink Filter ya Trim Margins apply karte hi Pre-Scan Preview & Full-Screen Zoom modal open hota hai taaki scan se pehle photo verify ho sake.',
        requestedBy: 'Neha Gupta (Lucknow) ki request par',
      },
      {
        text: 'AI editing ke result ke liye alag dedicated box banaya gaya taaki Original Extracted Text bhi saamne bana rahe.',
        requestedBy: 'Rohit Verma (Prayagraj) ki request par',
      },
    ],
  },
  {
    version: 'v2.4',
    date: 'December 2026',
    title: 'Multi-Page Batch, PDF OCR, Photo Enhancer & Side-by-Side Proofreading',
    highlights: [
      {
        text: 'Multi-Page Batch Upload (ek saath 5 photos) aur Direct PDF Scan feature add kiya gaya.',
        requestedBy: 'Vikas Yadav (Delhi) ki request par',
      },
      {
        text: 'Scan se pehle Rotate 90°, Border Crop aur B&W High-Contrast Ink Filter joda gaya taaki tirchhi ya dark photos bhi clean read hon.',
        requestedBy: 'Manish Kumar (Varanasi) ke suggestion par',
      },
      {
        text: 'Live Camera Scan button joda gaya (phone aur laptop dono ke camera se direct notebook scan karein).',
        requestedBy: 'Ananya Singh (Kanpur) ki request par',
      },
      {
        text: 'Side-by-Side Split View (1.5x Zoom ke saath) jisse original handwriting aur Hindi text aamne-saamne check kar sakte hain.',
        requestedBy: 'Priya Sharma (Jaipur) ke suggestion par',
      },
      {
        text: '.PDF Save, .MD, .CSV Table Export, WhatsApp 1-Click Share aur Local Scan History Combine feature live kiya gaya.',
        requestedBy: 'Deepak Joshi (Dehradun) ki request par',
      },
    ],
  },
  {
    version: 'v2.3',
    date: 'December 2026',
    title: 'Custom AI Instructions, AI Editing & 24-Hour Feature Request',
    highlights: [
      {
        text: 'Scan karne se pehle Custom AI Instructions dene ka option add kiya gaya.',
        requestedBy: 'Gaurav Chauhan (Agra) ki request par',
      },
      {
        text: 'Output aane ke baad AI Editing bar aur Undo button diya gaya (bullet points, summary, English translation, Table → CSV).',
        requestedBy: 'Saurabh Mishra (Indore) ki request par',
      },
      {
        text: 'Hindi User Reviews marquee aur 24-Hours Feature Request button add kiya gaya.',
        requestedBy: 'Kavita Meena (Kota) ke suggestion par',
      },
    ],
  },
  {
    version: 'v2.2',
    date: 'December 2026',
    title: 'Conversational Hindi Page (/hi) & Universal Word .DOC Export',
    highlights: [
      {
        text: 'Alag se Hindi users ke liye conversational Hindi version (/hi) launch kiya gaya.',
        requestedBy: 'Ashutosh Pandey (Ranchi) ki request par',
      },
      {
        text: 'Bina Kruti Dev font issue ke UTF-8 Unicode Word (.DOC) download feature joda gaya.',
        requestedBy: 'Ankit Tiwari (Patna) ki request par',
      },
    ],
  },
];

export function HindiToolComparisonAndChangelog({
  locale,
}: {
  locale: 'en' | 'hi';
}) {
  const isHi = locale === 'hi';
  const rows = isHi ? COMPARISON_ROWS_HI : COMPARISON_ROWS_EN;
  const changelog = isHi ? CHANGELOG_ITEMS_HI : CHANGELOG_ITEMS_EN;

  return (
    <>
      {/* Dedicated Competitor Comparison Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              {isHi
                ? 'Hum Competitors Se Behtar Kyun Hain? (Feature Comparison)'
                : 'Why Our Hindi Handwriting Tool Beats Every Competitor'}
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              {isHi
                ? 'FastOCR, Toolghar, MathToWord, HindiCheck, Pen to Print aur HandwritingOCR jaise tools ke muqable toolimg.online par aapko kya extra milta hai:'
                : 'Side-by-side comparison against FastOCR, Toolghar, MathToWord, HindiCheck, Pen to Print, CardScanner, and HandwritingOCR:'}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669]">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            <span>{isHi ? '#1 All-in-One Free OCR' : '#1 Free All-in-One Workspace'}</span>
          </span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                  <th className="px-4 py-3.5">
                    {isHi ? 'Feature / Capability' : 'Feature / Capability'}
                  </th>
                  <th className="bg-[#FFF7ED] px-4 py-3.5 text-[#C2410C]">
                    toolimg.online (Ours)
                  </th>
                  <th className="px-4 py-3.5">
                    FastOCR / Toolghar / HindiCheck
                  </th>
                  <th className="px-4 py-3.5">
                    Pen to Print / CardScanner / Paid OCR
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {rows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#FFF7ED]/25">
                    <td className="px-4 py-3.5 font-semibold text-[#111827]">
                      {row.feature}
                    </td>
                    <td className="bg-[#FFF7ED]/40 px-4 py-3.5 font-semibold text-[#059669]">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{row.toolimg}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[#6B7280]">
                      <span className="inline-flex items-center gap-1.5">
                        <Minus className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                        <span>{row.fastOcrAndToolghar}</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-[#6B7280]">
                      <span className="inline-flex items-center gap-1.5">
                        <Minus className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" aria-hidden="true" />
                        <span>{row.globalPaidTools}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Dedicated Feature Changelog Section + Editorial AI Precision Graphic */}
      <section className="space-y-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C]">
              <History className="h-4 w-4" aria-hidden="true" />
              <span>Latest: v2.5 Live</span>
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              {isHi
                ? 'Tool Changelog — Naye Features & Updates'
                : 'Changelog — All New Features & Updates'}
            </h2>
            <p className="text-sm leading-relaxed text-[#6B7280]">
              {isHi
                ? 'User requests aur feedback ke hisaab se hum lagatar naye features jodte rehte hain:'
                : 'Every recent upgrade shipped to eliminate friction and boost Devanagari OCR accuracy:'}
            </p>
          </div>
          <div className="lg:col-span-5">
            <Image
              src="/assets/images/illus_ai_precision_1797396537966.jpg"
              alt={
                isHi
                  ? 'Clean white AI sliders aur document refinement illustration'
                  : 'Editorial illustration of creator fine-tuning OCR sliders and clean document cards'
              }
              width={800}
              height={600}
              referrerPolicy="no-referrer"
              className="h-auto w-full object-contain mix-blend-multiply dark:rounded-2xl dark:mix-blend-normal"
            />
          </div>
        </div>

        <div className="space-y-4">
          {changelog.map((release, idx) => (
            <div
              key={release.version}
              className={`rounded-2xl border p-5 ${
                idx === 0
                  ? 'card-orange-sheen border-[#FED7AA]'
                  : 'border-[#E5E7EB] bg-[#FAFAFA]'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 font-mono font-bold text-[#EA580C]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{release.version}</span>
                </span>
                <span aria-hidden="true" className="text-[#9CA3AF]">
                  &middot;
                </span>
                <span className="font-medium text-[#6B7280]">{release.date}</span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                {release.title}
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
                {release.highlights.map((bullet) => (
                  <li key={bullet.text} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#059669]"
                      aria-hidden="true"
                    />
                    <span>
                      <span>{bullet.text}</span>{' '}
                      <span className="font-semibold text-[#C2410C]">
                        — {bullet.requestedBy}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
