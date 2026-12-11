import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

const PER_PAGE = 60;

export const metadata: Metadata = {
  title: "All Tent & Sleeping Pad Fit Guides Directory",
  description:
    "Browse all 2,500 verified tent floor and sleeping pad compatibility comparisons, taper diagrams, and interior backpack storage guides.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesIndexPage() {
  const all = getAllArticleIndex();
  const page1 = all.slice(0, PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(all.length / PER_PAGE));

  return (
    <div className="wrap py-12">
      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19] sm:text-4xl">
        All Tent &amp; Sleeping Pad Fit Guides ({all.length.toLocaleString()})
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-[#4b5e55]">
        Complete crawlable index of model-specific sleeping pad comparisons and tent floor-plan
        guides. Filter directly by cluster hub below or browse pages 1–{totalPages}.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CLUSTERS.map((c) => (
          <Link
            key={c.id}
            href={`/category/${c.id}/`}
            className="rounded-full border border-[#c8d8ce] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0f1f19] hover:border-emerald-500 hover:text-[#047857]"
          >
            {c.shortName}
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {page1.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
              {art.type === "transactional" ? "Fit Comparison" : "Blueprint Guide"} · {art.wordCount} words
            </span>
            <h2 className="mt-1.5 font-display text-base font-bold text-[#0f1f19]">{art.title}</h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e55]">{art.metaDescription}</p>
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <nav aria-label="Directory pagination" className="mt-8 flex flex-wrap gap-1.5">
          <span className="rounded-lg bg-[#0a1813] px-3 py-1.5 font-mono text-xs font-bold text-white">
            1
          </span>
          {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) => (
            <Link
              key={p}
              href={`/guides/page/${p}/`}
              className="rounded-lg border border-[#c8d8ce] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#0f1f19] hover:border-emerald-500"
            >
              {p}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
