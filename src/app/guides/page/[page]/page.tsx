import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

const PER_PAGE = 60;

export const dynamicParams = false;

export function generateStaticParams() {
  const total = getAllArticleIndex().length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const out: { page: string }[] = [];
  for (let p = 2; p <= totalPages; p++) {
    out.push({ page: String(p) });
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Tent & Sleeping Pad Fit Guides — Directory Page ${page}`,
    description: `Page ${page} of the complete TentPadFit.com sleeping pad and tent floor-plan compatibility library.`,
    alternates: { canonical: `${SITE_URL}/guides/page/${page}/` },
  };
}

export default async function GuidesPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = Number(page);
  const all = getAllArticleIndex();
  const totalPages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  if (!Number.isInteger(pageNum) || pageNum < 2 || pageNum > totalPages) notFound();

  const slice = all.slice((pageNum - 1) * PER_PAGE, pageNum * PER_PAGE);

  return (
    <div className="wrap py-12">
      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19]">
        Tent &amp; Sleeping Pad Fit Guides — Page {pageNum} of {totalPages}
      </h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
              {art.type === "transactional" ? "Fit Comparison" : "Blueprint Guide"} · {art.wordCount} words
            </span>
            <h2 className="mt-1.5 font-display text-base font-bold text-[#0f1f19]">{art.title}</h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e55]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      <nav aria-label="Directory pagination" className="mt-8 flex flex-wrap gap-1.5">
        <Link
          href="/guides/"
          className="rounded-lg border border-[#c8d8ce] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#0f1f19]"
        >
          1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) =>
          p === pageNum ? (
            <span
              key={p}
              className="rounded-lg bg-[#0a1813] px-3 py-1.5 font-mono text-xs font-bold text-white"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={`/guides/page/${p}/`}
              className="rounded-lg border border-[#c8d8ce] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#0f1f19]"
            >
              {p}
            </Link>
          )
        )}
      </nav>
    </div>
  );
}
