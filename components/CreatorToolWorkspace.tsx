'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  Code2,
  Columns2,
  Contrast,
  Copy,
  Crop,
  Download,
  Eye,
  EyeOff,
  FileText,
  ImagePlus,
  Loader2,
  Maximize2,
  MessageSquarePlus,
  Plus,
  RotateCcw,
  RotateCw,
  Share2,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Volume2,
  VolumeX,
  Wand2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createSampleGermanHandwritingFile,
  createSampleHandwritingFile,
  createSampleHindiHandwritingFile,
  createSampleImageFile,
  createSampleUiScreenshotFile,
  formatBytes,
  inspectImageFile,
  prepareVisionImagePayload,
  renderHtmlToImageBlob,
  transformImageForOcr,
  type InspectedImage,
} from '@/lib/image-processor';
import { CREATOR_TOOLS, type CreatorToolRoute } from '@/lib/tools-data';
import { trackToolEvent } from '@/lib/analytics-events';
import { useImageSession } from '@/components/ImageSessionProvider';
import { OcrLanguageSwitcher } from '@/components/OcrLanguageSwitcher';
import {
  FeatureRequestModal,
  HindiOcrCommunityStrip,
} from '@/components/HindiOcrCommunityStrip';
import {
  HindiScanHistoryBar,
  type SavedHindiScanItem,
} from '@/components/HindiScanHistoryBar';
import { LiveCameraModal } from '@/components/LiveCameraModal';

const HINDI_HISTORY_STORAGE_KEY = 'toolimg_hindi_ocr_history';
const MAX_HINDI_BATCH_FILES = 5;

interface HindiQueueEntry {
  id: string;
  originalFile: File;
  current: InspectedImage;
  rotateDeg: 0 | 90 | 180 | 270;
  highContrast: boolean;
  cropMarginPct: number;
}

function buildCsvPayload(rawText: string): string {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const csvRows = lines.map((line) => {
    if (line.includes('|')) {
      const cells = line
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((c) => c.trim());
      if (cells.every((c) => /^[-:]+$/.test(c))) return null;
      return cells.map((c) => `"${c.replace(/"/g, '""')}"`).join(',');
    }
    if (line.includes(',')) return line;
    return `"${line.replace(/"/g, '""')}"`;
  });
  return '\uFEFF' + csvRows.filter((r): r is string => r !== null).join('\n');
}

const STARTER_HTML = `<div class="card">
  <span class="pill">Client-Side Export</span>
  <h1>Ship crisp social graphics from raw HTML &amp; CSS</h1>
  <p>Edit this markup or paste your own card, badge, or invoice layout to render a Retina PNG instantly.</p>
  <div class="meta">
    <span>toolimg.online</span>
    <span>&middot;</span>
    <span>800 &times; 450 px</span>
  </div>
</div>`;

const STARTER_CSS = `.card {
  width: 100%;
  height: 100%;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: linear-gradient(135deg, #111827 0%, #7C2D12 55%, #EA580C 100%);
  color: #FFFFFF;
}
.pill {
  display: inline-block;
  width: fit-content;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 237, 213, 0.18);
  color: #FDBA74;
  font-size: 14px;
  font-weight: 600;
}
h1 {
  margin: 20px 0 12px;
  font-size: 38px;
  line-height: 1.15;
  letter-spacing: -0.02em;
}
p {
  margin: 0;
  font-size: 18px;
  line-height: 1.5;
  color: #F3F4F6;
}
.meta {
  display: flex;
  gap: 10px;
  font-size: 14px;
  color: #FED7AA;
  font-weight: 600;
}`;

function renderSplitHeadline(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) {
    return <span className="text-orange-gradient">{title}</span>;
  }
  const splitAt = Math.max(1, Math.ceil(words.length / 2));
  const lead = words.slice(0, splitAt).join(' ');
  const accent = words.slice(splitAt).join(' ');
  return (
    <>
      <span>{lead} </span>
      <span className="text-orange-gradient">{accent}</span>
    </>
  );
}

