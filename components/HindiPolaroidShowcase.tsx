'use client';

import Image from 'next/image';

export function HindiPolaroidShowcase({ isHi }: { isHi: boolean }) {
  return (
    <section
      aria-labelledby="advanced-ocr-showcase-heading"
      className="relative py-8 sm:py-10"
    >
      {/* Text above introducing the most advanced OCR tool on the planet */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-tight text-[#EA580C]">
          {isHi
            ? 'Next-Gen Devanagari AI Engine · Har Handwriting Ke Liye'
            : 'Next-Gen Devanagari AI Engine · Built for Every Writing Style'}
        </p>

        <h2
          id="advanced-ocr-showcase-heading"
          className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] text-balance sm:text-3xl"
        >
          {isHi ? (
            <>
              Duniya Ka Sabse Advanced{' '}
              <span className="text-orange-gradient">
                Hindi Handwriting OCR
              </span>{' '}
              Tool
            </>
          ) : (
            <>
              The Most Advanced{' '}
              <span className="text-orange-gradient">
                Hindi Handwriting OCR
              </span>{' '}
              Tool on the Planet
            </>
          )}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-[#4B5563] sm:text-sm">
          {isHi
            ? 'Chahe tez lecture notes hon, coaching ke mixed Hindi-English registers hon ya multi-page PDF — hamara engine matraon, shirorekha aur aadhe aksharon ko turant saaf Unicode text me badalta hai.'
            : 'Engineered to read fast cursive notebooks, mixed Hindi-English study registers, complex conjunct ligatures, and multi-page PDFs with live AI editing and zero login.'}
        </p>
      </div>

      {/* Floating Overlapping Polaroid-Style Image Cards (1 Row on Mobile & Desktop) */}
      <div className="relative mx-auto mt-9 flex max-w-3xl flex-row items-center justify-center -space-x-5 py-2 sm:block sm:h-[370px] sm:py-0">
        {/* Left tilted Polaroid card */}
        <figure className="group relative w-[52%] max-w-[390px] shrink-0 -rotate-3 translate-y-2 rounded-[16px] border-[5px] border-white bg-white shadow-[0_18px_40px_-12px_rgba(17,24,39,0.18)] transition-transform duration-300 hover:z-20 hover:-translate-y-1 hover:rotate-0 sm:absolute sm:top-0 sm:left-4 sm:w-[58%] sm:translate-y-0 sm:rounded-[26px] sm:border-[10px] sm:shadow-[0_22px_55px_-15px_rgba(17,24,39,0.16)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#FFF7ED] sm:rounded-[18px]">
            <Image
              src="/assets/images/polaroid_hindi_notebook_1797396535462.jpg"
              alt={
                isHi
                  ? 'Haath se likhe Hindi Devanagari notes aur pen ki photo'
                  : 'Open notebook filled with neat handwritten Hindi Devanagari study notes and fountain pen'
              }
              width={800}
              height={600}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-1.5 bottom-1.5 rounded-lg bg-white/95 px-2 py-1 shadow-sm backdrop-blur-xs sm:inset-x-3 sm:bottom-3 sm:rounded-xl sm:px-4 sm:py-2.5">
              <span className="block truncate text-[10px] font-bold tracking-tight text-[#111827] sm:text-sm">
                Handwritten Devanagari Notes
              </span>
            </figcaption>
          </div>
        </figure>

        {/* Right overlapping tilted Polaroid card */}
        <figure className="group relative z-10 w-[52%] max-w-[360px] shrink-0 rotate-3 -translate-y-2 rounded-[16px] border-[5px] border-white bg-white shadow-[0_22px_45px_-12px_rgba(234,88,12,0.22)] transition-transform duration-300 hover:z-20 hover:-translate-y-1.5 hover:rotate-0 sm:absolute sm:right-4 sm:bottom-0 sm:w-[52%] sm:translate-y-0 sm:rounded-[26px] sm:border-[10px] sm:shadow-[0_26px_60px_-15px_rgba(234,88,12,0.2)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#FFF7ED] sm:rounded-[18px]">
            <Image
              src="/assets/images/polaroid_smart_scan_1797396536234.jpg"
              alt={
                isHi
                  ? 'Smartphone camera se handwritten Hindi notebook scan karte hue'
                  : 'Scanning handwritten Hindi study register with smartphone camera for instant OCR conversion'
              }
              width={800}
              height={600}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-1.5 bottom-1.5 rounded-lg bg-white/95 px-2 py-1 shadow-sm backdrop-blur-xs sm:inset-x-3 sm:bottom-3 sm:rounded-xl sm:px-4 sm:py-2.5">
              <span className="block truncate text-[10px] font-bold tracking-tight text-[#111827] sm:text-sm">
                Instant AI Scan &amp; Word Export
              </span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
