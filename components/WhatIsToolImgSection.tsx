'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

const EXCLUDED_EXACT_PATHS = new Set([
  '/',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/refund-policy',
  '/disclaimer',
]);

export function WhatIsToolImgSection() {
  const pathname = usePathname() || '/';

  if (EXCLUDED_EXACT_PATHS.has(pathname) || pathname.startsWith('/admin-panel')) {
    return null;
  }

  const isHi = pathname.endsWith('/hi');
  const isDe = pathname.startsWith('/de/');

  return (
    <section
      aria-labelledby="what-is-tool-img-heading"
      className="overflow-x-hidden border-t border-[#F3F4F6] bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-3 sm:px-6">
        {/* Top Visual Showcase: Floating Overlapping Polaroid Cards in 1 Row on Mobile & Desktop */}
        <div className="mx-auto flex max-w-4xl flex-row items-center justify-center -space-x-4 pt-3 pb-2 sm:-space-x-6 sm:pt-2 sm:pb-0">
          <Link
            href="/compress"
            className="group relative block w-[35%] max-w-[300px] shrink-0 -rotate-3 translate-y-1.5 rounded-[14px] border-[4px] border-white bg-white shadow-[0_14px_34px_-10px_rgba(17,24,39,0.16)] transition-all duration-300 hover:z-20 hover:-translate-y-2 hover:rotate-0 sm:w-[34%] sm:translate-y-2 sm:rounded-[22px] sm:border-[8px] sm:shadow-[0_20px_50px_-14px_rgba(17,24,39,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#F9FAFB] sm:rounded-[14px]">
              <Image
                src="/assets/images/polaroid_compress_convert_1797398202216.jpg"
                alt={
                  isHi
                    ? 'Exact KB compression aur fast image format conversion workspace'
                    : 'Laptop and SD card workspace representing exact KB compression and image conversion'
                }
                width={800}
                height={600}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="px-1 pt-1.5 pb-0.5 sm:px-2 sm:pt-2.5 sm:pb-1">
              <span className="block truncate text-[10px] font-bold tracking-tight text-[#111827] sm:text-sm">
                {isHi ? 'Compress & Convert' : 'Compress & Convert'}
              </span>
              <span className="mt-0.5 block truncate text-[8.5px] text-[#6B7280] sm:text-[11px]">
                20KB–200KB · HEIC · SVG
              </span>
            </div>
          </Link>

          <Link
            href="/social-resize"
            className="group relative z-10 block w-[38%] max-w-[310px] shrink-0 rotate-2 -translate-y-2 rounded-[14px] border-[4px] border-white bg-white shadow-[0_18px_40px_-10px_rgba(234,88,12,0.22)] transition-all duration-300 hover:z-20 hover:-translate-y-2 hover:rotate-0 sm:w-[36%] sm:-translate-y-3 sm:rounded-[22px] sm:border-[8px] sm:shadow-[0_24px_55px_-14px_rgba(234,88,12,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#F9FAFB] sm:rounded-[14px]">
              <Image
                src="/assets/images/polaroid_resize_grid_1797398202934.jpg"
                alt={
                  isHi
                    ? 'Passport photo crops, 3x3 grid splitter aur color swatch tools'
                    : 'Tablet 3x3 collage grid and studio-cut passport photos for social resizing'
                }
                width={800}
                height={600}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="px-1 pt-1.5 pb-0.5 sm:px-2 sm:pt-2.5 sm:pb-1">
              <span className="block truncate text-[10px] font-bold tracking-tight text-[#111827] sm:text-sm">
                {isHi ? 'Passport & 3×3 Grids' : 'Passport Crop & 3×3 Grids'}
              </span>
              <span className="mt-0.5 block truncate text-[8.5px] text-[#6B7280] sm:text-[11px]">
                {isHi ? 'Visa sizes · Circle crop' : 'Visa specs · Circle crop · IG'}
              </span>
            </div>
          </Link>

          <Link
            href="/ocr"
            className="group relative block w-[35%] max-w-[300px] shrink-0 -rotate-2 translate-y-1 rounded-[14px] border-[4px] border-white bg-white shadow-[0_14px_34px_-10px_rgba(17,24,39,0.16)] transition-all duration-300 hover:z-20 hover:-translate-y-2 hover:rotate-0 sm:w-[34%] sm:rotate-[-2.5deg] sm:translate-y-1.5 sm:rounded-[22px] sm:border-[8px] sm:shadow-[0_20px_50px_-14px_rgba(17,24,39,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[#F9FAFB] sm:rounded-[14px]">
              <Image
                src="/assets/images/polaroid_ocr_privacy_1797398203252.jpg"
                alt={
                  isHi
                    ? 'Handwritten notes to digital text OCR aur privacy utilities'
                    : 'Open handwritten notebook beside formatted tablet notes for OCR and privacy utilities'
                }
                width={800}
                height={600}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="px-1 pt-1.5 pb-0.5 sm:px-2 sm:pt-2.5 sm:pb-1">
              <span className="block truncate text-[10px] font-bold tracking-tight text-[#111827] sm:text-sm">
                {isHi ? 'OCR & EXIF Privacy' : 'Handwriting OCR & Privacy'}
              </span>
              <span className="mt-0.5 block truncate text-[8.5px] text-[#6B7280] sm:text-[11px]">
                {isHi ? 'Hindi OCR · EXIF · Base64' : 'Hindi/English OCR · EXIF scrub'}
              </span>
            </div>
          </Link>
        </div>

        {/* Bottom Copy: Optimized Explanation of What is TOOL IMG */}
        <div className="mx-auto mt-11 max-w-3xl text-center">
          <h2
            id="what-is-tool-img-heading"
            className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] text-balance sm:text-3xl"
          >
            {isHi ? (
              <>
                What is <span className="text-orange-gradient">TOOL IMG</span>? (TOOL IMG Kya Hai?)
              </>
            ) : isDe ? (
              <>
                Was ist <span className="text-orange-gradient">TOOL IMG</span>?
              </>
            ) : (
              <>
                What is <span className="text-orange-gradient">TOOL IMG</span>?
              </>
            )}
          </h2>

          {isHi ? (
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              <p>
                <strong className="font-semibold text-[#111827]">TOOL IMG</strong> (toolimg.online)
                har tarah ke image utility tools ka ek single hub hai — jahan aapko photo compression,
                format conversion, passport aur social media resizing, EXIF privacy cleanup aur AI
                handwriting OCR jaise sabhi zaroori tools ek hi jagah mil jaate hain.
              </p>
              <p>
                Humne yeh platform isliye start kiya taaki aapko chote-chote image kaamon ke liye
                alag-alag 100 websites par bhatakna na pade aur na hi baar-baar email login ya signup
                ka jhanjhat uthana pade. Har tool{' '}
                <strong className="font-semibold text-[#111827]">
                  bilkul free, bina kisi signup ke aur client-side privacy
                </strong>{' '}
                ke saath kaam karta hai — taaki aapki personal photos aur notes kabhi server par
                upload ya save na hon.
              </p>
            </div>
          ) : isDe ? (
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              <p>
                <strong className="font-semibold text-[#111827]">TOOL IMG</strong> (toolimg.online)
                ist Ihr zentraler Hub für alltägliche Bild-Utilities — von exakter KB-Komprimierung
                über Formatkonvertierung und Passfoto-Zuschnitt bis hin zu EXIF-Bereinigung und
                Handschrift-OCR.
              </p>
              <p>
                Wir haben TOOL IMG gestartet, damit Sie für jede Bildaufgabe nicht Dutzende
                verschiedene Websites durchsuchen oder sich ständig registrieren müssen. Nahezu alle
                Werkzeuge laufen lokal im Browser —{' '}
                <strong className="font-semibold text-[#111827]">
                  kostenlos, ohne Anmeldung und ohne Server-Uploads
                </strong>{' '}
                für maximale Privatsphäre.
              </p>
            </div>
          ) : (
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
              <p>
                <strong className="font-semibold text-[#111827]">TOOL IMG</strong> (toolimg.online)
                is an all-in-one hub for everyday image utilities — uniting exact-KB compression,
                format conversion, passport and social resizing, EXIF metadata removal, developer
                encoding, and AI handwriting OCR inside one clean workspace.
              </p>
              <p>
                We built TOOL IMG so you never have to jump across dozens of cluttered websites or
                deal with tedious signups and paywalls just to finish a quick image task. Nearly
                every tool runs directly inside your browser —{' '}
                <strong className="font-semibold text-[#111827]">
                  completely free, without accounts, and with zero server uploads
                </strong>{' '}
                so your personal photos and documents always stay private on your own device.
              </p>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-[#6B7280]">
            <span>{isHi ? '100% Free Utility Hub' : isDe ? '100% Kostenlos' : 'Free Utility Hub'}</span>
            <span aria-hidden="true" className="text-[#D1D5DB]">&middot;</span>
            <span>{isHi ? 'Zero Login / Signup' : isDe ? 'Ohne Anmeldung' : 'No Signup Required'}</span>
            <span aria-hidden="true" className="text-[#D1D5DB]">&middot;</span>
            <span>{isHi ? 'Private Browser-First Processing' : isDe ? 'Direkt im Browser' : 'No Server Uploads'}</span>
            <span aria-hidden="true" className="text-[#D1D5DB]">&middot;</span>
            <Link
              href="/#tools"
              className="inline-flex items-center gap-1 text-[#EA580C] hover:underline"
            >
              <span>
                {isHi
                  ? 'Sabhi Image Tools Dekhein'
                  : isDe
                  ? 'Alle Tools entdecken'
                  : 'Explore All Image Tools'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
