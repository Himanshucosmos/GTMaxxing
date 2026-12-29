import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { GLOSSARY } from "@/data/glossary";
import { CURRICULUM } from "@/data/curriculum";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://gtmaxxing.org";

export function generateStaticParams() {
  return GLOSSARY.map((term) => ({ slug: term.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const term = GLOSSARY.find((t) => t.id === slug);
  if (!term) return { title: "Term Not Found" };
  return {
    title: `What is ${term.acronym} (${term.fullForm}) in GTM Engineering?`,
    description: `${term.plainEnglish} Real example: ${term.example}`,
    alternates: { canonical: `/glossary/${term.id}` },
    openGraph: {
      title: `${term.acronym} (${term.fullForm}) Explained | GTMaxxing Glossary`,
      description: term.plainEnglish,
      url: `${SITE_URL}/glossary/${term.id}`,
      type: "article",
    },
  };
}

export default async function GlossaryTermPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = GLOSSARY.findIndex((t) => t.id === slug);
  if (idx === -1) notFound();

  const term = GLOSSARY[idx];
  const prevTerm = idx > 0 ? GLOSSARY[idx - 1] : null;
  const nextTerm = idx < GLOSSARY.length - 1 ? GLOSSARY[idx + 1] : null;

  const relatedModules = CURRICULUM.filter(
    (m) => m.status === "live" && m.glossaryTerms?.includes(term.id)
  );

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GTMaxxing", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Glossary", item: `${SITE_URL}/glossary` },
          {
            "@type": "ListItem",
            position: 3,
            name: `${term.acronym} (${term.fullForm})`,
            item: `${SITE_URL}/glossary/${term.id}`,
          },
        ],
      },
      {
        "@type": "DefinedTerm",
        name: `${term.acronym} (${term.fullForm})`,
        description: term.plainEnglish,
        inDefinedTermSet: `${SITE_URL}/glossary`,
      },
    ],
  };

  return (
    <div className="orgo-container max-w-3xl py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Link
        href="/glossary"
        className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#71717a] hover:text-[#0038c8] dark:hover:text-[#60a5fa]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All GTM Glossary Terms
      </Link>

      <div className="mt-6 border border-[#e4e4e7] bg-white p-6 dark:border-[#1e293b] dark:bg-[#0b1120] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 border border-[#c7d8ff] bg-[#eef3ff] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:border-[#1e3a8a] dark:bg-[#0f172a] dark:text-[#60a5fa]">
            {term.acronym}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
            {term.category}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-medium tracking-[-0.03em] text-[#09090b] dark:text-white sm:text-4xl">
          What is {term.acronym} ({term.fullForm})?
        </h1>

        <p className="mt-4 text-[16px] leading-[26px] text-[#27272a] dark:text-[#e2e8f0]">
          {term.plainEnglish}
        </p>

        <div className="mt-6 border-l-2 border-[#0038c8] bg-[#eef3ff]/60 p-4 text-[14px] leading-[22px] text-[#27272a] dark:border-[#3b82f6] dark:bg-[#0f172a] dark:text-[#cbd5e1]">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
            Real-World GTM Example
          </span>
          <p className="mt-1.5">{term.example}</p>
        </div>
      </div>

      {relatedModules.length > 0 && (
        <section className="mt-8">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#71717a]">
            <BookOpen className="h-3.5 w-3.5 text-[#0038c8] dark:text-[#60a5fa]" />
            <span>Learn {term.acronym} In Context</span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {relatedModules.map((mod) => (
              <Link
                key={mod.id}
                href={`/learn/${mod.slug}`}
                className="group border border-[#e4e4e7] bg-white p-4 transition-colors duration-75 hover:border-[#0038c8] dark:border-[#1e293b] dark:bg-[#0b1120] dark:hover:border-[#3b82f6]"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0038c8] dark:text-[#60a5fa]">
                  MOD {mod.number} · {mod.phase}
                </span>
                <h2 className="mt-1 text-[15px] font-medium text-[#09090b] group-hover:text-[#0038c8] dark:text-white dark:group-hover:text-[#60a5fa]">
                  {mod.title}
                </h2>
                <p className="mt-1 text-[12px] leading-[18px] text-[#52525b] dark:text-[#94a3b8]">
                  {mod.summary}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 flex items-center justify-between border-t border-[#e4e4e7] pt-6 dark:border-[#1e293b]">
        {prevTerm ? (
          <Link
            href={`/glossary/${prevTerm.id}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525b] hover:text-[#0038c8] dark:text-[#94a3b8] dark:hover:text-[#60a5fa]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {prevTerm.acronym}
          </Link>
        ) : (
          <span />
        )}
        {nextTerm ? (
          <Link
            href={`/glossary/${nextTerm.id}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#52525b] hover:text-[#0038c8] dark:text-[#94a3b8] dark:hover:text-[#60a5fa]"
          >
            {nextTerm.acronym}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
