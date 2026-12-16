'use client';

import { Download, History, Layers, Trash2 } from 'lucide-react';

export interface SavedHindiScanItem {
  id: string;
  fileName: string;
  text: string;
  wordCount: number;
  createdAt: number;
}

interface HindiScanHistoryBarProps {
  items: SavedHindiScanItem[];
  isHi: boolean;
  onLoadItem: (item: SavedHindiScanItem) => void;
  onCombineAll: () => void;
  onDeleteItem: (id: string) => void;
  onClearAll: () => void;
}

export function HindiScanHistoryBar({
  items,
  isHi,
  onLoadItem,
  onCombineAll,
  onDeleteItem,
  onClearAll,
}: HindiScanHistoryBarProps) {
  if (items.length === 0) return null;

  const combinedText = items
    .map((it, idx) => `--- ${it.fileName} (#${idx + 1}) ---\n${it.text}`)
    .join('\n\n');

  const combinedDocHref = `data:application/msword;charset=utf-8,${encodeURIComponent(
    `<!DOCTYPE html><html><head><meta charset="utf-8" /><style>body{font-family:"Noto Sans Devanagari","Mangal",Arial,sans-serif;font-size:14pt;line-height:1.7;white-space:pre-wrap;}</style></head><body>${combinedText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')}</body></html>`
  )}`;

  return (
    <div className="mt-5 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
          <h3 className="font-[family-name:var(--font-display)] text-xs font-bold text-[#111827] sm:text-sm">
            {isHi
              ? `Recent Scan History (${items.length} Saved Locally)`
              : `Recent Scan History (${items.length} Saved in Browser)`}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={onCombineAll}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-[11px] font-semibold text-[#C2410C] hover:bg-[#FFEDD5]"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isHi ? 'Sabhi Pages Jodein' : 'Combine All Into Editor'}
                </span>
              </button>
              <a
                href={combinedDocHref}
                download="combined-hindi-notes.doc"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#059669] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#047857]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'Combined .DOC' : 'Merged .DOC'}</span>
              </a>
            </>
          )}
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1 rounded-xl border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#6B7280] hover:text-red-600"
          >
            <Trash2 className="h-3 w-3" aria-hidden="true" />
            <span>{isHi ? 'Clear' : 'Clear'}</span>
          </button>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-white p-3 transition-colors hover:border-[#FDBA74]"
          >
            <button
              type="button"
              onClick={() => onLoadItem(item)}
              className="min-w-0 flex-1 text-left"
            >
              <p className="truncate text-xs font-semibold text-[#111827]">
                {item.fileName}
              </p>
              <p className="mt-0.5 line-clamp-2 text-[11px] text-[#6B7280]">
                {item.text}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#EA580C]">
                {item.wordCount} {isHi ? 'Shabd' : 'words'} &middot;{' '}
                {new Date(item.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onDeleteItem(item.id)}
              aria-label={`Remove ${item.fileName}`}
              className="shrink-0 rounded-lg p-1 text-[#9CA3AF] hover:bg-[#FEF2F2] hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
