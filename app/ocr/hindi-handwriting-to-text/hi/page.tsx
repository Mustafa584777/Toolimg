import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpenCheck,
  Camera,
  Contrast,
  Crop,
  FileCheck2,
  Languages,
  Type,
} from 'lucide-react';
import type { CreatorToolRoute } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';
import { HindiToolComparisonAndChangelog } from '@/components/HindiToolComparisonAndChangelog';

export const revalidate = 86400;

const CANONICAL_URL = 'https://toolimg.online/ocr/hindi-handwriting-to-text/hi';
const ENGLISH_ALTERNATE_URL =
  'https://toolimg.online/ocr/hindi-handwriting-to-text';

const HINDI_PAGE_TOOL: CreatorToolRoute = {
  slug: 'hindi-handwriting-to-text',
  href: '/ocr/hindi-handwriting-to-text/hi',
  title: 'Hindi Handwriting to Text (हिन्दी)',
  h1Title: 'Hindi Handwriting to Text Converter',
  metaTitle:
    'Hindi Handwriting to Text (Hindi Handwriting OCR) — Handwritten Notes Ko Text Me Convert Karein',
  description:
    'Apne coaching registers, diary aur handwritten pages ki photo yahan drop karein. Hamara hindi handwriting ocr tool Devanagari shirorekha aur matraon ko bina kisi galti ke pehchan kar instant clean text deta hai.',
  mode: 'hindi-handwriting-to-text',
  badge: 'AI Devanagari OCR',
};

const HINDI_CONVERSATIONAL_FAQS = [
  {
    question:
      'Kya messy ya kharab handwriting bhi yeh hindi handwriting ocr theek se read kar lega?',
    answer:
      'Haan, bilkul! Hamara model classical OCR ki tarah aksharon ko tukdon me nahi kaat ta, balki poore shabd ke contour aur context ko samajhta hai. Chahe aapne coaching me tezi se notes likhe hon ya diary me cursive Devanagari ho, yeh lagbhag sabhi normal aur rough handwriting ko accurately read kar leta hai.',
  },
  {
    question:
      'Agar notes me Hindi ke beech English technical words ya dates hain, toh kya hoga?',
    answer:
      'Aapko alag se kuch karne ki zaroorat nahi hai. UPSC, SSC ya college students aksar Hindi sentences me English technical terms, formulas aur dates mix karke likhte hain. Hamara tool automatically dono scripts ko inline pehchan kar proper English aur Devanagari text me maintain rakhta hai.',
  },
  {
    question:
      'Download ki hui Word (.DOC) file open karne ke liye kya Kruti Dev ya DevLys font install karna padega?',
    answer:
      'Nahi! Purane desktop converters Kruti Dev font use karte the jisse phone ya modern Word me box-box dikhta tha. Hamara tool 100% universal UTF-8 Unicode generate karta hai, jo bina kisi extra font ke Microsoft Word, Google Docs, Notion aur WhatsApp par ekdum saaf open hota hai.',
  },
  {
    question:
      'Kya Hindi handwritten text ko English me translate bhi kiya ja sakta hai?',
    answer:
      'Haan, bahut aasaani se! Upload area ke theek upar aapko teen modes milenge — "Pure Devanagari Unicode", "Hindi + English Translation", aur "Hindi + Hinglish". Bas "Hindi + English Translation" chunein aur extract par click karein; original Hindi text ke theek niche English translation ready milega.',
  },
  {
    question:
      'Kya is tool par koi hidden charge ya daily limit hai? Aur kya mere notes server par save hote hain?',
    answer:
      'Yeh 100% free hai forever. Koi subscription, login ya watermark nahi hai. Aap jitne chahein registers aur pages scan kar sakte hain. Saath hi aapke documents ya photos kahin bhi permanently store nahi kiye jaate.',
  },
];

const DEVANAGARI_ELEMENTS_HI = [
  {
    element: 'Shirorekha (शिरोरेखा)',
    detail:
      'Tez likhte waqt jab top horizontal bar aapas me jud jaati hai, tab bhi hamara tool har shabd ki alag-alag boundary ko sahi pehchanta hai.',
  },
  {
    element: 'Matraayein (ा, ि, ी, ु, ू, े, ै, ो, ौ)',
    detail:
      'Akshar ke upar ya niche judne wali choti-badi matraon ko bina kisi tukde ya confusion ke clean Unicode vowels me convert karta hai.',
  },
  {
    element: 'Samyuktakshar (क्ष, त्र, ज्ञ, प्र aur aadhe akshar)',
    detail:
      'Aadhe akshar jaise क्य, स्थ, न्द aur complex jode hue aksharon ko bina tute modern Unicode ligatures me maintain rakhta hai.',
  },
  {
    element: 'Purna Viram & Bindi (।, ं, ँ, ः)',
    detail:
      'Hindi purna viram, anusvara aur chandrabindu jaise sookshma marks ko retain karta hai taaki sentence ka arth na badle.',
  },
];

