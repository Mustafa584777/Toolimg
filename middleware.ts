import { NextRequest, NextResponse } from 'next/server';

const CANONICAL_ORIGIN = 'https://toolimg.online';

const STATIC_PATH_REDIRECTS: Record<string, string> = {
  // Legacy static HTML pages
  '/about.html': '/about',
  '/contact.html': '/contact',
  '/disclaimer.html': '/disclaimer',
  '/privacy-policy.html': '/privacy-policy',
  '/refund-policy.html': '/refund-policy',
  '/terms.html': '/terms',

  // Duplicate canonical consolidation
  '/compress-image-to-50kb': '/compress/compress-image-to-50kb',

  // Migrated /tools & /ocr paths
  '/tools': '/',
  '/tools/handwriting-to-text': '/ocr/handwriting-to-text',
  '/tools/hindi-handwriting-to-text': '/ocr/hindi-handwriting-to-text',
  '/tools/gemini-image-to-prompt-2': '/tools/gemini-image-to-prompt',
  '/tools/text-to-image-generator': '/tools/gemini-image-to-prompt',
  '/ocr/hindi-handwriting-ko-text-me-convert-kre': '/ocr/hindi-handwriting-to-text/hi',
  '/hi/ocr/hindi-handwriting-to-text': '/ocr/hindi-handwriting-to-text/hi',
  '/hi': '/ocr/hindi-handwriting-to-text/hi',

  // Unhandled legacy 404 paths receiving active GA4 / GSC traffic
  '/pricing': '/',
  '/dashboard': '/',
  '/imprint': '/about',
};

const SKIP_EXTENSIONS_RE =
  /\.(?:png|jpe?g|webp|gif|svg|ico|css|js|mjs|map|json|txt|xml|woff2?|ttf|eot|csv|pdf)$/i;

function resolveLegacyMultilingualPath(cleanPath: string): string | null {
  const lower = cleanPath.toLowerCase();

  // Keep the live German OCR page untouched
  if (lower === '/de/ocr/handschrift-in-text-umwandeln-kostenlos') {
    return null;
  }

  // Strip /en prefix to live canonical routes
  if (lower === '/en') {
    return '/';
  }
  if (lower.startsWith('/en/')) {
    const stripped = cleanPath.slice(3) || '/';
    return STATIC_PATH_REDIRECTS[stripped.toLowerCase()] ?? stripped;
  }

  // German legacy routes -> live German or matching English canonical pages
  if (lower === '/de' || lower.startsWith('/de/')) {
    if (lower.includes('hindi-handwriting-to-text')) {
      return '/ocr/hindi-handwriting-to-text';
    }
    if (lower.includes('handwriting-to-text')) {
      return '/de/ocr/handschrift-in-text-umwandeln-kostenlos';
    }
    if (lower.includes('image-to-code')) {
      return '/tools/image-to-code';
    }
    if (lower.includes('html-to-image')) {
      return '/tools/html-to-image';
    }
    if (lower.includes('image-to-prompt')) {
      return '/tools/gemini-image-to-prompt';
    }
    return '/de/ocr/handschrift-in-text-umwandeln-kostenlos';
  }

  // Retired multilingual prefixes (/ru, /fr, /ar, /es) -> live equivalents or /
  const retiredPrefixes = ['/ru', '/fr', '/ar', '/es'];
  const matchesRetired = retiredPrefixes.some(
    (prefix) => lower === prefix || lower.startsWith(`${prefix}/`)
  );
  if (matchesRetired) {
    if (lower.includes('hindi-handwriting-to-text')) {
      return '/ocr/hindi-handwriting-to-text';
    }
    if (lower.includes('handwriting-to-text')) {
      return '/ocr/handwriting-to-text';
    }
    if (lower.includes('image-to-code')) {
      return '/tools/image-to-code';
    }
    if (lower.includes('html-to-image')) {
      return '/tools/html-to-image';
    }
    if (lower.includes('image-to-prompt')) {
      return '/tools/gemini-image-to-prompt';
    }
    return '/';
  }

  return null;
}

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/assets/') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    (SKIP_EXTENSIONS_RE.test(pathname) && !pathname.toLowerCase().endsWith('.html'))
  ) {
    return NextResponse.next();
  }

  const rawHost =
    req.headers.get('x-forwarded-host') ??
    req.headers.get('host') ??
    req.nextUrl.hostname;
  const hostname = rawHost.split(':')[0]?.toLowerCase() ?? '';
  const isWwwHost = hostname === 'www.toolimg.online';

  // Normalize trailing slash on non-root URLs first so chains collapse into 1 hop
  const hasTrailingSlash = pathname.length > 1 && pathname.endsWith('/');
  const cleanPath = hasTrailingSlash ? pathname.replace(/\/+$/, '') || '/' : pathname;
  const cleanLower = cleanPath.toLowerCase();

  let targetPath: string | null = STATIC_PATH_REDIRECTS[cleanLower] ?? null;
  if (!targetPath) {
    targetPath = resolveLegacyMultilingualPath(cleanPath);
  }
  if (!targetPath && hasTrailingSlash) {
    targetPath = cleanPath;
  }

  // Only perform an external/canonical-origin redirect for explicit www host or path change
  if (isWwwHost) {
    const finalPath = targetPath ?? cleanPath;
    const destination = new URL(`${finalPath}${search}`, CANONICAL_ORIGIN);
    return NextResponse.redirect(destination, 301);
  }

  if (targetPath && targetPath !== pathname) {
    const destination = new URL(`${targetPath}${search}`, req.nextUrl.origin);
    return NextResponse.redirect(destination, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
