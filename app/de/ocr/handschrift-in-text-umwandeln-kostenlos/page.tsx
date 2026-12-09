import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Camera, Contrast, Crop } from 'lucide-react';
import type { CreatorToolRoute } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';

export const revalidate = 86400;

const CANONICAL_URL =
  'https://toolimg.online/de/ocr/handschrift-in-text-umwandeln-kostenlos';
const ENGLISH_ALTERNATE_URL = 'https://toolimg.online/ocr/handwriting-to-text';

const GERMAN_OCR_TOOL: CreatorToolRoute = {
  slug: 'handwriting-to-text',
  href: '/de/ocr/handschrift-in-text-umwandeln-kostenlos',
  title: 'Handschrift in Text (OCR)',
  h1Title: 'Handschrift in Text umwandeln kostenlos',
  metaTitle: 'Handschrift in Text umwandeln kostenlos | KI Handschrift OCR',
  description:
    'Handschrift in Text umwandeln kostenlos: Laden Sie ein Foto Ihrer Notizbücher, Tafeln oder Formulare hoch und erhalten Sie sofort bearbeitbaren Text mit korrekten Umlauten.',
  mode: 'handwriting-to-text',
  badge: 'KI-Handschrift-OCR',
};

const GERMAN_OCR_FAQS = [
  {
    question:
      'Was unterscheidet dieses Tool für handschrift in text umwandeln kostenlos von klassischen Scannern?',
    answer:
      'Klassische OCR-Programme erwarten gleichmäßige Druckschrift und scheitern an verbundener Schreibschrift oder schrägen Zeilen. Unsere KI analysiert ganze Wortbilder sowie den Satzzusammenhang und bietet spezielle Scan-Modi für Notizbücher, Whiteboards und Belege.',
  },
  {
    question:
      'Erkennt der Handschrift-Scanner auch deutsche Umlaute (ä, ö, ü) und das Eszett (ß)?',
    answer:
      'Ja. In der deutschen Version wird die Texterkennung gezielt auf deutsche Rechtschreibung, Groß- und Kleinschreibung sowie Umlaute (ä, ö, ü, ß) abgestimmt.',
  },
  {
    question:
      'Gibt es Limits bei der Nutzung oder versteckte Kosten nach dem Test?',
    answer:
      'Nein. Sie können beliebig viele Vorlesungsmitschriften, Tagebucheinträge, Rezepte oder Protokolle direkt im Browser digitalisieren — ohne Anmeldung, ohne Wasserzeichen und dauerhaft kostenlos.',
  },
  {
    question:
      'Wann sollte ich zwischen Notizbuch, Whiteboard und Formulare umschalten?',
    answer:
      'Wählen Sie Notizbuch & Schreibschrift für fließende Absätze, Whiteboard & Vorlesung für Aufzählungen und Überschriften sowie Formulare & Belege, damit Datumsangaben, Beträge und Tabellenzeilen sauber erhalten bleiben.',
  },
  {
    question:
      'Wie entferne ich unerwünschte Zeilenumbrüche aus schmalen Notizbuch-Fotos?',
    answer:
      'Klicken Sie nach der Analyse direkt in der Werkzeugleiste über dem Textfeld auf „Zeilenumbrüche zusammenführen“, um umbrochene Sätze vor dem Kopieren oder .TXT-Download zu glätten.',
  },
];

const germanOcrStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': `${CANONICAL_URL}#software`,
      name: 'Handschrift in Text umwandeln kostenlos — toolimg.online',
      inLanguage: 'de',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'All',
      url: CANONICAL_URL,
      description:
        'Handschrift in Text umwandeln kostenlos per KI-OCR: Scannt Schreibschrift, Notizen, Whiteboards und deutsche Handschrift direkt im Browser in kopierbaren Text.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'EUR',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      inLanguage: 'de',
      mainEntity: GERMAN_OCR_FAQS.map((item) => ({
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
  title: 'Handschrift in Text umwandeln kostenlos | KI Handschrift OCR',
  description:
    'Handschrift in Text umwandeln kostenlos direkt im Browser. KI-gestützte Handschrifterkennung für Schreibschrift, Notizbücher, Tafeln und Formulare mit ä, ö, ü, ß.',
  keywords: [
    'handschrift in text umwandeln kostenlos',
    'Handschrift in Text umwandeln',
    'Handschrift Scanner online',
    'Schreibschrift in Text umwandeln KI',
    'Notizen digitalisieren kostenlos',
    'Handschrift OCR Deutsch',
  ],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: CANONICAL_URL,
    languages: {
      de: CANONICAL_URL,
      en: ENGLISH_ALTERNATE_URL,
      'x-default': ENGLISH_ALTERNATE_URL,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: CANONICAL_URL,
    title: 'Handschrift in Text umwandeln kostenlos | KI Handschrift OCR',
    description:
      'Verwandeln Sie handschriftliche Notizen, Vorlesungstafeln und Belege per KI-OCR sofort in bearbeitbaren digitalen Text.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Handschrift in Text umwandeln kostenlos',
    description:
      'Schneller KI-Handschrift-Scanner für Schreibschrift, Notizbücher und Formulare direkt im Browser.',
  },
};

const GERMAN_SCAN_PRESETS = [
  {
    source: 'Schreibschrift & linierte Notizbücher',
    preset: 'Notizbuch & Schreibschrift',
    outcome:
      'Verbindet mehrzeilige Sätze sauber und erhält logische Absatzgrenzen.',
  },
  {
    source: 'Whiteboards & Vorlesungsmitschriften',
    preset: 'Whiteboard & Vorlesung',
    outcome:
      'Bewahrt Stichpunkte, nummerierte Schritte und Tafel-Überschriften.',
  },
  {
    source: 'Quittungen, Formulare & Checklisten',
    preset: 'Formulare & Belege',
    outcome:
      'Hält Feldbezeichnungen, Datumsformate, Mengen und Summen übersichtlich.',
  },
  {
    source: 'Hindi- oder zweisprachige Handschrift',
    preset: 'Zu Hindi OCR wechseln',
    outcome:
      'Nutzen Sie unten unseren spezialisierten Devanagari-Scanner für Hindi-Seiten.',
  },
];

export default function GermanHandwritingToTextPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(germanOcrStructuredData),
        }}
      />

      <CreatorToolWorkspace tool={GERMAN_OCR_TOOL} locale="de" />

      <article
        lang="de"
        className="border-t border-[#F3F4F6] bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
          {/* Editorial Section 1 */}
          <section className="space-y-4">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight text-[#111827] sm:text-3xl">
              Von Papiernotizen zu digitalem Text:{' '}
              <span className="text-orange-gradient">
                Handschrift in Text umwandeln kostenlos
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Wer{' '}
              <strong className="font-semibold text-[#111827]">
                handschrift in text umwandeln kostenlos
              </strong>{' '}
              möchte, stößt mit herkömmlichen Texterkennungs-Apps schnell an
              Grenzen: Schwungvolle Schreibschrift, schräge Zeilen,
              durchgestrichene Wörter und feine Kugelschreiberlinien bringen
              klassische OCR-Engines durcheinander. Unser KI-Scanner betrachtet
              statt einzelner Buchstaben ganze Wortformen und den sprachlichen
              Kontext — inklusive deutscher Umlaute (ä, ö, ü) und ß.
            </p>
            <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Die komplette Analyse läuft direkt über diese statisch
              optimierte Seite im Browser, ganz ohne Kontoerstellung oder
              Software-Download. Ideal für Mitschriften aus der Uni,
              handschriftliche Protokolle, Rezepte oder schnelle Haftnotizen.
            </p>
          </section>

          {/* Section 2: German Scan Preset Table */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Den passenden Scan-Modus für jede Vorlage wählen
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Wählen Sie vor dem Scannen über dem Upload-Feld das passende
              Preset für Ihr Dokument, damit Layout und Absätze möglichst genau
              übernommen werden.
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_1px_3px_rgba(17,24,39,0.04)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      <th className="px-5 py-3.5">Vorlage / Dokumenttyp</th>
                      <th className="px-5 py-3.5">Empfohlener Modus</th>
                      <th className="px-5 py-3.5">Ergebnisformat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {GERMAN_SCAN_PRESETS.map((row) => (
                      <tr key={row.source} className="hover:bg-[#FFF7ED]/30">
                        <td className="px-5 py-3.5 font-semibold text-[#111827]">
                          {row.source}
                        </td>
                        <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#EA580C]">
                          {row.preset}
                        </td>
                        <td className="px-5 py-3.5 text-[#4B5563]">
                          {row.outcome}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Section 3: 3-Column German Photo Checklist */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
              Drei Tipps für gestochen scharfe Handschrift-Scans
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              Eine saubere Smartphone-Aufnahme spart nachträgliches Korrigieren.
              Achten Sie vor dem Hochladen kurz auf diese drei Punkte:
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Contrast className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Gleichmäßiges Licht
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Vermeiden Sie harte Schlagschatten Ihrer Hand oder des
                  Smartphones auf dem Papier. Helles Tageslicht seitlich vom
                  Fenster trennt Tinte sauber von Kästchen oder Linien.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Camera className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Parallel von oben fotografieren
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Halten Sie die Kamera möglichst gerade über das Blatt statt in
                  einem steilen Winkel, damit Randnotizen bis in die Ecken
                  scharf bleiben.
                </p>
              </div>

              <div className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Crop className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-[family-name:var(--font-display)] text-base font-bold text-[#111827]">
                  Enger Bildausschnitt
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Schneiden Sie Schreibtisch-Hintergründe oder Tastaturen weg,
                  damit die gesamte Auflösung für Ihre Handschrift genutzt wird.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: German FAQs */}
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#111827]">
              Häufige Fragen zum Digitalisieren von Handschrift
            </h2>
            <div className="mt-5 space-y-4">
              {GERMAN_OCR_FAQS.map((faq) => (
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

          {/* Footer Category Box */}
          <section className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/60 p-6">
            <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
              Weitere OCR-Werkzeuge entdecken
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Kehren Sie zum zentralen OCR-Archiv zurück, wechseln Sie zur
              Devanagari-Handschrift oder wandeln Sie UI-Screenshots in Code um.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/ocr/hindi-handwriting-to-text"
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>hindi handwriting to text</span>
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
                <span>OCR-Tools-Archiv</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </>
  );
}
