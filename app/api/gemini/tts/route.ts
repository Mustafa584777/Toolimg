import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 20;

const TTS_UNAVAILABLE_ERROR =
  'Voice narration is temporarily busy. Please try again in a moment.';

// Audio TTS requires v1beta at module scope per @google/genai 3.x guidelines.
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface TtsRequestBody {
  text?: string;
  locale?: 'en' | 'hi' | 'de';
}

function sanitizeNarrationText(raw: string): string {
  return raw
    .replace(/---+\s*Page\s*\d+[^-\n]*---+/gi, '\n')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[*_#`>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 2400);
}

export async function POST(req: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: TTS_UNAVAILABLE_ERROR },
        { status: 503 }
      );
    }

    const body = (await req.json()) as TtsRequestBody;
    const textToSpeak = sanitizeNarrationText(body.text ?? '');

    if (!textToSpeak) {
      return NextResponse.json(
        { error: 'No text provided for voice playback.' },
        { status: 400 }
      );
    }

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: textToSpeak,
          annotations: [
            {
              type: 'speech_metadata',
              style:
                'Warm, natural, expressive Indian human narrator reading Hindi and English study notes smoothly and clearly without sounding robotic',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: 'hi-IN',
            voice: 'Kore',
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      return NextResponse.json(
        { error: TTS_UNAVAILABLE_ERROR },
        { status: 503 }
      );
    }

    return NextResponse.json({
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
    });
  } catch (err: unknown) {
    console.error('Gemini TTS route failure:', err);
    return NextResponse.json(
      { error: TTS_UNAVAILABLE_ERROR },
      { status: 503 }
    );
  }
}
