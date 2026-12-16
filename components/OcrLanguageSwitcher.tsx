'use client';

import { useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';

interface OcrLanguageSwitcherProps {
  currentLocale: 'en' | 'de' | 'hi';
  toolMode?: 'handwriting-to-text' | 'hindi-handwriting-to-text';
}

const HANDWRITING_ROUTES: Record<'en' | 'de', string> = {
  en: '/ocr/handwriting-to-text',
  de: '/de/ocr/handschrift-in-text-umwandeln-kostenlos',
};

const HINDI_ROUTES: Record<'en' | 'hi', string> = {
  en: '/ocr/hindi-handwriting-to-text',
  hi: '/ocr/hindi-handwriting-to-text/hi',
};

export function OcrLanguageSwitcher({
  currentLocale,
  toolMode = 'handwriting-to-text',
}: OcrLanguageSwitcherProps) {
  const router = useRouter();

  const isHindiTool = toolMode === 'hindi-handwriting-to-text';

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value as 'en' | 'de' | 'hi';
    if (nextLocale !== currentLocale) {
      if (isHindiTool) {
        if (nextLocale === 'en' || nextLocale === 'hi') {
          router.push(HINDI_ROUTES[nextLocale]);
        }
      } else {
        if (nextLocale === 'en' || nextLocale === 'de') {
          router.push(HANDWRITING_ROUTES[nextLocale]);
        }
      }
    }
  };

  const labelText =
    currentLocale === 'de'
      ? 'Sprache auswählen'
      : currentLocale === 'hi'
      ? 'भाषा चुनें'
      : 'Select language';

  return (
    <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs shadow-2xs">
      <Globe className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" aria-hidden="true" />
      <label htmlFor="ocr-language-select" className="sr-only">
        {labelText}
      </label>
      <select
        id="ocr-language-select"
        value={currentLocale}
        onChange={handleChange}
        aria-label={labelText}
        className="cursor-pointer bg-transparent pr-1 text-xs font-semibold text-[#111827] focus:outline-none"
      >
        {isHindiTool ? (
          <>
            <option value="en">English (EN)</option>
            <option value="hi">हिन्दी (HI)</option>
          </>
        ) : (
          <>
            <option value="en">English (EN)</option>
            <option value="de">Deutsch (DE)</option>
          </>
        )}
      </select>
    </div>
  );
}