const STUDY_WORKFLOW_STEPS_HI = [
  {
    step: '01',
    title: 'Apne Register Ya Notebook Ka Saaf Photo Lein',
    body: 'Coaching class ke register, mock test essays ya kisi bhi handwritten book page ki seedhi photo kheenchiye aur yahan drop kar dijiye.',
  },
  {
    step: '02',
    title: 'Apna Output Mode Chunein (Hindi, English Ya Hinglish)',
    body: 'Agar pure Hindi medium revision chahiye toh Unicode rakhein, ya bilingual study group ke liye English translation mode select karein.',
  },
  {
    step: '03',
    title: 'Direct Word (.DOC) Download Karein Ya Copy Karein',
    body: 'Extract hote hi Download .DOC par click karein taaki Word me styled document mil jaye, ya direct copy karke WhatsApp/Notion me paste karein.',
  },
];

const HINDI_MODE_COMPARISON = [
  {
    mode: 'Hindi Unicode Only',
    bestFor: 'Pure Hindi Medium Notes, School/College Essays, Sahitya Writing',
    feature: 'Ekdum clean universal Devanagari text jo har device par bina kisi font issue ke chalta hai.',
  },
  {
    mode: 'Hindi + English Translation',
    bestFor: 'Bilingual UPSC/Govt Exam Preparation, English Reference Notes',
    feature: 'Original Hindi notes transcription ke saath line-by-line fluent English translation milta hai.',
  },
  {
    mode: 'Hindi + Hinglish Script',
    bestFor: 'WhatsApp Group Revision, Quick Mobile Chat, Social Posts',
    feature: 'Hindi Devanagari ke saath Roman English script (Hinglish) version bhi milta hai easy sharing ke liye.',
  },
];

const hindiStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Hindi Handwriting to Text (Hindi Handwriting OCR) — toolimg.online',
      inLanguage: 'hi',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Devanagari hindi handwriting ocr jo aapke handwritten notes ko clean editable text me badalta hai, translate karta hai aur Word (.DOC) export deta hai.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      inLanguage: 'hi',
      mainEntity: HINDI_CONVERSATIONAL_FAQS.map((item) => ({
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
    'Hindi Handwriting to Text (Hindi Handwriting OCR) — Handwritten Notes Ko Text Me Convert Karein',
  description:
    'Apne handwritten Hindi notes aur Devanagari registers ko direct digital text me badlein. Free hindi handwriting ocr jo handwriting to text hindi aur Word export deta hai.',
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
      hi: CANONICAL_URL,
      en: ENGLISH_ALTERNATE_URL,
      'x-default': ENGLISH_ALTERNATE_URL,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'hi_IN',
    url: CANONICAL_URL,
    title: 'Hindi Handwriting to Text (Hindi Handwriting OCR) | toolimg.online',
    description:
      'Devanagari handwritten notes ko clean Unicode text me badlein, translate karein aur .DOC Word file download karein.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hindi Handwriting to Text (Hindi Handwriting OCR)',
    description:
      'Apne handwritten Hindi registers aur notes ko editable Unicode text me badlein.',
  },
};

export default function HindiHandwritingToTextHindiVersionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hindiStructuredData) }}
      />

      <CreatorToolWorkspace tool={HINDI_PAGE_TOOL} locale="hi" />

      <article lang="hi" className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/* Section 1: Conversational Intro + Clean White Devanagari Illustration */}
          <section className="space-y-6">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
                  Coaching Registers Se Digital Text Tak:{' '}
                  <span className="text-orange-gradient">Hindi Handwriting to Text</span>
                </h2>
                <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  Kya aap bhi exam revision ya notes sharing ke liye ghanton baith kar copy-pen se likhe
                  pages ko manually type karte hain? Ab typing me apna keemti waqt kharab karne ki bilkul
                  zaroorat nahi hai! Is free{' '}
                  <strong className="font-semibold text-[#111827]">
                    hindi handwriting ocr
                  </strong>{' '}
                  tool ki madad se aap kisi bhi Devanagari page ki photo se aasaani se{' '}
                  <strong className="font-semibold text-[#111827]">
                    Convert handwritten notes to editable text
                  </strong>{' '}
                  kar sakte hain.
                </p>
                <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  English alphabets ke mukable Devanagari script ka structure kaafi alag hota hai — upar
                  shirorekha judi hoti hai, matraayein dayein-bayein aur upar-niche bikhri hoti hain, aur
                  fast writing me aadhe akshar mil jaate hain. Hamara specialized scanner in Devanagari
                  rules ko acche se samajhta hai taaki aapko mile ekdum clean{' '}
                  <strong className="font-semibold text-[#111827]">
                    handwriting to text hindi
                  </strong>{' '}
                  output bina kisi font error ke.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white p-3 lg:col-span-5">
                <Image
                  src="/assets/images/illus_devanagari_script_1797396536007.jpg"
                  alt="Pen nib aur magnifying glass scanning ink curves ki clean illustration"
                  width={800}
                  height={600}
                  referrerPolicy="no-referrer"
                  className="h-auto w-full rounded-xl bg-white object-contain"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DEVANAGARI_ELEMENTS_HI.map((item) => (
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

          {/* Section 2: 3-Step Practical Workflow + Clean White Student Workflow Illustration */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
                  3 Aasaan Steps Me Notes Ko Digital Text Me Badlein
                </h2>
                <p className="mt-1 text-sm text-[#6B7280]">
                  UPSC, SSC, State PSCs aur college study registers ko digitized Unicode me convert
                  karne ka sabse tez tareeka.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C]">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                <span>Exam Ready Workflow</span>
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white p-3 lg:col-span-5">
                <Image
                  src="/assets/images/illus_student_workflow_1797396536863.jpg"
                  alt="Students smartphone aur laptop se handwritten notebook scan karte hue illustration"
                  width={960}
                  height={540}
                  referrerPolicy="no-referrer"
                  className="h-auto w-full rounded-xl bg-white object-contain"
                />
              </div>

              <ol className="space-y-4 lg:col-span-7">
                {STUDY_WORKFLOW_STEPS_HI.map((item) => (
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

          {/* Section 3: Devanagari Output Mode Comparison Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Kaunsa Mode Aapke Kaam Ke Liye Sabse Behtar Hai?
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Upload box ke upar diye gaye Devanagari Modes me se apni zaroorat ke mutabiq chunein:
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Mode Ka Naam</th>
                      <th className="px-5 py-3.5">Kiske Liye Best Hai</th>
                      <th className="px-5 py-3.5">Output Format</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {HINDI_MODE_COMPARISON.map((row) => (
                      <tr key={row.mode} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.mode}
                        </td>
                        <td className="px-5 py-3.5 text-xs font-medium text-[#EA580C]">
                          {row.bestFor}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.feature}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 4: Tips for 100% Sharp OCR Results */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              3 Simple Tips: Taaki Ek Bhi Akshar Galat Na Ho
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Mobile se photo lete waqt bas in 3 baaton ka dhyan rakhein, aapko 99%+ accurate text
              milega:
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Contrast className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Achhi Roshni (Good Light)
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Paper par apne haath ya mobile ki parchaayi (shadow) na aane dein. Din ke waqt
                  khidki ke paas rakh kar photo lene se lines aur ink ekdum clear dikhti hain.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Seedha Upar Se Photo Lein
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Camera ko notebook ke bilkul parallel pakdein. Kisi tirchhe angle se photo lene par
                  kone ke akshar stretch ho sakte hain.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Crop className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Sirf Notes Par Focus Karein
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Aas-paas ki table, pen ya keyboard ko photo se crop kar dein, taaki saara focus sirf
                  aapke handwritten notes par rahe.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5: Word .DOC Export vs Legacy Font Trouble + Export Infographic */}
          <section className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-6 lg:grid-cols-12 sm:p-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#EA580C] shadow-2xs">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                  Direct Word .DOC Export — No Font Hassle
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  Purane tools me typing Kruti Dev me hoti thi jise doosron ko bhejne par font mangna
                  padta tha. Hamara tool universal Unicode text banata hai aur ready-made{' '}
                  <strong className="font-medium text-[#111827]">
                    handwriting to word converter online
                  </strong>{' '}
                  ki tarah .DOC file deta hai jise aap seedhe Microsoft Word ya Google Docs me khol kar
                  edit kar sakte hain.
                </p>
              </div>

              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#EA580C] shadow-2xs">
                  <Languages className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
                  Hindi Se English Translation Bhi Saath Me
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                  Agar aapko kisi Devanagari page ka meaning English me samajhna hai toh alag se Google
                  Translate par copy-paste karne ki zaroorat nahi hai. Direct mode badal kar aap{' '}
                  <strong className="font-medium text-[#111827]">
                    translate writing to text
                  </strong>{' '}
                  kar sakte hain aur side-by-side dono languages ka access pa sakte hain.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#F3F4F6] bg-white p-3 lg:col-span-5">
              <Image
                src="/assets/images/illus_export_share_1797396536750.jpg"
                alt="Document pages, audio waves aur folder sharing ki clean white illustration"
                width={800}
                height={600}
                referrerPolicy="no-referrer"
                className="h-auto w-full rounded-xl bg-white object-contain"
              />
            </div>
          </section>

          {/* Competitor Comparison Table & Tool Changelog */}
          <HindiToolComparisonAndChangelog locale="hi" />

          {/* Section 6: Conversational FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Aapke Sawaal — Hindi Handwriting OCR FAQs
            </h2>
            <div className="mt-5 space-y-4">
              {HINDI_CONVERSATIONAL_FAQS.map((faq) => (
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

          {/* Footer Category Box: Link back to English, English Hindi page, and other OCR tools */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Doosre OCR Tools Par Jaayein
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              English handwriting scanner par switch karein, UI screenshots se code banayein ya poora
              OCR tools archive dekhein.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/ocr/hindi-handwriting-to-text"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>Hindi Handwriting to Text (English Version)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/ocr/handwriting-to-text"
                className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#EA580C]"
              >
                <span>English handwriting to text converter</span>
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
