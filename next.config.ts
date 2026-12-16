import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  experimental: {
    inlineCss: true,
    optimizePackageImports: ['lucide-react'],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  // Cloudflare Workers serves static assets from ASSETS binding; disable Next image optimization server proxy
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**', // This allows any path under the hostname
      },
    ],
  },
  output: 'standalone',
  outputFileTracingExcludes: {
    '*': [
      './public/assets/**',
      './public/**/*.png',
      './public/**/*.ico',
      './node_modules/firebase-tools/**',
      './node_modules/@fontsource/**',
    ],
  },
  async redirects() {
    return [
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/disclaimer.html', destination: '/disclaimer', permanent: true },
      { source: '/privacy-policy.html', destination: '/privacy-policy', permanent: true },
      { source: '/refund-policy.html', destination: '/refund-policy', permanent: true },
      { source: '/terms.html', destination: '/terms', permanent: true },
      {
        source: '/tools/handwriting-to-text',
        destination: '/ocr/handwriting-to-text',
        permanent: true,
      },
      {
        source: '/tools/handwriting-to-text/',
        destination: '/ocr/handwriting-to-text',
        permanent: true,
      },
      {
        source: '/tools/hindi-handwriting-to-text',
        destination: '/ocr/hindi-handwriting-to-text',
        permanent: true,
      },
      {
        source: '/tools/hindi-handwriting-to-text/',
        destination: '/ocr/hindi-handwriting-to-text',
        permanent: true,
      },
      {
        source: '/tools/gemini-image-to-prompt-2',
        destination: '/tools/gemini-image-to-prompt',
        permanent: true,
      },
      {
        source: '/tools/gemini-image-to-prompt-2/',
        destination: '/tools/gemini-image-to-prompt',
        permanent: true,
      },
      {
        source: '/ocr/hindi-handwriting-ko-text-me-convert-kre',
        destination: '/ocr/hindi-handwriting-to-text/hi',
        permanent: true,
      },
      {
        source: '/ocr/hindi-handwriting-ko-text-me-convert-kre/',
        destination: '/ocr/hindi-handwriting-to-text/hi',
        permanent: true,
      },
      {
        source: '/hi/ocr/hindi-handwriting-to-text',
        destination: '/ocr/hindi-handwriting-to-text/hi',
        permanent: true,
      },
      {
        source: '/hi/ocr/hindi-handwriting-to-text/',
        destination: '/ocr/hindi-handwriting-to-text/hi',
        permanent: true,
      },
      {
        source: '/ocr/hindi-handwriting-to-text/hi/',
        destination: '/ocr/hindi-handwriting-to-text/hi',
        permanent: true,
      },
    ];
  },
  transpilePackages: ['motion'],
  webpack: (config, {dev}) => {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    // Do not modify—file watching is disabled to prevent flickering during agent edits.
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
