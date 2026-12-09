import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { CREATOR_TOOLS, resolveCreatorToolBySlug } from '@/lib/tools-data';
import { CreatorToolWorkspace } from '@/components/CreatorToolWorkspace';

interface CreatorToolPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;
export const revalidate = 86400;

export function generateStaticParams() {
  return CREATOR_TOOLS.filter(
    (t) =>
      t.slug !== 'handwriting-to-text' &&
      t.slug !== 'hindi-handwriting-to-text' &&
      t.slug !== 'image-to-code' &&
      t.slug !== 'gemini-image-to-prompt'
  )
    .slice(0, 24)
    .map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: CreatorToolPageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === 'handwriting-to-text') {
    permanentRedirect('/ocr/handwriting-to-text');
  }
  if (slug === 'hindi-handwriting-to-text') {
    permanentRedirect('/ocr/hindi-handwriting-to-text');
  }

  const tool = resolveCreatorToolBySlug(slug);
  if (!tool) {
    return { title: 'Tool Not Found | toolimg.online' };
  }

  const canonicalUrl = `https://toolimg.online${tool.href}`;

  return {
    title: tool.metaTitle,
    description: tool.description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: { canonical: canonicalUrl },
    openGraph: {
      url: canonicalUrl,
      title: tool.metaTitle,
      description: tool.description,
    },
  };
}

export default async function CreatorToolPage({ params }: CreatorToolPageProps) {
  const { slug } = await params;

  if (slug === 'handwriting-to-text') {
    permanentRedirect('/ocr/handwriting-to-text');
  }
  if (slug === 'hindi-handwriting-to-text') {
    permanentRedirect('/ocr/hindi-handwriting-to-text');
  }

  const tool = resolveCreatorToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  return (
    <>
      <CreatorToolWorkspace tool={tool} />
      <section className="border-t border-[#F3F4F6] bg-white py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#111827]">
            About {tool.title}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#6B7280]">
            {tool.description} Built by toolimg.online for instant browser-based
            workflows with clean output, zero watermarks, and no account
            required.
          </p>
        </div>
      </section>
    </>
  );
}
