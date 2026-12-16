'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  MessageSquarePlus,
  Send,
  Star,
  X,
} from 'lucide-react';
import { HindiPolaroidShowcase } from '@/components/HindiPolaroidShowcase';

interface HindiUserReview {
  name: string;
  cityAndRole: string;
  rating: number;
  comment: string;
  tag: string;
}

const HINDI_USER_REVIEWS: HindiUserReview[] = [
  {
    name: 'रोहित वर्मा',
    cityAndRole: 'प्रयागराज · UPSC तैयारी',
    rating: 5,
    comment:
      'सुबह से 15 पेज के हिस्ट्री नोट्स टाइप करने की कोशिश कर रहा था, फिर यह पेज मिला। थोड़ी टेढ़ी राइटिंग में भी लगभग पूरा सही निकला, बस दो-तीन जगह मात्रा ठीक करनी पड़ी।',
    tag: 'History Notes',
  },
  {
    name: 'प्रिया शर्मा',
    cityAndRole: 'जयपुर · B.Ed स्टूडेंट',
    rating: 5,
    comment:
      'मेरी हैंडराइटिंग काफी घसीट वाली है और बीच-बीच में English के शब्द भी रहते हैं। मुझे लगा नहीं था कि ठीक से पढ़ पाएगा, लेकिन काफी साफ टेक्स्ट निकाल दिया।',
    tag: 'Mixed Notes',
  },
  {
    name: 'अंकित तिवारी',
    cityAndRole: 'पटना · SSC Aspirant',
    rating: 4,
    comment:
      'दोस्त ने लिंक भेजा था। अच्छी बात यह लगी कि बिना लॉगिन किए सीधे कॉपी करने को मिल गया और Kruti Dev वाला झंझट भी नहीं है, फोन में Word फाइल आराम से खुल गई।',
    tag: 'Word Export',
  },
  {
    name: 'नेहा गुप्ता',
    cityAndRole: 'लखनऊ · स्कूल टीचर',
    rating: 5,
    comment:
      'क्लास के पुराने टेस्ट पेपर और कॉपी के नोट्स की फोटो खींचकर डाली थी। B&W फिल्टर ऑन करने के बाद हल्की धुंधली फोटो से भी पूरा मैटर साफ पकड़ लिया।',
    tag: 'Exam Papers',
  },
  {
    name: 'सौरभ मिश्रा',
    cityAndRole: 'इंदौर · LLB फाइनल ईयर',
    rating: 5,
    comment:
      'सीनियर से मिले हाथ से लिखे केस नोट्स को English में समझना था। ट्रांसलेट वाले ऑप्शन से काम एक बार में हो गया, बार-बार दूसरे ऐप पर कॉपी-पेस्ट नहीं करना पड़ा।',
    tag: 'Hindi → English',
  },
  {
    name: 'पूजा पटेल',
    cityAndRole: 'भोपाल · डायरी लेखन',
    rating: 4,
    comment:
      'अपनी पुरानी डायरी की कविताएं फोन में सेव कर रही थी। बोलकर सुनाने वाला ऑडियो ऑप्शन भी काम आया, सुनते-सुनते हल्की गलतियां आसानी से पकड़ में आ जाती हैं।',
    tag: 'Diary Pages',
  },
];

interface FeatureRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  isHi: boolean;
  pageUrl: string;
}

