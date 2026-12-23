import type { Metadata, Viewport } from 'next';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/jetbrains-mono/latin-600.css';
import '@fontsource/space-mono/latin-700.css';
import './globals.css';
import { FAQ_ITEMS } from '@/lib/tools-data';
import { ImageSessionProvider } from '@/components/ImageSessionProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DeferredOverlays } from '@/components/DeferredOverlays';
import { WhatIsToolImgSection } from '@/components/WhatIsToolImgSection';
import { RouteVisibilityGuard } from '@/components/RouteVisibilityGuard';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'toolimg.online — Free Browser Image Tools, Compress & OCR',
  description:
    'Compress images to exact 20KB/50KB, convert HEIC & SVG, run Hindi & English Handwriting OCR, and turn screenshots to code—100% free in your browser.',
  metadataBase: new URL('https://toolimg.online'),
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/logo.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'toolimg.online',
    title: 'toolimg.online — Free Browser Image Tools, Compress & OCR',
    description:
      'Compress images to exact 20KB/50KB, convert HEIC & SVG, run Hindi & English Handwriting OCR, and turn screenshots to code—100% free in your browser.',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: 'toolimg.online logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'toolimg.online — Free Browser Image Tools, Compress & OCR',
    description:
      'Compress images to exact 20KB/50KB, convert HEIC & SVG, run Hindi & English Handwriting OCR, and turn screenshots to code—100% free in your browser.',
    images: ['/logo.png'],
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://toolimg.online/#website',
      url: 'https://toolimg.online',
      name: 'toolimg.online',
      description:
        'Private, 100% browser-based online image compression, conversion, EXIF removal, and resizing tools.',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://toolimg.online/?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://toolimg.online/#software',
      name: 'toolimg.online Browser Image Suite',
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires HTML5 Canvas and JavaScript',
      url: 'https://toolimg.online',
      description:
        'Client-side image toolkit for exact KB compression, HEIC/SVG conversion, EXIF metadata removal, passport photo sizing, and Base64 encoding with zero server uploads.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://toolimg.online/#faq',
      mainEntity: FAQ_ITEMS.map((item) => ({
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

const gtagLoaderScript = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
(function(){
  var loaded = false;
  function loadGtm(){
    if(loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=G-3PK1RHDJ2S';
    document.head.appendChild(s);
  }
  ['pointerdown','keydown','scroll','touchstart'].forEach(function(evt){
    window.addEventListener(evt, loadGtm, {once:true, passive:true});
  });
  window.addEventListener('load', function(){
    if('requestIdleCallback' in window){
      window.requestIdleCallback(loadGtm, {timeout: 3500});
    } else {
      setTimeout(loadGtm, 2500);
    }
  }, {once:true});
})();`;

const clarityScript = `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "zxcjgs1tcr");`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://www.google-analytics.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://www.clarity.ms"
          crossOrigin="anonymous"
        />
        <script
          id="gtag-init"
          dangerouslySetInnerHTML={{ __html: gtagLoaderScript }}
        />
        <script
          id="clarity-init"
          type="text/javascript"
          dangerouslySetInnerHTML={{ __html: clarityScript }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-white text-[#111827]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ImageSessionProvider>
          <Navbar />
          <main className="flex-1">
            {children}
            <WhatIsToolImgSection />
          </main>
          <RouteVisibilityGuard excludePrefix="/admin-panel">
            <Footer />
          </RouteVisibilityGuard>
          <DeferredOverlays />
        </ImageSessionProvider>
      </body>
    </html>
  );
}
