'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, Loader2, RefreshCw, Upload, X } from 'lucide-react';

interface LiveCameraModalProps {
  isOpen: boolean;
  isHi: boolean;
  onClose: () => void;
  onCaptureFile: (file: File) => void;
  onFallbackNativeCamera: () => void;
}

export function LiveCameraModal({
  isOpen,
  isHi,
  onClose,
  onCaptureFile,
  onFallbackNativeCamera,
}: LiveCameraModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    const startCamera = async () => {
      await Promise.resolve();
      if (cancelled) return;
      setStatus('loading');
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('CAMERA_UNSUPPORTED');
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setStatus('ready');
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    void startCamera();

    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSnap = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `camera-scan-${Date.now()}.jpg`, {
          type: 'image/jpeg',
        });
        onCaptureFile(file);
        onClose();
      },
      'image/jpeg',
      0.92
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/70 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="live-camera-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-3">
          <div className="flex items-center gap-2">
            <Camera className="h-4.5 w-4.5 text-[#EA580C]" aria-hidden="true" />
            <h2
              id="live-camera-title"
              className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827]"
            >
              {isHi
                ? 'Live Camera Se Notebook Photo Lein'
                : 'Scan Handwritten Notes With Camera'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close camera"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#0B0F19]">
          {status === 'loading' && (
            <div className="flex h-64 flex-col items-center justify-center gap-2 text-xs text-[#D1D5DB]">
              <Loader2 className="h-6 w-6 animate-spin text-[#F97316]" />
              <span>
                {isHi ? 'Camera chalu ho raha hai...' : 'Starting camera...'}
              </span>
            </div>
          )}

          {status === 'error' ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 px-6 text-center">
              <p className="text-xs leading-relaxed text-[#D1D5DB] sm:text-sm">
                {isHi
                  ? 'Browser me live webcam permission nahi mili ya camera available nahi hai. Aap phone/device ka native camera picker use kar sakte hain.'
                  : 'Live camera permission was blocked or unavailable in this browser. Use your device camera picker instead.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFallbackNativeCamera();
                }}
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isHi ? 'Device Camera / Gallery Kholein' : 'Open Device Camera Picker'}
                </span>
              </button>
            </div>
          ) : (
            <video
              ref={videoRef}
              playsInline
              muted
              className={`max-h-[360px] w-full object-contain ${
                status === 'ready' ? 'block' : 'hidden'
              }`}
            />
          )}
        </div>

        {status === 'ready' && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[11px] text-[#6B7280]">
              {isHi
                ? 'Notebook ko seedha camera ke niche rakhein aur Capture dabayein.'
                : 'Hold notebook flat in good light and press Capture.'}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onFallbackNativeCamera();
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#4B5563] hover:text-[#111827]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isHi ? 'Phone Camera App' : 'Native Cam'}</span>
              </button>
              <button
                type="button"
                onClick={handleSnap}
                className="btn-orange-gradient inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>{isHi ? 'Photo Capture Karein' : 'Capture Page'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