export function CreatorToolWorkspace({
  tool,
  locale = 'en',
}: {
  tool: CreatorToolRoute;
  locale?: 'en' | 'de' | 'hi';
}) {
  const isDe = locale === 'de' && tool.mode === 'handwriting-to-text';
  const isHi = locale === 'hi' && tool.mode === 'hindi-handwriting-to-text';
  const isHindiTool = tool.mode === 'hindi-handwriting-to-text';
  const { pendingFile, setPendingFile } = useImageSession();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const addPageInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ttsCacheRef = useRef<Map<string, string>>(new Map());

  const [sourceImage, setSourceImage] = useState<InspectedImage | null>(null);
  const [hindiQueue, setHindiQueue] = useState<HindiQueueEntry[]>([]);
  const [activeQueueIdx, setActiveQueueIdx] = useState<number>(0);
  const [isTransformingImage, setIsTransformingImage] = useState<boolean>(false);
  const [showPreScanPreview, setShowPreScanPreview] = useState<boolean>(true);
  const [preScanLightboxOpen, setPreScanLightboxOpen] = useState<boolean>(false);
  const [preScanEffectNotice, setPreScanEffectNotice] = useState<string | null>(null);
  const [cameraModalOpen, setCameraModalOpen] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<string | null>(null);
  const [splitView, setSplitView] = useState<boolean>(true);
  const [imageZoom, setImageZoom] = useState<boolean>(false);
  const [ttsLoadingTarget, setTtsLoadingTarget] = useState<'original' | 'ai' | null>(null);
  const [ttsPlayingTarget, setTtsPlayingTarget] = useState<'original' | 'ai' | null>(null);
  const [ttsError, setTtsError] = useState<string | null>(null);
  const [scanHistory, setScanHistory] = useState<SavedHindiScanItem[]>([]);

  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [textOutput, setTextOutput] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Separate state for AI-edited output so the original extracted text remains intact
  const [aiEditedText, setAiEditedText] = useState<string | null>(null);
  const [previousAiEditedText, setPreviousAiEditedText] = useState<string | null>(null);
  const [aiEditLabel, setAiEditLabel] = useState<string | null>(null);
  const [aiCopied, setAiCopied] = useState(false);

  // Specific options
  const [scanSource, setScanSource] = useState<'notes' | 'whiteboard' | 'forms'>('notes');
  const [hindiOutputMode, setHindiOutputMode] = useState<
    'unicode' | 'translate' | 'hinglish'
  >('unicode');
  const [customInstruction, setCustomInstruction] = useState<string>('');
  const [editInstruction, setEditInstruction] = useState<string>('');
  const [isRefining, setIsRefining] = useState<boolean>(false);
  const [refineError, setRefineError] = useState<string | null>(null);
  const [featureModalOpen, setFeatureModalOpen] = useState<boolean>(false);
  const [codeStack, setCodeStack] = useState<
    'html-tailwind' | 'react-tailwind' | 'html-css'
  >('html-tailwind');
  const [codeTab, setCodeTab] = useState<'code' | 'preview'>('code');
  const [promptStyle, setPromptStyle] = useState<
    'midjourney' | 'stable-diffusion' | 'video' | 'json'
  >('midjourney');

  // HTML-to-Image state
  const [htmlInput, setHtmlInput] = useState(STARTER_HTML);
  const [cssInput, setCssInput] = useState(STARTER_CSS);
  const [canvasWidth, setCanvasWidth] = useState(800);
  const [canvasHeight, setCanvasHeight] = useState(450);
  const [renderScale, setRenderScale] = useState<1 | 2>(2);
  const [renderFormat, setRenderFormat] = useState<
    'image/png' | 'image/jpeg' | 'image/webp'
  >('image/png');
  const [renderedUrl, setRenderedUrl] = useState<string | null>(null);
  const [renderedMeta, setRenderedMeta] = useState<{
    sizeBytes: number;
    width: number;
    height: number;
    ext: string;
  } | null>(null);

  const persistHistory = useCallback((items: SavedHindiScanItem[]) => {
    setScanHistory(items);
    try {
      window.localStorage.setItem(
        HINDI_HISTORY_STORAGE_KEY,
        JSON.stringify(items)
      );
    } catch {
      // Ignore quota / privacy mode storage errors
    }
  }, []);

  useEffect(() => {
    const cacheMap = ttsCacheRef.current;
    if (!isHindiTool) {
      return () => {
        if (audioElRef.current) {
          audioElRef.current.pause();
          audioElRef.current = null;
        }
        cacheMap.forEach((url) => URL.revokeObjectURL(url));
        cacheMap.clear();
      };
    }
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const raw = window.localStorage.getItem(HINDI_HISTORY_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as SavedHindiScanItem[];
        if (Array.isArray(parsed)) {
          setScanHistory(parsed.slice(0, 10));
        }
      } catch {
        // Ignore corrupt local history
      }
    });
    return () => {
      active = false;
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      cacheMap.forEach((url) => URL.revokeObjectURL(url));
      cacheMap.clear();
    };
  }, [isHindiTool]);

  useEffect(() => {
    if (!preScanLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreScanLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [preScanLightboxOpen]);

  const stopSpeech = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
      audioElRef.current = null;
    }
    setTtsLoadingTarget(null);
    setTtsPlayingTarget(null);
  }, []);

  const loadHindiFiles = useCallback(
    async (files: File[], append = false, source: string = 'upload') => {
      const validFiles = files.filter(
        (f) =>
          f.type.startsWith('image/') ||
          f.type === 'application/pdf' ||
          /\.(png|jpe?g|webp|heic|heif|pdf)$/i.test(f.name)
      );
      if (validFiles.length === 0) {
        setErrorMsg(
          isHi
            ? 'Kripya PNG, JPG, WebP photo ya PDF file select karein.'
            : 'Please select a PNG, JPG, WebP image or PDF document.'
        );
        return;
      }

      setErrorMsg(null);
      setRefineError(null);
      setTtsError(null);
      setPreScanEffectNotice(null);
      stopSpeech();

      if (!append) {
        setTextOutput('');
        setAiEditedText(null);
        setPreviousAiEditedText(null);
        setAiEditLabel(null);
      }

      try {
        const existingCount = append ? hindiQueue.length : 0;
        const availableSlots = Math.max(0, MAX_HINDI_BATCH_FILES - existingCount);
        const filesToProcess = validFiles.slice(0, availableSlots);

        if (filesToProcess.length === 0) {
          setErrorMsg(
            isHi
              ? `Ek batch me maximum ${MAX_HINDI_BATCH_FILES} pages upload kar sakte hain.`
              : `Maximum ${MAX_HINDI_BATCH_FILES} pages allowed per batch.`
          );
          return;
        }

        const newEntries: HindiQueueEntry[] = [];
        for (let i = 0; i < filesToProcess.length; i++) {
          const f = filesToProcess[i];
          const inspected = await inspectImageFile(f);
          newEntries.push({
            id: `${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
            originalFile: f,
            current: inspected,
            rotateDeg: 0,
            highContrast: false,
            cropMarginPct: 0,
          });
        }

        if (append) {
          const nextQueue = [...hindiQueue, ...newEntries];
          setHindiQueue(nextQueue);
          const nextIdx = hindiQueue.length;
          setActiveQueueIdx(nextIdx);
          setSourceImage(newEntries[0].current);
        } else {
          hindiQueue.forEach((entry) => {
            if (entry.current.previewUrl) {
              URL.revokeObjectURL(entry.current.previewUrl);
            }
          });
          setHindiQueue(newEntries);
          setActiveQueueIdx(0);
          setSourceImage(newEntries[0].current);
        }
        setShowPreScanPreview(true);
        trackToolEvent('tool_file_selected', {
          tool: tool.mode,
          file_format: newEntries[0]?.current.formatLabel || 'IMAGE',
          count: newEntries.length,
          source,
          locale,
        });
      } catch {
        setErrorMsg(
          isHi
            ? 'Yeh file load nahi ho saki. Kripya doosri photo ya PDF try karein.'
            : 'Could not load this file. Please try another photo or PDF.'
        );
      }
    },
    [hindiQueue, isHi, locale, stopSpeech, tool.mode]
  );

  const loadFile = useCallback(
    async (file: File, source: string = 'upload') => {
      if (isHindiTool) {
        await loadHindiFiles([file], false, source);
        return;
      }
      setErrorMsg(null);
      setRefineError(null);
      setTtsError(null);
      setTextOutput('');
      setAiEditedText(null);
      setPreviousAiEditedText(null);
      setAiEditLabel(null);
      try {
        const inspected = await inspectImageFile(file);
        setSourceImage((prev) => {
          if (prev?.previewUrl) URL.revokeObjectURL(prev.previewUrl);
          return inspected;
        });
        trackToolEvent('tool_file_selected', {
          tool: tool.mode,
          file_format: inspected.formatLabel,
          source,
          locale,
        });
      } catch {
        setErrorMsg(
          isDe
            ? 'Diese Bilddatei konnte nicht geladen werden.'
            : isHi
            ? 'Yeh photo load nahi ho saki. Kripya doosri file try karein.'
            : 'Could not load this image file.'
        );
      }
    },
    [isDe, isHi, isHindiTool, loadHindiFiles, locale, tool.mode]
  );

  const updateActiveHindiTransform = async (patch: {
    rotateDeg?: 0 | 90 | 180 | 270;
    highContrast?: boolean;
    cropMarginPct?: number;
  }) => {
    const entry = hindiQueue[activeQueueIdx];
    if (!entry || entry.current.formatLabel === 'PDF' || isTransformingImage) {
      return;
    }

    const nextRotate = patch.rotateDeg ?? entry.rotateDeg;
    const nextContrast = patch.highContrast ?? entry.highContrast;
    const nextCrop = patch.cropMarginPct ?? entry.cropMarginPct;

    setIsTransformingImage(true);
    setErrorMsg(null);
    try {
      const transformedFile = await transformImageForOcr(entry.originalFile, {
        rotateDeg: nextRotate,
        highContrast: nextContrast,
        cropMarginPct: nextCrop,
      });
      const inspected = await inspectImageFile(transformedFile);

      if (entry.current.previewUrl) {
        URL.revokeObjectURL(entry.current.previewUrl);
      }

      const updatedEntry: HindiQueueEntry = {
        ...entry,
        current: inspected,
        rotateDeg: nextRotate,
        highContrast: nextContrast,
        cropMarginPct: nextCrop,
      };
      setHindiQueue((prev) =>
        prev.map((item, idx) => (idx === activeQueueIdx ? updatedEntry : item))
      );
      setSourceImage(inspected);
      setShowPreScanPreview(true);
      if (nextRotate === 0 && !nextContrast && nextCrop === 0) {
        setPreScanEffectNotice(null);
      } else {
        setPreScanEffectNotice(
          isHi
            ? 'Photo effect apply ho gaya hai — neeche preview me verify karein.'
            : 'Pre-scan effect applied — inspect the updated preview below before extracting.'
        );
      }
    } catch {
      setErrorMsg(
        isHi
          ? 'Photo edit karne me dikkat aayi. Kripya dobara try karein.'
          : 'Could not apply image enhancement.'
      );
    } finally {
      setIsTransformingImage(false);
    }
  };

  const removeHindiQueueItem = (idxToRemove: number) => {
    const removed = hindiQueue[idxToRemove];
    if (removed?.current.previewUrl) {
      URL.revokeObjectURL(removed.current.previewUrl);
    }
    const next = hindiQueue.filter((_, idx) => idx !== idxToRemove);
    setHindiQueue(next);
    if (next.length === 0) {
      setActiveQueueIdx(0);
      setSourceImage(null);
    } else {
      const nextIdx = Math.min(activeQueueIdx, next.length - 1);
      setActiveQueueIdx(nextIdx);
      setSourceImage(next[nextIdx].current);
    }
  };

  useEffect(() => {
    if (!pendingFile || tool.mode === 'html-to-image') return;
    let active = true;
    const fileToLoad = pendingFile;
    Promise.resolve().then(() => {
      if (!active) return;
      setPendingFile(null);
      void loadFile(fileToLoad, 'session');
    });
    return () => {
      active = false;
    };
  }, [pendingFile, setPendingFile, loadFile, tool.mode]);

  useEffect(() => {
    if (tool.mode === 'html-to-image') return;
    const onPaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            void loadFile(file, 'paste');
            break;
          }
        }
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [loadFile, tool.mode]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files ?? []);
    if (fileList.length > 0) {
      if (isHindiTool) {
        void loadHindiFiles(fileList, false, 'upload');
      } else {
        void loadFile(fileList[0], 'upload');
      }
    }
    e.target.value = '';
  };

  const handleAddPageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = Array.from(e.target.files ?? []);
    if (fileList.length > 0) {
      void loadHindiFiles(fileList, true, 'upload');
    }
    e.target.value = '';
  };

  const handleCameraFallbackChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      void loadHindiFiles([file], hindiQueue.length > 0, 'camera');
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const fileList = Array.from(e.dataTransfer.files ?? []);
    if (fileList.length > 0) {
      if (isHindiTool) {
        void loadHindiFiles(fileList, false, 'drop');
      } else {
        void loadFile(fileList[0], 'drop');
      }
    }
  };

  const handleTrySample = async () => {
    setErrorMsg(null);
    let sample: File;
    if (tool.mode === 'handwriting-to-text') {
      sample = isDe
        ? await createSampleGermanHandwritingFile()
        : await createSampleHandwritingFile();
    } else if (tool.mode === 'hindi-handwriting-to-text') {
      sample = await createSampleHindiHandwritingFile();
    } else if (tool.mode === 'image-to-code') {
      sample = await createSampleUiScreenshotFile();
    } else {
      sample = await createSampleImageFile();
    }
    trackToolEvent('tool_sample_loaded', { tool: tool.mode, locale });
    await loadFile(sample, 'sample');
  };

  const handleCopy = async () => {
    if (!textOutput) return;
    try {
      await navigator.clipboard.writeText(textOutput);
      setCopied(true);
      trackToolEvent('tool_output_copied', {
        tool: tool.mode,
        variant: 'primary',
        locale,
      });
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleCopyAi = async () => {
    if (!aiEditedText) return;
    try {
      await navigator.clipboard.writeText(aiEditedText);
      setAiCopied(true);
      trackToolEvent('tool_output_copied', {
        tool: tool.mode,
        variant: 'ai_edited',
        locale,
      });
      setTimeout(() => setAiCopied(false), 1500);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleToggleSpeech = async (target: 'original' | 'ai' = 'original') => {
    if (ttsPlayingTarget === target) {
      stopSpeech();
      return;
    }

    const rawText = target === 'ai' ? aiEditedText ?? '' : textOutput;
    const trimmed = rawText.trim();
    if (!trimmed) return;

    stopSpeech();
    setTtsError(null);

    const playAudioUrl = async (url: string) => {
      const audio = new Audio(url);
      audioElRef.current = audio;
      audio.onended = () => {
        if (audioElRef.current === audio) {
          audioElRef.current = null;
        }
        setTtsPlayingTarget(null);
      };
      audio.onerror = () => {
        if (audioElRef.current === audio) {
          audioElRef.current = null;
        }
        setTtsPlayingTarget(null);
        setTtsError(
          isHi
            ? 'Audio playback me samasya aayi. Dobara koshish karein.'
            : 'Audio playback failed. Please try again.'
        );
      };
      setTtsPlayingTarget(target);
      await audio.play();
    };

    const cacheKey = `${locale}:${trimmed.slice(0, 2400)}`;
    const cachedUrl = ttsCacheRef.current.get(cacheKey);
    if (cachedUrl) {
      try {
        await playAudioUrl(cachedUrl);
      } catch {
        setTtsPlayingTarget(null);
        setTtsError(
          isHi
            ? 'Browser ne audio playback block kiya. Dubara click karein.'
            : 'Audio playback was interrupted. Click Listen again.'
        );
      }
      return;
    }

    setTtsLoadingTarget(target);
    try {
      const response = await fetch('/api/gemini/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: trimmed,
          locale,
        }),
      });
      const payload = (await response.json()) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
      };
      if (!response.ok || !payload.audioBase64) {
        throw new Error(payload.error || 'TTS_FAILED');
      }

      const binary = atob(payload.audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: payload.mimeType || 'audio/wav' });
      const objectUrl = URL.createObjectURL(blob);

      if (ttsCacheRef.current.size >= 10) {
        const firstKey = ttsCacheRef.current.keys().next().value;
        if (firstKey) {
          const oldUrl = ttsCacheRef.current.get(firstKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          ttsCacheRef.current.delete(firstKey);
        }
      }
      ttsCacheRef.current.set(cacheKey, objectUrl);
      setTtsLoadingTarget(null);
      await playAudioUrl(objectUrl);
    } catch {
      setTtsLoadingTarget(null);
      setTtsPlayingTarget(null);
      setTtsError(
        isHi
          ? 'Natural voice abhi load nahi ho payi. Kripya thodi der me dobara Listen dabayein.'
          : 'Could not generate natural voice narration right now. Please try again.'
      );
    }
  };

  const handleSavePdf = (sourceText?: string) => {
    const content = (sourceText ?? textOutput).trim();
    if (!content) return;
    const escapedText = content
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.setAttribute('aria-hidden', 'true');
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (!doc || !iframe.contentWindow) {
      iframe.remove();
      return;
    }
    doc.open();
    doc.write(`<!doctype html><html lang="hi"><head><meta charset="utf-8" /><title>Hindi Notes - toolimg.online</title><style>
      @page { margin: 18mm; }
      body { font-family: "Noto Sans Devanagari", "Mangal", Arial, sans-serif; font-size: 13pt; line-height: 1.75; color: #111827; }
      header { font-size: 9pt; color: #6B7280; border-bottom: 1px solid #E5E7EB; padding-bottom: 8px; margin-bottom: 16px; }
      pre { font-family: inherit; white-space: pre-wrap; word-break: break-word; margin: 0; }
    </style></head><body><header>Extracted via toolimg.online — Hindi Handwriting to Text Converter</header><pre>${escapedText}</pre></body></html>`);
    doc.close();
    trackToolEvent('tool_output_downloaded', {
      tool: tool.mode,
      format: 'pdf',
      locale,
    });
    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } finally {
        setTimeout(() => iframe.remove(), 1200);
      }
    }, 200);
  };

  const runVisionTool = async () => {
    if (tool.mode === 'html-to-image') return;
    const itemsToScan = isHindiTool
      ? hindiQueue.map((q) => q.current)
      : sourceImage
      ? [sourceImage]
      : [];
    if (itemsToScan.length === 0) return;

    setIsProcessing(true);
    setErrorMsg(null);
    setTtsError(null);
    setTextOutput('');
    setAiEditedText(null);
    setPreviousAiEditedText(null);
    setAiEditLabel(null);
    setScanProgress(null);
    stopSpeech();

    try {
      const pageOutputs: string[] = [];

      for (let i = 0; i < itemsToScan.length; i++) {
        const item = itemsToScan[i];
        if (itemsToScan.length > 1) {
          setScanProgress(
            isHi
              ? `Page ${i + 1} / ${itemsToScan.length} scan ho raha hai...`
              : `Scanning Page ${i + 1} of ${itemsToScan.length}...`
          );
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 14_500);
        try {
          const { blob, mimeType } = await prepareVisionImagePayload(item.file);

          const formData = new FormData();
          formData.append('tool', tool.mode);
          formData.append(
            'image',
            new File(
              [blob],
              mimeType === 'application/pdf' ? 'document.pdf' : 'vision-input.jpg',
              { type: mimeType }
            )
          );
          formData.append(
            'options',
            JSON.stringify({
              codeStack,
              promptStyle,
              scanSource,
              hindiOutputMode,
              ocrLanguage: isDe ? 'de' : 'en',
              customInstruction: isHindiTool
                ? customInstruction.trim()
                : undefined,
            })
          );

          const response = await fetch('/api/gemini/vision', {
            method: 'POST',
            signal: controller.signal,
            body: formData,
          });

          const rawText = await response.text();
          let payload: { result?: string; error?: string } = {};
          try {
            payload = JSON.parse(rawText) as { result?: string; error?: string };
          } catch {
            throw new Error('INVALID_RESPONSE');
          }

          if (!response.ok || payload.error) {
            throw new Error('HIGH_DEMAND');
          }

          const cleaned = (payload.result ?? '')
            .trim()
            .replace(/^```[a-zA-Z]*\s*\n?/, '')
            .replace(/\n?```\s*$/, '')
            .trim();

          if (!cleaned) {
            throw new Error('EMPTY_RESULT');
          }

          pageOutputs.push(
            itemsToScan.length > 1
              ? `--- Page ${i + 1}: ${item.name} ---\n\n${cleaned}`
              : cleaned
          );
        } finally {
          clearTimeout(timeoutId);
        }
      }

      const finalOutput = pageOutputs.join('\n\n');
      setTextOutput(finalOutput);
      setAiEditedText(null);
      setPreviousAiEditedText(null);
      setAiEditLabel(null);
      setRefineError(null);
      trackToolEvent('tool_process_complete', {
        tool: tool.mode,
        pages: itemsToScan.length,
        output_type: tool.mode === 'image-to-code' ? 'code' : 'text',
        locale,
      });

      if (isHindiTool && finalOutput.trim()) {
        const label =
          itemsToScan.length > 1
            ? `${itemsToScan.length} Pages (${itemsToScan[0].name})`
            : itemsToScan[0].name;
        const newEntry: SavedHindiScanItem = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          fileName: label,
          text: finalOutput,
          wordCount: finalOutput.trim().split(/\s+/).filter(Boolean).length,
          createdAt: Date.now(),
        };
        persistHistory([newEntry, ...scanHistory].slice(0, 10));
      }
    } catch {
      setTextOutput('');
      setErrorMsg(
        isDe
          ? 'Dieses Tool ist derzeit stark ausgelastet. Bitte versuchen Sie es später erneut.'
          : isHi
          ? 'Is tool par abhi heavy demand hai. Kripya thodi der baad dobara koshish karein.'
          : 'This tool is in high demand. Please try later.'
      );
    } finally {
      setScanProgress(null);
      setIsProcessing(false);
    }
  };

  const runAiRefine = async (overrideInstruction?: string) => {
    const instruction = (overrideInstruction ?? editInstruction).trim();
    const baseText = (aiEditedText ?? textOutput).trim();
    if (!baseText || !instruction) return;

    setIsRefining(true);
    setRefineError(null);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 14_500);

    try {
      const response = await fetch('/api/gemini/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          currentText: baseText,
          instruction,
        }),
      });
      const data = (await response.json()) as {
        result?: string;
        error?: string;
      };
      if (!response.ok || !data.result) {
        throw new Error(data.error || 'REFINE_FAILED');
      }

      setPreviousAiEditedText(aiEditedText);
      setAiEditedText(data.result.trim());
      setAiEditLabel(instruction);
      if (!overrideInstruction) {
        setEditInstruction('');
      }
    } catch {
      setRefineError(
        isHi
          ? 'AI editing abhi busy hai. Kripya thodi der baad dobara koshish karein.'
          : 'AI editing is currently busy. Please try again in a moment.'
      );
    } finally {
      clearTimeout(timeoutId);
      setIsRefining(false);
    }
  };

  const runHtmlToImage = async () => {
    setIsProcessing(true);
    setErrorMsg(null);
    try {
      const res = await renderHtmlToImageBlob({
        html: htmlInput,
        css: cssInput,
        width: canvasWidth,
        height: canvasHeight,
        scale: renderScale,
        format: renderFormat,
        backgroundColor: '#FFFFFF',
      });
      setRenderedUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(res.blob);
      });
      setRenderedMeta({
        sizeBytes: res.blob.size,
        width: res.pixelWidth,
        height: res.pixelHeight,
        ext:
          renderFormat === 'image/jpeg'
            ? 'jpg'
            : renderFormat === 'image/webp'
            ? 'webp'
            : 'png',
      });
      trackToolEvent('tool_process_complete', {
        tool: tool.mode,
        output_type: 'image',
        format: renderFormat,
      });
    } catch {
      setErrorMsg(
        'Could not render this HTML snippet. Ensure all tags are properly structured.'
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const previewHtmlDocument = `<!doctype html><html><head><style>body{margin:0;font-family:system-ui,-apple-system,sans-serif;}${cssInput}</style></head><body>${htmlInput}</body></html>`;

  return (
    <div className="hero-orange-glow py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280]"
          >
            {tool.mode === 'handwriting-to-text' ||
            tool.mode === 'hindi-handwriting-to-text' ? (
              <Link
                href="/ocr"
                className="inline-flex items-center gap-1 font-medium text-[#111827] hover:text-[#EA580C]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isDe ? 'OCR-Archiv' : 'OCR Archive'}</span>
              </Link>
            ) : tool.mode === 'image-to-code' ||
              tool.mode === 'gemini-image-to-prompt' ? (
              <Link
                href="/ocr"
                className="inline-flex items-center gap-1 font-medium text-[#111827] hover:text-[#EA580C]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>OCR Archive</span>
              </Link>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-1 font-medium text-[#111827] hover:text-[#EA580C]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Tools</span>
              </Link>
            )}
            <span aria-hidden="true">/</span>
            <span className="text-[#9CA3AF]">
              {isHi ? 'Hindi Handwriting to Text (हिन्दी)' : tool.title}
            </span>
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-medium text-[#059669]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isHi ? 'AI Devanagari OCR' : tool.badge}</span>
          </span>

          {tool.mode === 'handwriting-to-text' && (
            <OcrLanguageSwitcher currentLocale={locale} toolMode="handwriting-to-text" />
          )}
          {tool.mode === 'hindi-handwriting-to-text' && (
            <>
              <OcrLanguageSwitcher
                currentLocale={locale}
                toolMode="hindi-handwriting-to-text"
              />
              <button
                type="button"
                onClick={() => setFeatureModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1 text-xs font-semibold text-[#C2410C] transition-colors hover:bg-[#FFEDD5]"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'Request Feature (24h)'
                    : 'Request a Feature (24h)'}
                </span>
              </button>
            </>
          )}
        </div>

        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            {renderSplitHeadline(tool.h1Title ?? tool.title)}
          </h1>
          {(isHindiTool || tool.mode === 'handwriting-to-text') && (
            <p className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-tight text-[#059669] sm:text-sm">
              <span>{isDe ? '100% Kostenlos' : '100% Free'}</span>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                &middot;
              </span>
              <span>{isDe ? 'Ohne Anmeldung' : 'No Login / Signup'}</span>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                &middot;
              </span>
              <span>{isDe ? 'Unbegrenzt nutzbar' : 'Unlimited Use'}</span>
              <span aria-hidden="true" className="text-[#D1D5DB]">
                &middot;
              </span>
              <span className="text-[#EA580C]">
                {isHindiTool
                  ? 'AI Editing, Batch OCR, PDF & Camera Scan'
                  : isDe
                  ? 'Schreibschrift, Tafeln & Formulare → .TXT'
                  : 'Cursive, Notebooks, Whiteboards & Instant .TXT'}
              </span>
            </p>
          )}
          <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[#6B7280] sm:text-base">
            {tool.description}
          </p>
        </div>

        {/* Horizontal Format / Mode Strip Above Upload Box */}
        {tool.mode === 'handwriting-to-text' && (
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
              {isDe ? 'Scan-Modus:' : 'Scan Preset:'}
            </span>
            {[
              {
                id: 'notes' as const,
                label: isDe ? 'Notizbuch & Schreibschrift' : 'Notebook & Cursive',
              },
              {
                id: 'whiteboard' as const,
                label: isDe ? 'Whiteboard & Vorlesung' : 'Whiteboard & Lecture',
              },
              {
                id: 'forms' as const,
                label: isDe ? 'Formulare & Belege' : 'Forms & Receipts',
              },
            ].map((opt) => {
              const active = scanSource === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScanSource(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C] shadow-[0_1px_3px_rgba(249,115,22,0.15)]'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#FDBA74]'
                  }`}
                >
                  {active && <Check className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {tool.mode === 'hindi-handwriting-to-text' && (
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Devanagari Mode:
            </span>
            {[
              { id: 'unicode' as const, label: 'Hindi Unicode Only' },
              { id: 'translate' as const, label: 'Hindi + English Translation' },
              { id: 'hinglish' as const, label: 'Hindi + Hinglish Script' },
            ].map((opt) => {
              const active = hindiOutputMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setHindiOutputMode(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C] shadow-[0_1px_3px_rgba(249,115,22,0.15)]'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#FDBA74]'
                  }`}
                >
                  {active && <Check className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {tool.mode === 'image-to-code' && (
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Format:
            </span>
            {[
              { id: 'html-tailwind' as const, label: 'HTML + Tailwind CSS' },
              { id: 'react-tailwind' as const, label: 'React JSX + Tailwind' },
              { id: 'html-css' as const, label: 'HTML + Vanilla CSS' },
            ].map((opt) => {
              const active = codeStack === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setCodeStack(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C] shadow-[0_1px_3px_rgba(249,115,22,0.15)]'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#FDBA74]'
                  }`}
                >
                  {active && <Check className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {tool.mode === 'gemini-image-to-prompt' && (
          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
              Style:
            </span>
            {[
              { id: 'midjourney' as const, label: 'Midjourney / Flux' },
              { id: 'stable-diffusion' as const, label: 'Stable Diffusion Tags' },
              { id: 'video' as const, label: 'AI Video Prompt' },
              { id: 'json' as const, label: 'JSON Schema' },
            ].map((opt) => {
              const active = promptStyle === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPromptStyle(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                      : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#FDBA74]'
                  }`}
                >
                  {active && <Check className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* HTML TO IMAGE WORKSPACE */}
        {tool.mode === 'html-to-image' ? (
          <div className="mx-auto mt-6 max-w-4xl space-y-5 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_8px_30px_-10px_rgba(17,24,39,0.08)] sm:p-7">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  HTML Markup
                </label>
                <textarea
                  rows={10}
                  value={htmlInput}
                  onChange={(e) => setHtmlInput(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3 font-mono text-xs text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111827]">
                  CSS Styles
                </label>
                <textarea
                  rows={10}
                  value={cssInput}
                  onChange={(e) => setCssInput(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3 font-mono text-xs text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Export Options Bar */}
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[#F3F4F6] pt-5">
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#6B7280]">
                    Width (px)
                  </label>
                  <input
                    type="number"
                    min={200}
                    max={2400}
                    value={canvasWidth}
                    onChange={(e) =>
                      setCanvasWidth(Math.max(200, Number(e.target.value) || 800))
                    }
                    className="mt-1 h-9 w-24 rounded-xl border border-[#E5E7EB] bg-white px-2.5 font-mono text-xs text-[#111827] tabular-nums focus:border-[#F97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B7280]">
                    Height (px)
                  </label>
                  <input
                    type="number"
                    min={150}
                    max={2400}
                    value={canvasHeight}
                    onChange={(e) =>
                      setCanvasHeight(Math.max(150, Number(e.target.value) || 450))
                    }
                    className="mt-1 h-9 w-24 rounded-xl border border-[#E5E7EB] bg-white px-2.5 font-mono text-xs text-[#111827] tabular-nums focus:border-[#F97316] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B7280]">
                    Scale
                  </label>
                  <div className="mt-1 flex gap-1.5">
                    {([1, 2] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setRenderScale(s)}
                        className={`h-9 rounded-xl border px-3 font-mono text-xs font-semibold ${
                          renderScale === s
                            ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                            : 'border-[#E5E7EB] bg-white text-[#4B5563]'
                        }`}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B7280]">
                    Format
                  </label>
                  <div className="mt-1 flex gap-1.5">
                    {(['image/png', 'image/jpeg', 'image/webp'] as const).map(
                      (fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setRenderFormat(fmt)}
                          className={`h-9 rounded-xl border px-3 text-xs font-semibold ${
                            renderFormat === fmt
                              ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                              : 'border-[#E5E7EB] bg-white text-[#4B5563]'
                          }`}
                        >
                          {fmt === 'image/png'
                            ? 'PNG'
                            : fmt === 'image/jpeg'
                            ? 'JPG'
                            : 'WebP'}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={isProcessing}
                onClick={runHtmlToImage}
                className="btn-orange-gradient inline-flex min-h-[42px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all disabled:opacity-50"
              >
                {isProcessing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                <span>Render Image</span>
              </button>
            </div>

            {errorMsg && (
              <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {errorMsg}
              </p>
            )}

            {/* Live Preview */}
            <div>
              <p className="mb-2 text-xs font-medium text-[#6B7280]">
                Live Sandbox Preview ({canvasWidth} &times; {canvasHeight} px):
              </p>
              <div className="overflow-x-auto rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3">
                <iframe
                  title="HTML to Image Preview"
                  sandbox=""
                  srcDoc={previewHtmlDocument}
                  style={{ width: `${canvasWidth}px`, height: `${canvasHeight}px` }}
                  className="mx-auto block rounded-lg border border-[#E5E7EB] bg-white"
                />
              </div>
            </div>

            {renderedUrl && renderedMeta && (
              <div className="card-orange-sheen flex flex-col gap-4 rounded-xl border border-[#FED7AA] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={renderedUrl}
                    alt="Rendered HTML output"
                    referrerPolicy="no-referrer"
                    className="h-20 w-28 rounded-xl border border-[#E5E7EB] bg-white object-contain p-1"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#111827]">
                      Rendered Successfully
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-medium text-[#059669] tabular-nums">
                      {formatBytes(renderedMeta.sizeBytes)} &middot;{' '}
                      {renderedMeta.width} &times; {renderedMeta.height} px
                    </p>
                  </div>
                </div>
                <a
                  href={renderedUrl}
                  download={`html-render.${renderedMeta.ext}`}
                  onClick={() =>
                    trackToolEvent('tool_output_downloaded', {
                      tool: tool.mode,
                      format: renderedMeta.ext,
                    })
                  }
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#059669] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#047857]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download .{renderedMeta.ext.toUpperCase()}</span>
                </a>
              </div>
            )}
          </div>
        ) : (
          /* VISION OCR / CODE / PROMPT WORKSPACE */
          <div className="mx-auto mt-6 max-w-4xl">
            <input
              ref={fileInputRef}
              type="file"
              multiple={isHindiTool}
              accept={isHindiTool ? 'image/*,.pdf,application/pdf,.heic,.heif' : 'image/*'}
              onChange={handleFileChange}
              className="sr-only"
            />
            {isHindiTool && (
              <>
                <input
                  ref={addPageInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf,application/pdf,.heic,.heif"
                  onChange={handleAddPageChange}
                  className="sr-only"
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleCameraFallbackChange}
                  className="sr-only"
                />
              </>
            )}

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dotted px-5 py-8 text-center transition-all ${
                isDragging
                  ? 'border-[#F97316] bg-[#FFF7ED]/50 ring-4 ring-[#F97316]/15'
                  : 'border-[#D1D5DB] bg-white hover:border-[#FDBA74]'
              }`}
            >
              {isHindiTool && hindiQueue.length > 0 ? (
                <div className="w-full space-y-4 text-left">
                  {/* Active File Summary + Batch / Camera Buttons */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3.5">
                      {hindiQueue[activeQueueIdx]?.current.previewUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={hindiQueue[activeQueueIdx].current.previewUrl ?? ''}
                          alt={hindiQueue[activeQueueIdx].current.name}
                          referrerPolicy="no-referrer"
                          className="h-14 w-14 shrink-0 rounded-xl border border-[#E5E7EB] bg-white object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#FED7AA] bg-[#FFF7ED] text-[#EA580C]">
                          <FileText className="h-6 w-6" aria-hidden="true" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#111827]">
                          {hindiQueue[activeQueueIdx]?.originalFile.name}
                          {hindiQueue.length > 1
                            ? ` (${activeQueueIdx + 1}/${hindiQueue.length})`
                            : ''}
                        </p>
                        <p className="font-mono text-xs text-[#6B7280] tabular-nums">
                          {hindiQueue[activeQueueIdx]?.current.formatLabel} &middot;{' '}
                          {formatBytes(hindiQueue[activeQueueIdx]?.current.sizeBytes ?? 0)}
                          {hindiQueue[activeQueueIdx]?.current.width &&
                          hindiQueue[activeQueueIdx]?.current.height
                            ? ` · ${hindiQueue[activeQueueIdx].current.width} × ${hindiQueue[activeQueueIdx].current.height} px`
                            : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {hindiQueue.length < MAX_HINDI_BATCH_FILES && (
                        <button
                          type="button"
                          onClick={() => addPageInputRef.current?.click()}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {isHi ? 'Page Jodein' : `Add Page (${hindiQueue.length}/${MAX_HINDI_BATCH_FILES})`}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setCameraModalOpen(true)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                      >
                        <Camera className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                        <span>{isHi ? 'Camera Scan' : 'Camera'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#F9FAFB] px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#FFF7ED] hover:text-[#C2410C]"
                      >
                        <ImagePlus className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                        <span>{isHi ? 'Replace' : 'Replace'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Multi-Page Batch Switcher Strip */}
                  {hindiQueue.length > 1 && (
                    <div className="flex flex-wrap items-center gap-2 border-t border-[#F3F4F6] pt-3">
                      <span className="text-[11px] font-semibold text-[#6B7280]">
                        {isHi ? 'Batch Pages:' : 'Batch Queue:'}
                      </span>
                      {hindiQueue.map((entry, idx) => {
                        const active = idx === activeQueueIdx;
                        return (
                          <div
                            key={entry.id}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-medium ${
                              active
                                ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                                : 'border-[#E5E7EB] bg-[#FAFAFA] text-[#4B5563]'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setActiveQueueIdx(idx);
                                setSourceImage(entry.current);
                              }}
                              className="max-w-[140px] truncate"
                            >
                              P{idx + 1}: {entry.originalFile.name}
                            </button>
                            <button
                              type="button"
                              onClick={() => removeHindiQueueItem(idx)}
                              aria-label={`Remove ${entry.originalFile.name}`}
                              className="rounded p-0.5 text-[#9CA3AF] hover:text-red-600"
                            >
                              <X className="h-3 w-3" aria-hidden="true" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Pre-Scan Image Enhancer Toolkit & Live Preview for active non-PDF photo */}
                  {hindiQueue[activeQueueIdx]?.current.formatLabel !== 'PDF' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#F3F4F6] bg-[#FAFAFA] px-3 py-2">
                        <span className="text-[11px] font-semibold text-[#4B5563]">
                          {isHi ? 'Pre-Scan Enhancer:' : 'Pre-Scan Photo Fix:'}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isTransformingImage}
                            onClick={() => {
                              const nextDeg = (((hindiQueue[activeQueueIdx].rotateDeg + 90) %
                                360) as 0 | 90 | 180 | 270);
                              void updateActiveHindiTransform({ rotateDeg: nextDeg });
                            }}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              hindiQueue[activeQueueIdx].rotateDeg !== 0
                                ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                                : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#FDBA74]'
                            }`}
                          >
                            <RotateCw className="h-3 w-3" aria-hidden="true" />
                            <span>
                              Rotate 90°
                              {hindiQueue[activeQueueIdx].rotateDeg !== 0
                                ? ` (${hindiQueue[activeQueueIdx].rotateDeg}°)`
                                : ''}
                            </span>
                          </button>

                          <button
                            type="button"
                            disabled={isTransformingImage}
                            onClick={() =>
                              void updateActiveHindiTransform({
                                highContrast: !hindiQueue[activeQueueIdx].highContrast,
                              })
                            }
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              hindiQueue[activeQueueIdx].highContrast
                                ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                                : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#FDBA74]'
                            }`}
                          >
                            <Contrast className="h-3 w-3" aria-hidden="true" />
                            <span>{isHi ? 'B&W Ink Contrast' : 'B&W Ink Filter'}</span>
                          </button>

                          <button
                            type="button"
                            disabled={isTransformingImage}
                            onClick={() => {
                              const curr = hindiQueue[activeQueueIdx].cropMarginPct;
                              const next = curr === 0 ? 8 : curr === 8 ? 15 : 0;
                              void updateActiveHindiTransform({ cropMarginPct: next });
                            }}
                            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              hindiQueue[activeQueueIdx].cropMarginPct > 0
                                ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                                : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#FDBA74]'
                            }`}
                          >
                            <Crop className="h-3 w-3" aria-hidden="true" />
                            <span>
                              {hindiQueue[activeQueueIdx].cropMarginPct > 0
                                ? `Trimmed ${hindiQueue[activeQueueIdx].cropMarginPct}%`
                                : isHi
                                ? 'Crop Margins'
                                : 'Trim Margins'}
                            </span>
                          </button>

                          {(hindiQueue[activeQueueIdx].rotateDeg !== 0 ||
                            hindiQueue[activeQueueIdx].highContrast ||
                            hindiQueue[activeQueueIdx].cropMarginPct !== 0) && (
                            <button
                              type="button"
                              disabled={isTransformingImage}
                              onClick={() =>
                                void updateActiveHindiTransform({
                                  rotateDeg: 0,
                                  highContrast: false,
                                  cropMarginPct: 0,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-[#6B7280] hover:text-[#111827]"
                            >
                              <RotateCcw className="h-3 w-3" aria-hidden="true" />
                              <span>Reset</span>
                            </button>
                          )}

                          {isTransformingImage && (
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#EA580C]" />
                          )}
                        </div>
                      </div>

                      {hindiQueue[activeQueueIdx]?.current.previewUrl && (
                        <div className="rounded-xl border border-[#FED7AA]/70 bg-[#FFF7ED]/35 p-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-bold text-[#111827]">
                                {isHi
                                  ? 'Pre-Scan Live Preview (Scan se pehle check karein)'
                                  : 'Live Pre-Scan Preview'}
                              </span>
                              {preScanEffectNotice && (
                                <span className="rounded-lg bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-semibold text-[#047857]">
                                  {preScanEffectNotice}
                                </span>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setPreScanLightboxOpen(true)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#111827] hover:border-[#FDBA74] hover:text-[#C2410C]"
                              >
                                <Maximize2 className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />
                                <span>{isHi ? 'Badi Screen' : 'Full View'}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setShowPreScanPreview((v) => !v)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4B5563] hover:text-[#111827]"
                              >
                                {showPreScanPreview ? (
                                  <>
                                    <EyeOff className="h-3 w-3" aria-hidden="true" />
                                    <span>{isHi ? 'Chhupayein' : 'Hide'}</span>
                                  </>
                                ) : (
                                  <>
                                    <Eye className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />
                                    <span>{isHi ? 'Preview Dekhein' : 'Open Preview'}</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>

                          {showPreScanPreview && (
                            <div
                              onClick={() => setPreScanLightboxOpen(true)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setPreScanLightboxOpen(true);
                                }
                              }}
                              aria-label={
                                isHi
                                  ? 'Updated photo preview ko bada karke dekhein'
                                  : 'Click to inspect updated photo in full view'
                              }
                              className="mt-2.5 cursor-zoom-in overflow-hidden rounded-xl border border-[#E5E7EB] bg-white p-2 text-center shadow-2xs"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={hindiQueue[activeQueueIdx].current.previewUrl ?? ''}
                                alt="Updated handwriting photo preview before OCR"
                                referrerPolicy="no-referrer"
                                className="mx-auto max-h-[300px] w-auto rounded-lg object-contain"
                              />
                              <p className="mt-1.5 text-[11px] text-[#6B7280]">
                                {isHi
                                  ? 'Bada karke dekhne ke liye photo par click karein'
                                  : 'Click photo to open full-screen zoom check'}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : sourceImage ? (
                <div className="flex w-full flex-col gap-4 text-left sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3.5">
                    {sourceImage.previewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={sourceImage.previewUrl}
                        alt={sourceImage.name}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 shrink-0 rounded-xl border border-[#E5E7EB] bg-white object-cover"
                      />
                    ) : (
                      <div className="flex shrink-0 items-center justify-center text-[#EA580C]">
                        <UploadCloud className="h-6 w-6" aria-hidden="true" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#111827]">
                        {sourceImage.name}
                      </p>
                      <p className="font-mono text-xs text-[#6B7280] tabular-nums">
                        {sourceImage.formatLabel} &middot;{' '}
                        {formatBytes(sourceImage.sizeBytes)}
                        {sourceImage.width && sourceImage.height
                          ? ` · ${sourceImage.width} × ${sourceImage.height} px`
                          : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#F9FAFB] px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-[#FFF7ED] hover:text-[#C2410C]"
                    >
                      <ImagePlus className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                      <span>{isDe ? 'Bild ändern' : isHi ? 'Photo Badlein' : 'Change Image'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center text-[#EA580C]">
                    <UploadCloud className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#111827]">
                    {isDe
                      ? 'Handschriftliches Bild hierher ziehen, einfügen oder auswählen'
                      : isHi
                      ? 'Apne handwritten notes ki photo, batch (5 pages) ya PDF yahan drop karein'
                      : isHindiTool
                      ? 'Drag & drop handwritten photos (up to 5 pages), PDF, or select from device'
                      : 'Drag & drop, paste or select an image'}
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    {isDe
                      ? 'Unterstützt PNG-, JPG- und WebP-Fotos oder Scans'
                      : isHi
                      ? 'PNG, JPG, WebP, HEIC aur PDF documents support karta hai'
                      : isHindiTool
                      ? 'Supports PNG, JPG, WebP, HEIC, PDF documents, and Live Camera Capture'
                      : 'Supports PNG, JPG, and WebP screenshots or photos'}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-orange-gradient inline-flex min-h-[40px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold"
                    >
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isDe
                          ? 'Hochladen'
                          : isHi
                          ? 'Photos / PDF Upload'
                          : isHindiTool
                          ? 'Upload Photos / PDF'
                          : 'Upload'}
                      </span>
                    </button>

                    {isHindiTool && (
                      <button
                        type="button"
                        onClick={() => setCameraModalOpen(true)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-4 py-2 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5]"
                      >
                        <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isHi ? 'Camera Scan' : 'Camera Scan'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleTrySample}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#F9FAFB] px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-[#FFF7ED] hover:text-[#C2410C]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                      <span>{isDe ? 'Beispiel testen' : isHi ? 'Sample Try Karein' : 'Try Sample'}</span>
                    </button>
                  </div>
                  <p className="mt-3 text-[11px] text-[#9CA3AF]">
                    {isDe
                      ? 'oder per Drag & Drop bzw. Strg + V einfügen'
                      : isHi
                      ? 'ya photo drag & drop karein ya paste (Ctrl + V) karein'
                      : 'or drag & drop, paste (Ctrl + V) your file here'}
                  </p>
                </>
              )}
            </div>

            {/* Pre-generation Custom AI Instructions for Hindi Handwriting OCR */}
            {tool.mode === 'hindi-handwriting-to-text' && (
              <div className="mt-4 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA]/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="hindi-custom-instruction"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827]"
                  >
                    <Wand2 className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                    <span>
                      {isHi
                        ? 'Custom AI Instructions (Optional — Apni marzi se result generate karwayein)'
                        : 'Custom AI Instructions (Optional — Customize how OCR generates output)'}
                    </span>
                  </label>
                  {customInstruction && (
                    <button
                      type="button"
                      onClick={() => setCustomInstruction('')}
                      className="text-[11px] font-semibold text-[#6B7280] hover:text-[#EA580C]"
                    >
                      {isHi ? 'Clear karein' : 'Clear'}
                    </button>
                  )}
                </div>

                <input
                  id="hindi-custom-instruction"
                  type="text"
                  value={customInstruction}
                  onChange={(e) => setCustomInstruction(e.target.value)}
                  placeholder={
                    isHi
                      ? 'Jaise: "Bullet points me format karo", "Matra & grammar theek karo", "Sirf important dates & headings nikalo"...'
                      : 'e.g. "Format notes as clean bullet points", "Fix spelling & matra errors", "Extract headings & key formulas only"...'
                  }
                  className="mt-2 h-10 w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-xs text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F97316] focus:outline-none sm:text-sm"
                />

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-medium text-[#6B7280]">
                    {isHi ? 'Quick presets:' : 'Quick presets:'}
                  </span>
                  {(isHi
                    ? [
                        'Bullet points me clean notes banao',
                        'Matra aur spelling mistakes sudharo',
                        'Short exam revision summary banao',
                        'Sirf headings aur important facts nikalo',
                      ]
                    : [
                        'Format as structured bullet points',
                        'Fix Devanagari spelling & matra errors',
                        'Summarize into key exam revision points',
                        'Keep exact paragraph formatting & clean spacing',
                      ]
                  ).map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCustomInstruction(preset)}
                      className="rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#4B5563] transition-colors hover:border-[#FDBA74] hover:bg-[#FFF7ED] hover:text-[#C2410C]"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tool-specific controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              {tool.mode === 'hindi-handwriting-to-text' && (
                <p className="text-xs text-[#6B7280]">
                  {isHi ? 'Chuna gaya mode:' : 'Active mode:'}{' '}
                  <span className="font-semibold text-[#111827]">
                    {hindiOutputMode === 'translate'
                      ? 'Hindi Unicode + English Translation'
                      : hindiOutputMode === 'hinglish'
                      ? 'Hindi Unicode + Hinglish'
                      : 'Pure Devanagari Unicode'}
                  </span>
                </p>
              )}

              {tool.mode === 'handwriting-to-text' && (
                <p className="text-xs text-[#6B7280]">
                  {isDe ? 'Aktiver Scan-Modus:' : 'Active scanner preset:'}{' '}
                  <span className="font-semibold text-[#111827]">
                    {scanSource === 'whiteboard'
                      ? isDe
                        ? 'Whiteboard & Vorlesung'
                        : 'Whiteboard & Lecture'
                      : scanSource === 'forms'
                      ? isDe
                        ? 'Formulare & Belege'
                        : 'Forms & Receipts'
                      : isDe
                      ? 'Notizbuch & Schreibschrift'
                      : 'Notebook & Cursive'}
                  </span>
                </p>
              )}

              <button
                type="button"
                disabled={
                  (isHindiTool ? hindiQueue.length === 0 : !sourceImage) ||
                  isProcessing ||
                  isTransformingImage
                }
                onClick={runVisionTool}
                className="btn-orange-gradient ml-auto inline-flex min-h-[42px] items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isProcessing ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : null}
                <span>
                  {isProcessing
                    ? scanProgress
                      ? scanProgress
                      : isDe
                      ? 'Bild wird analysiert...'
                      : isHi
                      ? 'Devanagari text nikala ja raha hai...'
                      : 'Analyzing image...'
                    : tool.mode === 'image-to-code'
                    ? 'Generate Code'
                    : tool.mode === 'gemini-image-to-prompt'
                    ? 'Generate Prompt'
                    : isHi
                    ? hindiQueue.length > 1
                      ? `${hindiQueue.length} Pages Scan Karein`
                      : 'Hindi Text Nikalein'
                    : isHindiTool
                    ? hindiQueue.length > 1
                      ? `Extract ${hindiQueue.length} Pages`
                      : 'Extract Hindi Text'
                    : isDe
                    ? 'Handschrift scannen'
                    : 'Scan Handwriting'}
                </span>
              </button>
            </div>

            {errorMsg && (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                {errorMsg}
              </p>
            )}

            {/* Instant Visual Before -> After Proof Preview (Visible before upload so visitors see real output immediately) */}
            {(isHindiTool ? hindiQueue.length === 0 : !sourceImage) &&
              !textOutput &&
              (tool.mode === 'hindi-handwriting-to-text' ||
                tool.mode === 'handwriting-to-text' ||
                tool.mode === 'image-to-code' ||
                tool.mode === 'gemini-image-to-prompt') && (
                <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_6px_24px_-12px_rgba(17,24,39,0.08)] sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F4F6] pb-3">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#EA580C]">
                        {isDe
                          ? 'SOFORT-VORSCHAU · VORHER → NACHHER'
                          : isHi
                          ? 'LIVE SCAN PREVIEW · HANDWRITING SE UNICODE TEXT'
                          : 'INSTANT PROOF · BEFORE → AFTER'}
                      </p>
                      <h2 className="mt-0.5 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] sm:text-base">
                        {tool.mode === 'hindi-handwriting-to-text'
                          ? isHi
                            ? 'Dekhein kaise handwritten photo scan hokar saaf Hindi text banti hai'
                            : 'Watch how a handwritten Hindi photo scans into clean Unicode text'
                          : tool.mode === 'handwriting-to-text'
                          ? isDe
                            ? 'So scannt das Tool Handschrift direkt in bearbeitbaren Text'
                            : 'Watch how a handwritten notebook photo scans into clean editable text'
                          : tool.mode === 'image-to-code'
                          ? 'Watch how a UI screenshot scans into clean Tailwind HTML'
                          : 'Watch how a reference photo turns into a structured generation prompt'}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        trackToolEvent('proof_preview_sample_clicked', {
                          tool: tool.mode,
                          locale,
                        });
                        void handleTrySample();
                      }}
                      className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-3.5 py-1.5 text-xs font-semibold text-[#C2410C] transition-colors hover:bg-[#FFEDD5]"
                    >
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" aria-hidden="true" />
                      <span>
                        {isDe
                          ? 'Beispiel jetzt laden'
                          : isHi
                          ? 'Sample Photo Try Karein'
                          : 'Load & Test Sample'}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
                    {/* Left: Realistic Handwriting / Visual Input with QR-style Laser Line Scan */}
                    <div className="flex flex-col rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3">
                      <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-[#4B5563]">
                        <span>
                          {isDe
                            ? 'Eingabe: Handschrift-Foto'
                            : isHi
                            ? 'Input: Handwritten Copy Photo'
                            : tool.mode === 'image-to-code'
                            ? 'Input: UI Screenshot'
                            : tool.mode === 'gemini-image-to-prompt'
                            ? 'Input: Reference Photo'
                            : 'Input: Handwritten Photo'}
                        </span>
                        <span className="font-mono text-[#6B7280]">
                          {tool.mode === 'hindi-handwriting-to-text' ||
                          tool.mode === 'handwriting-to-text'
                            ? 'JPG · Optical Scan'
                            : 'PNG · Optical Scan'}
                        </span>
                      </div>

                      <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FFFDF7]">
                        {tool.mode === 'hindi-handwriting-to-text' ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src="/images/hindi-handwriting-sample.jpg"
                            alt="Realistic handwritten Hindi Devanagari notebook page specimen"
                            referrerPolicy="no-referrer"
                            className="relative z-10 h-full w-full object-cover"
                          />
                        ) : tool.mode === 'handwriting-to-text' ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={
                              isDe
                                ? '/images/german-handwriting-sample.jpg'
                                : '/images/english-handwriting-sample.jpg'
                            }
                            alt={
                              isDe
                                ? 'Handschriftliches deutsches Notizbuch-Foto'
                                : 'Realistic cursive English handwritten notebook page specimen'
                            }
                            referrerPolicy="no-referrer"
                            className="relative z-10 h-full w-full object-cover"
                          />
                        ) : tool.mode === 'image-to-code' ? (
                          <div className="relative z-10 flex h-full w-full items-center justify-center bg-[#F3F4F6] p-5">
                            <div className="w-full max-w-[260px] rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#EA580C]">
                                  PRO PLAN
                                </span>
                                <span className="font-mono text-xs font-bold text-[#111827] tabular-nums">
                                  $29/mo
                                </span>
                              </div>
                              <p className="mt-2 text-xs font-semibold text-[#111827]">
                                Unlimited Workspace Export
                              </p>
                              <div className="mt-3 rounded-lg bg-[#EA580C] px-3 py-2 text-center text-[11px] font-semibold text-white">
                                Get Started
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="relative z-10 flex h-full w-full flex-col justify-center bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5] to-[#FDBA74]/50 p-5 text-[#111827]">
                            <p className="font-mono text-[11px] font-semibold text-[#9A3412]">
                              SCENE SPECIMEN · 35MM F/1.8
                            </p>
                            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#111827]">
                              Minimalist ceramic coffee cup on walnut desk beside sunlit window, warm morning shadows, shallow depth of field.
                            </p>
                          </div>
                        )}

                        {/* QR-style Optical Corner Viewfinder Brackets */}
                        <div className="pointer-events-none absolute inset-2.5 z-20" aria-hidden="true">
                          <span className="absolute top-0 left-0 h-4 w-4 rounded-tl-sm border-t-2 border-l-2 border-[#EA580C]" />
                          <span className="absolute top-0 right-0 h-4 w-4 rounded-tr-sm border-t-2 border-r-2 border-[#EA580C]" />
                          <span className="absolute bottom-0 left-0 h-4 w-4 rounded-bl-sm border-b-2 border-l-2 border-[#EA580C]" />
                          <span className="absolute right-0 bottom-0 h-4 w-4 rounded-br-sm border-r-2 border-b-2 border-[#EA580C]" />
                        </div>

                        {/* Moving Laser Line Scanner Sweep (GPU-composited) */}
                        <div className="ocr-scan-beam pointer-events-none absolute inset-0 z-20" aria-hidden="true">
                          <div className="absolute inset-x-0 bottom-0">
                            <div className="h-14 w-full bg-gradient-to-t from-[#F97316]/30 via-[#F97316]/10 to-transparent" />
                            <div className="h-[2.5px] w-full bg-[#EA580C] shadow-[0_0_14px_3px_rgba(249,115,22,0.85)]" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Synced Output Text Revealed on Clean White Background */}
                    <div className="flex flex-col rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3">
                      <div className="mb-2.5 flex items-center justify-between text-[11px] font-semibold text-[#047857]">
                        <span>
                          {isDe
                            ? 'Ausgabe: Erkannter Text (Weißer Hintergrund)'
                            : isHi
                            ? 'Output: Clean White Page Text'
                            : tool.mode === 'image-to-code'
                            ? 'Output: Production HTML + Tailwind'
                            : tool.mode === 'gemini-image-to-prompt'
                            ? 'Output: Midjourney / Flux Prompt'
                            : 'Output: Extracted White-Page Text'}
                        </span>
                        <span className="font-mono text-[#059669]">
                          {tool.mode === 'image-to-code' ? '.HTML' : '.TXT / .DOC'}
                        </span>
                      </div>

                      <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-xl border border-[#E5E7EB] !bg-[#FFFFFF] p-4 sm:p-5">
                        {/* Base Unscanned Skeleton Lines on Pure White Paper */}
                        <div className="flex h-full flex-col justify-center gap-3.5" aria-hidden="true">
                          <div className="h-3 w-2/3 rounded bg-[#F3F4F6]" />
                          <div className="h-3 w-5/6 rounded bg-[#F3F4F6]" />
                          <div className="h-3 w-full rounded bg-[#F3F4F6]" />
                          <div className="h-3 w-4/5 rounded bg-[#F3F4F6]" />
                        </div>

                        {/* Synced Revealed Output Layer on Pure White Background */}
                        <div className="ocr-reveal-layer absolute inset-0 flex flex-col justify-center !bg-[#FFFFFF] p-4 sm:p-5">
                          {tool.mode === 'hindi-handwriting-to-text' ? (
                            <pre className="whitespace-pre-wrap font-mono text-xs leading-loose text-[#111827] sm:text-[13px]">
{`दिनांक: 18 दिसम्बर
विषय: आधुनिक भारत का इतिहास
1. भारतीय संविधान 26 जनवरी 1950 को लागू हुआ।
2. मुख्य बिंदु: मौलिक अधिकार (अनुच्छेद 12-35)`}
                            </pre>
                          ) : tool.mode === 'handwriting-to-text' ? (
                            <pre className="whitespace-pre-wrap font-mono text-xs leading-loose text-[#111827] sm:text-[13px]">
{isDe
  ? `Besprechungsnotiz - Projektplan
- Entwurf bis Freitag prüfen
- Handschrift als .TXT speichern
- Termin: Montag 10:00 Uhr`
  : `Meeting Notes - Q4 Launch
- Finalize onboarding checklist
- Export clean .TXT notes
- Review draft Friday 4 PM`}
                            </pre>
                          ) : tool.mode === 'image-to-code' ? (
                            <pre className="overflow-x-auto whitespace-pre font-mono text-[11px] leading-relaxed text-[#111827] sm:text-xs">
{`<div class="rounded-lg border p-4 bg-white">
  <div class="flex justify-between">
    <span class="text-orange-600 font-bold">PRO PLAN</span>
    <span class="font-bold">$29/mo</span>
  </div>
  <button class="mt-3 w-full bg-orange-600 text-white py-1.5 rounded-lg">
    Get Started
  </button>
</div>`}
                            </pre>
                          ) : (
                            <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#111827]">
{`artisan ceramic coffee cup on warm walnut wood desk, soft golden hour window light, natural shadows, 35mm lens, f/1.8 shallow depth of field, clean editorial photography --ar 16:9`}
                            </pre>
                          )}
                        </div>

                        {/* Synced White-Paper Scan Edge Bar */}
                        <div className="ocr-scan-beam pointer-events-none absolute inset-0 z-20" aria-hidden="true">
                          <div className="absolute inset-x-0 bottom-0">
                            <div className="h-8 w-full bg-gradient-to-t from-[#FFF7ED]/90 to-transparent" />
                            <div className="h-[1.5px] w-full bg-[#F97316]/80" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            {textOutput && (
              <div className="mt-6 space-y-3 border-t border-[#F3F4F6] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#111827]">
                      {isDe
                        ? 'Erkannter Text'
                        : isHi
                        ? aiEditedText !== null
                          ? 'Original Nikala Gaya Hindi Text'
                          : 'Nikala Gaya Hindi Text'
                        : aiEditedText !== null
                        ? 'Original Extracted Text'
                        : 'Extracted Output'}
                    </span>
                    {(tool.mode === 'handwriting-to-text' ||
                      tool.mode === 'hindi-handwriting-to-text') && (
                      <span className="rounded-lg bg-[#FFF7ED] px-2 py-0.5 font-mono text-[11px] font-medium text-[#C2410C] tabular-nums">
                        {textOutput.trim().split(/\s+/).filter(Boolean).length}{' '}
                        {isDe ? 'Wörter' : isHi ? 'Shabd' : 'words'} &middot;{' '}
                        {textOutput.split(/\r?\n/).length} {isDe ? 'Zeilen' : isHi ? 'Panktiyan' : 'lines'}
                      </span>
                    )}
                    {tool.mode === 'image-to-code' &&
                      codeStack !== 'react-tailwind' && (
                        <div className="ml-2 flex rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-0.5">
                          <button
                            type="button"
                            onClick={() => setCodeTab('code')}
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                              codeTab === 'code'
                                ? 'bg-white text-[#EA580C] shadow-2xs'
                                : 'text-[#6B7280]'
                            }`}
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            <span>Code</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setCodeTab('preview')}
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                              codeTab === 'preview'
                                ? 'bg-white text-[#EA580C] shadow-2xs'
                                : 'text-[#6B7280]'
                            }`}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Preview</span>
                          </button>
                        </div>
                      )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {tool.mode === 'handwriting-to-text' && (
                      <button
                        type="button"
                        onClick={() =>
                          setTextOutput((prev) =>
                            prev
                              .replace(/\r\n/g, '\n')
                              .replace(/([^\n])\n([^\n])/g, '$1 $2')
                              .replace(/\n{3,}/g, '\n\n')
                              .trim()
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                      >
                        <span>
                          {isDe ? 'Zeilenumbrüche zusammenführen' : 'Merge Line Wraps'}
                        </span>
                      </button>
                    )}

                    {isHindiTool && (
                      <>
                        {hindiQueue.some((q) => Boolean(q.current.previewUrl)) && (
                          <button
                            type="button"
                            onClick={() => setSplitView((v) => !v)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              splitView
                                ? 'border-[#F97316] bg-[#FFF7ED] text-[#C2410C]'
                                : 'border-[#E5E7EB] bg-white text-[#111827]'
                            }`}
                          >
                            <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{splitView ? 'Split View' : 'Editor Only'}</span>
                          </button>
                        )}

                        <button
                          type="button"
                          disabled={ttsLoadingTarget !== null}
                          onClick={() => void handleToggleSpeech('original')}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60 ${
                            ttsPlayingTarget === 'original'
                              ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                              : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]'
                          }`}
                        >
                          {ttsLoadingTarget === 'original' ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#EA580C]" aria-hidden="true" />
                          ) : ttsPlayingTarget === 'original' ? (
                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                          )}
                          <span>
                            {ttsLoadingTarget === 'original'
                              ? isHi
                                ? 'Voice Load Ho Rahi Hai...'
                                : 'Loading Voice...'
                              : ttsPlayingTarget === 'original'
                              ? isHi
                                ? 'Rokein'
                                : 'Stop Audio'
                              : isHi
                              ? 'Sunein (Audio)'
                              : 'Listen'}
                          </span>
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#059669]" />
                          <span>{isDe ? 'Kopiert' : isHi ? 'Copy Ho Gaya!' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{isDe ? 'Text kopieren' : isHi ? 'Text Copy Karein' : 'Copy'}</span>
                        </>
                      )}
                    </button>

                    {isHindiTool && (
                      <>
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(
                            textOutput.slice(0, 1800)
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackToolEvent('tool_output_shared', {
                              tool: tool.mode,
                              channel: 'whatsapp',
                              locale,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold text-[#047857] hover:bg-[#D1FAE5]"
                        >
                          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleSavePdf(textOutput)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                        >
                          <FileText className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                          <span>Save .PDF</span>
                        </button>

                        <a
                          href={`data:application/msword;charset=utf-8,${encodeURIComponent(
                            `<!DOCTYPE html><html><head><meta charset="utf-8" /><style>body{font-family:"Noto Sans Devanagari","Mangal",Arial,sans-serif;font-size:14pt;line-height:1.7;white-space:pre-wrap;}</style></head><body>${textOutput
                              .replace(/&/g, '&amp;')
                              .replace(/</g, '&lt;')
                              .replace(/>/g, '&gt;')}</body></html>`
                          )}`}
                          download="hindi-handwriting-to-text.doc"
                          onClick={() =>
                            trackToolEvent('tool_output_downloaded', {
                              tool: tool.mode,
                              format: 'doc',
                              locale,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.DOC (Word)</span>
                        </a>

                        <a
                          href={`data:text/markdown;charset=utf-8,${encodeURIComponent(
                            textOutput
                          )}`}
                          download="hindi-handwriting-notes.md"
                          onClick={() =>
                            trackToolEvent('tool_output_downloaded', {
                              tool: tool.mode,
                              format: 'md',
                              locale,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.MD</span>
                        </a>

                        <a
                          href={`data:text/csv;charset=utf-8,${encodeURIComponent(
                            buildCsvPayload(textOutput)
                          )}`}
                          download="hindi-handwriting-table.csv"
                          onClick={() =>
                            trackToolEvent('tool_output_downloaded', {
                              tool: tool.mode,
                              format: 'csv',
                              locale,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.CSV</span>
                        </a>
                      </>
                    )}

                    <a
                      href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                        textOutput
                      )}`}
                      download={`${tool.slug}.${
                        tool.mode === 'image-to-code' ? 'html' : 'txt'
                      }`}
                      onClick={() =>
                        trackToolEvent('tool_output_downloaded', {
                          tool: tool.mode,
                          format: tool.mode === 'image-to-code' ? 'html' : 'txt',
                          locale,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#059669] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#047857]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {isDe
                          ? '.TXT herunterladen'
                          : isHindiTool
                          ? '.TXT'
                          : `Download .${tool.mode === 'image-to-code' ? 'HTML' : 'TXT'}`}
                      </span>
                    </a>
                  </div>
                </div>

                {ttsError && (
                  <p className="rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-800" role="alert">
                    {ttsError}
                  </p>
                )}

                {tool.mode === 'image-to-code' &&
                codeTab === 'preview' &&
                codeStack !== 'react-tailwind' ? (
                  <iframe
                    title="Generated Code Preview"
                    sandbox=""
                    srcDoc={
                      codeStack === 'html-tailwind'
                        ? `<!doctype html><html><head><script src="https://cdn.tailwindcss.com"></script></head><body class="p-6 bg-white">${textOutput}</body></html>`
                        : textOutput
                    }
                    className="h-96 w-full rounded-xl border border-[#E5E7EB] bg-white"
                  />
                ) : isHindiTool &&
                  splitView &&
                  hindiQueue[activeQueueIdx]?.current.previewUrl ? (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div className="flex flex-col rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#6B7280]">
                          {isHi
                            ? 'Original Handwriting Photo (Proofread)'
                            : 'Original Handwriting Photo'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setImageZoom((z) => !z)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2 py-1 text-[11px] font-semibold text-[#111827] hover:border-[#FDBA74]"
                        >
                          {imageZoom ? (
                            <ZoomOut className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />
                          ) : (
                            <ZoomIn className="h-3 w-3 text-[#EA580C]" aria-hidden="true" />
                          )}
                          <span>{imageZoom ? '1x Fit' : '1.5x Zoom'}</span>
                        </button>
                      </div>
                      <div className="max-h-[340px] flex-1 overflow-auto rounded-lg border border-[#E5E7EB] bg-white p-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={hindiQueue[activeQueueIdx].current.previewUrl ?? ''}
                          alt="Original handwritten notes for proofreading"
                          referrerPolicy="no-referrer"
                          className={`mx-auto transition-transform duration-150 ${
                            imageZoom
                              ? 'w-[150%] max-w-none'
                              : 'max-h-[310px] w-full object-contain'
                          }`}
                        />
                      </div>
                    </div>

                    <textarea
                      rows={15}
                      value={textOutput}
                      onChange={(e) => setTextOutput(e.target.value)}
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 font-mono text-xs leading-relaxed text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>
                ) : (
                  <textarea
                    rows={12}
                    value={textOutput}
                    onChange={(e) => setTextOutput(e.target.value)}
                    className="w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-4 font-mono text-xs leading-relaxed text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none"
                  />
                )}

                {/* Post-Generation AI Editing Panel for Hindi Handwriting OCR */}
                {isHindiTool && (
                  <div className="rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="hindi-ai-edit-input"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111827]"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                        <span>
                          {isHi
                            ? 'AI Se Result Edit Ya Customize Karein (Alag box me dikhega)'
                            : 'AI Editing & Custom Changes (Shows in Separate Box Below)'}
                        </span>
                      </label>
                      {previousAiEditedText && (
                        <button
                          type="button"
                          onClick={() => {
                            setAiEditedText(previousAiEditedText);
                            setPreviousAiEditedText(null);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#4B5563] hover:text-[#111827]"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          <span>{isHi ? 'Pichla AI Edit Wapas Laayein' : 'Undo Last AI Edit'}</span>
                        </button>
                      )}
                    </div>

                    <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                      <input
                        id="hindi-ai-edit-input"
                        type="text"
                        value={editInstruction}
                        onChange={(e) => setEditInstruction(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && editInstruction.trim() && !isRefining) {
                            e.preventDefault();
                            void runAiRefine();
                          }
                        }}
                        placeholder={
                          isHi
                            ? 'Batao result me kya badalna hai... (e.g. "Isko point-wise notes me badal do" ya "Grammar sudharo")'
                            : 'Tell AI what to change in this result... (e.g. "Convert into bullet points" or "Fix Hindi spelling")'
                        }
                        className="h-10 flex-1 rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-xs text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#F97316] focus:outline-none sm:text-sm"
                      />
                      <button
                        type="button"
                        disabled={!editInstruction.trim() || isRefining}
                        onClick={() => void runAiRefine()}
                        className="btn-orange-gradient inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isRefining ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isRefining
                            ? isHi
                              ? 'Badla ja raha hai...'
                              : 'Applying Edit...'
                            : isHi
                            ? 'AI Se Badlein'
                            : 'Apply AI Edit'}
                        </span>
                      </button>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-medium text-[#6B7280]">
                        {isHi ? 'One-click edits:' : 'Quick AI edits:'}
                      </span>
                      {(isHi
                        ? [
                            { label: 'Bullet points banao', cmd: 'Is poore text ko clean bullet points me format karo.' },
                            { label: 'Spelling & matra theek karo', cmd: 'Is Hindi text ki sabhi spelling aur matra mistakes ko shuddh karo.' },
                            { label: 'Short summary likho', cmd: 'Is text ka ek chota aur easy revision summary likho.' },
                            { label: 'English me translate karo', cmd: 'Is Hindi text ko saaf aur natural English me translate karo.' },
                            { label: 'Table → Excel CSV', cmd: 'Is text ke table ya list data ko clean comma-separated Excel CSV format me convert karo.' },
                          ]
                        : [
                            { label: 'Format as bullet points', cmd: 'Reformat this extracted text into clean structured bullet points.' },
                            { label: 'Fix Hindi spelling & matras', cmd: 'Proofread and fix any Devanagari spelling, matra, or OCR spacing errors while keeping original meaning.' },
                            { label: 'Make concise summary', cmd: 'Summarize these notes into crisp key revision points.' },
                            { label: 'Translate to English', cmd: 'Translate this Hindi text accurately into clear English.' },
                            { label: 'Table → Excel CSV', cmd: 'Convert any table or register list in this text into clean comma-separated CSV rows ready for Excel.' },
                          ]
                      ).map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          disabled={isRefining}
                          onClick={() => void runAiRefine(chip.cmd)}
                          className="rounded-lg border border-[#FED7AA] bg-white px-2.5 py-1 text-[11px] font-medium text-[#C2410C] transition-colors hover:bg-[#FFF7ED] disabled:opacity-50"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>

                    {refineError && (
                      <p className="mt-2 text-xs font-medium text-red-600" role="alert">
                        {refineError}
                      </p>
                    )}
                  </div>
                )}

                {/* Dedicated Separate Result Box for AI-Edited Output */}
                {isHindiTool && aiEditedText !== null && (
                  <div className="space-y-3 rounded-2xl border border-[#F97316]/45 bg-white p-4 shadow-[0_6px_22px_-12px_rgba(234,88,12,0.22)]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFF7ED] px-2.5 py-1 text-xs font-bold text-[#C2410C]">
                          <Wand2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            {isHi ? 'AI Se Badla Gaya Result' : 'AI Edited Result'}
                          </span>
                        </span>
                        <span className="rounded-lg bg-[#F9FAFB] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4B5563] tabular-nums">
                          {aiEditedText.trim().split(/\s+/).filter(Boolean).length}{' '}
                          {isHi ? 'Shabd' : 'words'}
                        </span>
                        {aiEditLabel && (
                          <span className="max-w-[260px] truncate text-[11px] text-[#6B7280]">
                            ({aiEditLabel})
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          disabled={ttsLoadingTarget !== null}
                          onClick={() => void handleToggleSpeech('ai')}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-60 ${
                            ttsPlayingTarget === 'ai'
                              ? 'border-[#EA580C] bg-[#FFF7ED] text-[#C2410C]'
                              : 'border-[#E5E7EB] bg-white text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]'
                          }`}
                        >
                          {ttsLoadingTarget === 'ai' ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#EA580C]" aria-hidden="true" />
                          ) : ttsPlayingTarget === 'ai' ? (
                            <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                          )}
                          <span>
                            {ttsLoadingTarget === 'ai'
                              ? isHi
                                ? 'Voice Load...'
                                : 'Loading...'
                              : ttsPlayingTarget === 'ai'
                              ? isHi
                                ? 'Rokein'
                                : 'Stop Audio'
                              : isHi
                              ? 'Sunein (AI)'
                              : 'Listen (AI)'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={handleCopyAi}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                        >
                          {aiCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#059669]" />
                              <span>{isHi ? 'Copy Ho Gaya!' : 'Copied'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{isHi ? 'AI Text Copy Karein' : 'Copy AI Text'}</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSavePdf(aiEditedText)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74] hover:bg-[#FFF7ED]"
                        >
                          <FileText className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                          <span>Save .PDF</span>
                        </button>

                        <a
                          href={`data:application/msword;charset=utf-8,${encodeURIComponent(
                            `<!DOCTYPE html><html><head><meta charset="utf-8" /><style>body{font-family:"Noto Sans Devanagari","Mangal",Arial,sans-serif;font-size:14pt;line-height:1.7;white-space:pre-wrap;}</style></head><body>${aiEditedText
                              .replace(/&/g, '&amp;')
                              .replace(/</g, '&lt;')
                              .replace(/>/g, '&gt;')}</body></html>`
                          )}`}
                          download="hindi-notes-ai-edited.doc"
                          onClick={() =>
                            trackToolEvent('tool_output_downloaded', {
                              tool: tool.mode,
                              format: 'doc_ai',
                              locale,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] px-3 py-1.5 text-xs font-semibold text-[#C2410C] hover:bg-[#FFEDD5]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.DOC</span>
                        </a>

                        <a
                          href={`data:text/plain;charset=utf-8,${encodeURIComponent(aiEditedText)}`}
                          download="hindi-notes-ai-edited.txt"
                          onClick={() =>
                            trackToolEvent('tool_output_downloaded', {
                              tool: tool.mode,
                              format: 'txt_ai',
                              locale,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#059669] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#047857]"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>.TXT</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            if (ttsPlayingTarget === 'ai') stopSpeech();
                            setAiEditedText(null);
                            setPreviousAiEditedText(null);
                            setAiEditLabel(null);
                          }}
                          aria-label={isHi ? 'AI result box band karein' : 'Close AI result box'}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#6B7280] hover:text-[#111827]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <textarea
                      rows={10}
                      value={aiEditedText}
                      onChange={(e) => setAiEditedText(e.target.value)}
                      className="w-full rounded-xl border border-[#FED7AA] bg-[#FFFCFA] p-4 font-mono text-xs leading-relaxed text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none sm:text-sm"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Local Scan History Bar for Hindi Handwriting OCR */}
            {isHindiTool && (
              <HindiScanHistoryBar
                items={scanHistory}
                isHi={isHi}
                onLoadItem={(item) => {
                  stopSpeech();
                  setTextOutput(item.text);
                  setAiEditedText(null);
                  setPreviousAiEditedText(null);
                  setAiEditLabel(null);
                }}
                onCombineAll={() => {
                  stopSpeech();
                  const combined = scanHistory
                    .map(
                      (it, idx) =>
                        `--- ${it.fileName} (#${idx + 1}) ---\n${it.text}`
                    )
                    .join('\n\n');
                  setTextOutput(combined);
                  setAiEditedText(null);
                  setPreviousAiEditedText(null);
                  setAiEditLabel(null);
                }}
                onDeleteItem={(id) =>
                  persistHistory(scanHistory.filter((item) => item.id !== id))
                }
                onClearAll={() => persistHistory([])}
              />
            )}
          </div>
        )}

        {/* Pre-Scan Lightbox Modal for inspecting rotated/filtered/cropped photo clearly */}
        {isHindiTool &&
          preScanLightboxOpen &&
          hindiQueue[activeQueueIdx]?.current.previewUrl && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={isHi ? 'Updated Photo Preview' : 'Updated Photo Inspection'}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
            >
              <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col rounded-2xl bg-white p-4 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-3">
                  <div>
                    <p className="text-sm font-bold text-[#111827]">
                      {isHi
                        ? 'Pre-Scan Updated Photo Check'
                        : 'Pre-Scan Updated Photo Check'}
                    </p>
                    <p className="text-xs text-[#6B7280]">
                      {hindiQueue[activeQueueIdx]?.originalFile.name}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isTransformingImage}
                      onClick={() => {
                        const nextDeg = (((hindiQueue[activeQueueIdx].rotateDeg + 90) %
                          360) as 0 | 90 | 180 | 270);
                        void updateActiveHindiTransform({ rotateDeg: nextDeg });
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74]"
                    >
                      <RotateCw className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                      <span>Rotate 90°</span>
                    </button>
                    <button
                      type="button"
                      disabled={isTransformingImage}
                      onClick={() =>
                        void updateActiveHindiTransform({
                          highContrast: !hindiQueue[activeQueueIdx].highContrast,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FDBA74]"
                    >
                      <Contrast className="h-3.5 w-3.5 text-[#EA580C]" aria-hidden="true" />
                      <span>B&amp;W Ink</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreScanLightboxOpen(false)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#4B5563] hover:bg-[#F9FAFB] hover:text-[#111827]"
                      aria-label="Close preview"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="mt-3 flex-1 overflow-auto rounded-xl bg-[#F9FAFB] p-3 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hindiQueue[activeQueueIdx].current.previewUrl ?? ''}
                    alt="Full view updated handwriting photo before scan"
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
                  />
                </div>
              </div>
            </div>
          )}

        {/* Sliding Hindi User Comments + 24h Feature Request Strip right below the tool */}
        {isHindiTool && (
          <>
            <HindiOcrCommunityStrip
              isHi={isHi}
              onOpenFeatureModal={() => setFeatureModalOpen(true)}
            />
            <FeatureRequestModal
              isOpen={featureModalOpen}
              onClose={() => setFeatureModalOpen(false)}
              isHi={isHi}
              pageUrl={tool.href}
            />
            <LiveCameraModal
              isOpen={cameraModalOpen}
              isHi={isHi}
              onClose={() => setCameraModalOpen(false)}
              onCaptureFile={(file) =>
                void loadHindiFiles([file], hindiQueue.length > 0, 'camera')
              }
              onFallbackNativeCamera={() => cameraInputRef.current?.click()}
            />
          </>
        )}

        {tool.mode !== 'handwriting-to-text' &&
          tool.mode !== 'hindi-handwriting-to-text' &&
          tool.mode !== 'image-to-code' &&
          tool.mode !== 'gemini-image-to-prompt' && (
            <>
              {/* 4-Step Workflow Strip */}
              <div className="mt-12">
                <div className="text-center">
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#111827] sm:text-2xl">
                    How {tool.title} Works in{' '}
                    <span className="text-orange-gradient">4 Simple Steps</span>
                  </h2>
                  <p className="mt-1.5 text-xs text-[#6B7280] sm:text-sm">
                    Clean, production-ready output in seconds
                  </p>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    {
                      step: 'STEP 01',
                      title: 'Provide Your Input',
                      copy:
                        tool.mode === 'html-to-image'
                          ? 'Edit or paste your HTML markup and CSS styles into the live workspace.'
                          : 'Upload, paste (Ctrl+V), or test a built-in sample image in one click.',
                    },
                    {
                      step: 'STEP 02',
                      title: 'Choose Output Format',
                      copy: 'Select your target framework, prompt structure, or export dimensions.',
                    },
                    {
                      step: 'STEP 03',
                      title: 'Instant Conversion',
                      copy: 'Generate clean code, structured text, or crisp Retina exports immediately.',
                    },
                    {
                      step: 'STEP 04',
                      title: 'Copy or Download',
                      copy: 'Preview live output, copy to clipboard, or save files directly to disk.',
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-5 shadow-[0_1px_3px_rgba(17,24,39,0.04)]"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#EA580C]">
                        {item.step}
                      </span>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-sm font-bold text-[#111827]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                        {item.copy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12">
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#111827]">
                  More OCR, Code &amp; Creator Tools
                </h2>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {CREATOR_TOOLS.filter((ct) => ct.slug !== tool.slug).map(
                    (ct) => (
                      <Link
                        key={ct.slug}
                        href={ct.href}
                        className="card-orange-sheen rounded-2xl border border-[#E5E7EB] p-4 transition-all hover:-translate-y-0.5 hover:border-[#FDBA74]"
                      >
                        <p className="text-sm font-bold text-[#111827]">
                          {ct.title}
                        </p>
                        <p className="mt-1 text-xs text-[#6B7280]">
                          {ct.description}
                        </p>
                      </Link>
                    )
                  )}
                </div>
              </div>
            </>
          )}
      </div>
    </div>
  );
}
