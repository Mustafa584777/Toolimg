import { NextRequest, NextResponse } from 'next/server';

const FEATURE_REQUEST_EMAIL =
  process.env.FEATURE_REQUEST_TO_EMAIL || 'geminiaipromptcopypaste@gmail.com';

interface FeatureRequestPayload {
  name?: string;
  email?: string;
  featureRequest?: string;
  pageUrl?: string;
  locale?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as FeatureRequestPayload;
    const name = (body.name ?? '').trim().slice(0, 120) || 'toolimg.online User';
    const email = (body.email ?? '').trim().slice(0, 180);
    const featureRequest = (body.featureRequest ?? '').trim().slice(0, 2000);
    const pageUrl = (body.pageUrl ?? '').trim().slice(0, 250) || '/ocr/hindi-handwriting-to-text';
    const locale = (body.locale ?? 'en').trim().slice(0, 10);

    if (!featureRequest) {
      return NextResponse.json(
        { error: 'Please describe the feature you want us to add.' },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const subject = `[toolimg.online - 24h Feature Request] Hindi Handwriting OCR (${locale.toUpperCase()})`;
    const bodyText = [
      `New Feature Request (Promised within 24 hours)`,
      `Page: ${pageUrl}`,
      `User Name: ${name}`,
      `User Email: ${email || 'Not provided'}`,
      ``,
      `Requested Feature / Update:`,
      featureRequest,
    ].join('\n');

    // 1. Primary path: Resend transactional email API when configured
    if (process.env.RESEND_API_KEY) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'toolimg.online Feature Requests <onboarding@resend.dev>',
          to: [FEATURE_REQUEST_EMAIL],
          ...(email ? { reply_to: email } : {}),
          subject,
          text: bodyText,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json({
          ok: true,
          deliveredVia: 'resend',
        });
      }
    }

    // 2. Secondary path: FormSubmit server-side relay directly to geminiaipromptcopypaste@gmail.com
    try {
      const relayRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(FEATURE_REQUEST_EMAIL)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Referer: process.env.APP_URL || 'https://toolimg.online',
          },
          body: JSON.stringify({
            name,
            email: email || 'no-reply@toolimg.online',
            page: pageUrl,
            message: featureRequest,
            _subject: subject,
            _template: 'table',
          }),
          signal: AbortSignal.timeout(5500),
        }
      );

      if (relayRes.ok) {
        const relayData = (await relayRes.json()) as { success?: string | boolean };
        if (relayData.success === true || relayData.success === 'true') {
          return NextResponse.json({
            ok: true,
            deliveredVia: 'relay',
          });
        }
      }
    } catch {
      // Fall through to client mailto handoff
    }

    // 3. Fallback: client-side mailto dispatch pre-addressed to recipient
    return NextResponse.json({
      ok: true,
      deliveredVia: 'mailto',
      mailtoUrl: `mailto:${FEATURE_REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`,
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to submit your feature request right now. Please try again.' },
      { status: 500 }
    );
  }
}