export function FeatureRequestModal({
  isOpen,
  onClose,
  isHi,
  pageUrl,
}: FeatureRequestModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [featureRequest, setFeatureRequest] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveredMode, setDeliveredMode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedMsg = featureRequest.trim();
    const trimmedEmail = email.trim();
    if (!trimmedMsg) {
      setErrorMsg(
        isHi
          ? 'Kripya batayein ki aapko kaunsa feature ya update chahiye.'
          : 'Please describe the feature or update you would like us to add.'
      );
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(
        isHi
          ? 'Kripya sahi email address daalein.'
          : 'Please enter a valid email address.'
      );
      return;
    }

    setIsSending(true);
    try {
      const res = await fetch('/api/feature-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: trimmedEmail,
          featureRequest: trimmedMsg,
          pageUrl,
          locale: isHi ? 'hi' : 'en',
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        deliveredVia?: string;
        mailtoUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        throw new Error(
          data.error ||
            (isHi
              ? 'Request bhejne me problem aayi. Dobara try karein.'
              : 'Unable to send your request. Please try again.')
        );
      }

      if (data.deliveredVia === 'mailto' && data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }

      setDeliveredMode(data.deliveredVia ?? 'relay');
      setSubmitted(true);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isHi
          ? 'Abhi request nahi bhej paaye. Kripya thodi der baad try karein.'
          : 'Unable to send request right now.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/50 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="feature-request-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F3F4F6] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
              <MessageSquarePlus className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <h2
                id="feature-request-modal-title"
                className="font-[family-name:var(--font-display)] text-base font-bold text-[#111827] sm:text-lg"
              >
                {isHi
                  ? 'Naya Feature Request Karein'
                  : 'Request a Custom Feature'}
              </h2>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isHi
                    ? 'Aapko 24 hours ke andar requested feature mil jayega!'
                    : 'Requested features are built & shipped within 24 hours!'}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-5 space-y-4">
            <div className="flex items-start gap-3 rounded-xl border border-[#059669]/25 bg-[#ECFDF5] p-4 text-sm text-[#065F46]">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
              <div>
                <p className="font-bold">
                  {isHi
                    ? 'Aapki Feature Request Mil Gayi!'
                    : 'Feature Request Received!'}
                </p>
                <p className="mt-1 text-xs leading-relaxed">
                  {deliveredMode === 'mailto'
                    ? isHi
                      ? 'Aapka email app khul gaya hai taaki request directly hamari team tak pahunch sake. Hum 24 hours ke andar is feature ko live karne ki koshish karenge!'
                      : 'Your email client has opened to complete sending the request. We aim to deliver requested features within 24 hours!'
                    : isHi
                    ? 'Dhanyavaad! Aapka message directly hamari team ko email ho gaya hai. 24 hours ke andar aapka requested feature yahan live mil jayega.'
                    : 'Thank you! Your request has been emailed directly to our engineering team. You will get your requested feature within 24 hours.'}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setDeliveredMode(null);
                  setFeatureRequest('');
                  onClose();
                }}
                className="btn-orange-gradient rounded-xl px-5 py-2 text-xs font-semibold"
              >
                {isHi ? 'Band Karein' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <p className="text-xs leading-relaxed text-[#4B5563]">
              {isHi
                ? 'Hamare zyadatar naye features aur updates daily users ki request par hi add kiye gaye hain. Koi naya option ya improvement chahiye toh neeche likh kar bhejein — hum 24 hours me add kar denge.'
                : 'Most of our recent features and updates were requested by our daily users. Need PDF batch scan, table extraction, or a custom export option? Tell us below and we will build it within 24 hours.'}
            </p>

            <div>
              <label
                htmlFor="feature-request-message"
                className="block text-xs font-semibold text-[#111827]"
              >
                {isHi
                  ? 'Aapko Kaunsa Feature Chahiye? *'
                  : 'What feature would you like? *'}
              </label>
              <textarea
                id="feature-request-message"
                rows={4}
                value={featureRequest}
                onChange={(e) => setFeatureRequest(e.target.value)}
                placeholder={
                  isHi
                    ? 'Jaise: Ek saath 5 pages upload karne ka option, ya handwritten tables ko Excel me convert karne ka feature...'
                    : 'e.g. Support uploading 5 notebook pages together, or export handwritten Hindi tables to CSV/Excel...'
                }
                className="mt-1.5 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-3 text-sm text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="feature-request-name"
                  className="block text-xs font-medium text-[#4B5563]"
                >
                  {isHi ? 'Aapka Naam (Optional)' : 'Your Name (Optional)'}
                </label>
                <input
                  id="feature-request-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isHi ? 'Rohit Verma' : 'Aarav Sharma'}
                  className="mt-1 h-9 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-xs text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="feature-request-email"
                  className="block text-xs font-medium text-[#4B5563]"
                >
                  {isHi
                    ? 'Aapka Email (24h Update Ke Liye)'
                    : 'Your Email (For 24h Notify)'}
                </label>
                <input
                  id="feature-request-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 h-9 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-xs text-[#111827] focus:border-[#F97316] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-[11px] font-medium text-[#6B7280]">
                {isHi
                  ? '✓ Direct team email · 24h delivery'
                  : '✓ Direct to dev team · 24h turnaround'}
              </span>
              <button
                type="submit"
                disabled={isSending}
                className="btn-orange-gradient inline-flex min-h-[40px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold disabled:opacity-60"
              >
                {isSending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {isSending
                    ? isHi
                      ? 'Bheja ja raha hai...'
                      : 'Sending...'
                    : isHi
                    ? 'Feature Request Bhejein'
                    : 'Send Feature Request'}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export function HindiOcrCommunityStrip({
  isHi,
  onOpenFeatureModal,
}: {
  isHi: boolean;
  onOpenFeatureModal: () => void;
}) {
  const duplicatedReviews = [...HINDI_USER_REVIEWS, ...HINDI_USER_REVIEWS];

  return (
    <div className="mx-auto mt-8 max-w-4xl space-y-5">
      {/* 24-Hour Feature Request Banner Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#FED7AA] bg-[#FFF7ED]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#EA580C] shadow-2xs">
            <MessageSquarePlus className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm font-bold text-[#111827]">
              {isHi
                ? 'Koi Naya Feature Ya Update Chahiye?'
                : 'Missing a Feature You Need for Hindi Notes?'}
            </p>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              {isHi
                ? 'Most of our recent features and updates were requested by our daily users — hamein batayein aur 24 hours ke andar requested feature live paayein!'
                : 'Most of our recent features and updates were requested by our daily users. Request any improvement or export option and get it shipped within 24 hours.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenFeatureModal}
          className="btn-orange-gradient inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all"
        >
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {isHi
              ? 'Request a Feature (24 Hours)'
              : 'Request a Feature (Within 24h)'}
          </span>
        </button>
      </div>

      {/* Auto Horizontally Sliding 6 Hindi User Comments (Borderless & Blended Naturally) */}
      <div className="space-y-2 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <h2 className="font-[family-name:var(--font-display)] text-sm font-bold text-[#111827] sm:text-base">
            {isHi
              ? 'Real Users Ka Anubhav — Hindi Handwriting OCR Reviews'
              : 'What Students, Teachers & Writers Say'}
          </h2>
          <span className="text-[11px] font-medium text-[#6B7280]">
            {isHi ? 'Hover karke pause karein' : 'Hover to pause'}
          </span>
        </div>

        <div className="hindi-marquee-wrapper relative overflow-hidden py-2">
          <div className="hindi-marquee-track gap-8 px-2">
            {duplicatedReviews.map((review, index) => (
              <div
                key={`${review.name}-${index}`}
                className="flex w-[285px] shrink-0 flex-col justify-between py-2 sm:w-[310px]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                    <div className="flex items-center gap-0.5 text-[#F97316]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-3.5 w-3.5 ${
                            starIdx < review.rating
                              ? 'fill-current'
                              : 'text-[#D1D5DB]'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span aria-hidden="true">&middot;</span>
                    <span className="text-[11px] font-medium text-[#6B7280]">
                      {review.tag}
                    </span>
                  </div>
                  <p
                    lang="hi"
                    className="mt-2.5 text-xs leading-relaxed text-[#374151]"
                  >
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-3 pt-1">
                  <p lang="hi" className="text-xs font-bold text-[#111827]">
                    {review.name}
                  </p>
                  <p className="text-[11px] text-[#6B7280]">
                    {review.cityAndRole}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Overlapping Polaroid Showcase right below comments */}
      <HindiPolaroidShowcase isHi={isHi} />
    </div>
  );
}
