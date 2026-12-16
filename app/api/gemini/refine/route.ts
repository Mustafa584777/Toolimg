import {
  GoogleGenAI,
  ThinkingLevel,
  type GenerateContentConfig,
} from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 15;

const HIGH_DEMAND_ERROR = 'This tool is in high demand. Please try later.';
const SERVER_DEADLINE_MS = 13_000;
const HEDGE_DELAYS_MS = [2800, 2400, 2200, 2000];

function getAiClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface ModelCandidate {
  model: string;
  thinkingConfig?: GenerateContentConfig['thinkingConfig'];
}

const REFINE_MODEL_FALLBACKS: ModelCandidate[] = [
  {
    model: 'gemini-4-hydrogen',
    thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
  },
  {
    model: 'gemini-3.1-flash-lite',
    thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
  },
  {
    model: 'gemini-2.5-flash',
    thinkingConfig: { thinkingBudget: 0 },
  },
  {
    model: 'gemini-2.5-flash-lite',
    thinkingConfig: { thinkingBudget: 0 },
  },
  {
    model: 'gemini-3-flash-preview',
    thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
  },
];

interface RefineRequestBody {
  currentText?: string;
  instruction?: string;
}

async function callRefineCandidate(
  candidate: ModelCandidate,
  currentText: string,
  instruction: string,
  signal: AbortSignal
): Promise<string> {
  const config: GenerateContentConfig = {
    systemInstruction:
      'You are an expert Hindi Devanagari & bilingual text editor. Modify the provided extracted OCR text strictly according to the user instruction (e.g., fix spelling/matras, format as bullet points, summarize, translate, clean line breaks, or restructure notes). Output ONLY the updated result text without conversational intro, quotes, or markdown code fences.',
    abortSignal: signal,
  };
  if (candidate.thinkingConfig) {
    config.thinkingConfig = candidate.thinkingConfig;
  }

  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: candidate.model,
    contents: `User Editing Instruction:\n${instruction}\n\nCurrent Extracted Text:\n${currentText}`,
    config,
  });

  const text = (response.text ?? '').trim();
  if (!text) {
    throw new Error(`Empty refine response from ${candidate.model}`);
  }
  return text;
}

function refineWithFastFallbacks(
  currentText: string,
  instruction: string
): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    let settled = false;
    let nextIndex = 0;
    let activeCount = 0;
    let hedgeTimer: ReturnType<typeof setTimeout> | null = null;
    const controllers: AbortController[] = [];

    const cleanup = () => {
      if (hedgeTimer) {
        clearTimeout(hedgeTimer);
        hedgeTimer = null;
      }
      clearTimeout(deadlineTimer);
      for (const controller of controllers) {
        if (!controller.signal.aborted) {
          controller.abort();
        }
      }
    };

    const deadlineTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error('Refine pipeline exceeded 13s deadline'));
    }, SERVER_DEADLINE_MS);

    const launchNext = () => {
      if (settled || nextIndex >= REFINE_MODEL_FALLBACKS.length) return;

      const idx = nextIndex++;
      const candidate = REFINE_MODEL_FALLBACKS[idx];
      const controller = new AbortController();
      controllers.push(controller);
      activeCount++;

      if (hedgeTimer) {
        clearTimeout(hedgeTimer);
        hedgeTimer = null;
      }

      if (nextIndex < REFINE_MODEL_FALLBACKS.length) {
        const delay = HEDGE_DELAYS_MS[idx] ?? 2000;
        hedgeTimer = setTimeout(() => {
          launchNext();
        }, delay);
      }

      callRefineCandidate(candidate, currentText, instruction, controller.signal)
        .then((text) => {
          if (settled) return;
          settled = true;
          cleanup();
          resolve(text);
        })
        .catch((err: unknown) => {
          activeCount--;
          if (settled) return;
          if (nextIndex < REFINE_MODEL_FALLBACKS.length) {
            launchNext();
          } else if (activeCount <= 0) {
            settled = true;
            cleanup();
            reject(err instanceof Error ? err : new Error('All models failed'));
          }
        });
    };

    launchNext();
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: HIGH_DEMAND_ERROR }, { status: 503 });
    }

    const body = (await req.json()) as RefineRequestBody;
    const currentText = (body.currentText ?? '').trim().slice(0, 12_000);
    const instruction = (body.instruction ?? '').trim().slice(0, 600);

    if (!currentText || !instruction) {
      return NextResponse.json(
        { error: 'Missing text or instruction.' },
        { status: 400 }
      );
    }

    const updatedText = await refineWithFastFallbacks(currentText, instruction);
    return NextResponse.json({ result: updatedText });
  } catch (err: unknown) {
    console.error('Gemini refine route failure:', err);
    return NextResponse.json({ error: HIGH_DEMAND_ERROR }, { status: 503 });
  }
}
