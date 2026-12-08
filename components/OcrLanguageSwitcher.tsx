'use client';

import { useRouter } from 'next/navigation';
import { Globe } from 'lucide-react';

interface OcrLanguageSwitcherProps {
  currentLocale: 'en' | 'de';
}

const LANGUAGE_ROUTES: Record<'en' | 'de', string> = {
  en: '/ocr/handwriting-to-text',
  de: '/de/ocr/handschrift-in-text-umwandeln-kostenlos',
};

export function OcrLanguageSwitcher({ currentLocale }: OcrLanguageSwitcherProps) {
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value as 'en' | 'de';
    if (nextLocale !== currentLocale) {
      router.push(LANGUAGE_ROUTES[nextLocale]);
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs shadow-2xs">
      <Globe className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" aria-hidden="true" />
      <label htmlFor="ocr-language-select" className="sr-only">
        {currentLocale === 'de' ? 'Sprache auswählen' : 'Select language'}
      </label>
      <select
        id="ocr-language-select"
        value={currentLocale}
        onChange={handleChange}
        aria-label={currentLocale === 'de' ? 'Sprache auswählen' : 'Select language'}
        className="cursor-pointer bg-transparent pr-1 text-xs font-semibold text-[#111827] focus:outline-none"
      >
        <option value="en">English (EN)</option>
        <option value="de">Deutsch (DE)</option>
      </select>
    </div>
  );
}
