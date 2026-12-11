import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: { cluster: string; page: string }[] = [];
  for (const c of CLUSTERS) {
    const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
    const totalPages = Math.max(1, Math.ceil(infoCount / INFO_PER_HUB_PAGE));
    for (let p = 2; p <= totalPages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  return {
    title: `${def.shortName} Floor Guides — Page ${page}`,
    description: `${def.description} Page ${page} of technical floor-plan and backpack clearance guides.`,
    alternates: { canonical: `${SITE_URL}/category/${def.id}/page/${page}/` },
  };
}

export default async function CategoryHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const def = getClusterById(cluster);
  const pageNum = Number(page);
  if (!def || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const info = getArticlesByCluster(def.id).filter((a) => a.type === "informational");
  const totalPages = Math.max(1, Math.ceil(info.length / INFO_PER_HUB_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * INFO_PER_HUB_PAGE;
  const slice = info.slice(start, start + INFO_PER_HUB_PAGE);

  return (
    <div className="wrap py-12">
      <nav className="mb-5 flex items-center gap-2 text-xs font-medium text-[#4b5e55]">
        <Link href="/" className="hover:text-[#047857] hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href={`/category/${def.id}/`} className="hover:text-[#047857] hover:underline">
          {def.shortName}
        </Link>
        <span>/</span>
        <span className="text-[#0f1f19]">Page {pageNum}</span>
      </nav>

      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19]">
        {def.name} — Guides Page {pageNum}
      </h1>
      <p className="mt-2 text-sm text-[#4b5e55]">{def.description}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
              Blueprint Guide · {art.readTime}
            </span>
            <h2 className="mt-1.5 font-display text-base font-bold text-[#0f1f19]">
              {art.title}
            </h2>
            <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e55]">{art.metaDescription}</p>
            <span className="mt-auto pt-3 text-xs font-bold text-[#047857]">Read Guide →</span>
          </Link>
        ))}
      </div>

      <nav aria-label="Cluster pagination" className="mt-8 flex flex-wrap items-center gap-2">
        <Link
          href={`/category/${def.id}/`}
          className="rounded-lg border border-[#c8d8ce] bg-white px-3.5 py-2 font-mono text-xs font-bold text-[#0f1f19] hover:border-emerald-500"
        >
          1
        </Link>
        {Array.from({ length: totalPages - 1 }, (_, i) => i + 2).map((p) =>
          p === pageNum ? (
            <span
              key={p}
              className="rounded-lg bg-[#0a1813] px-3.5 py-2 font-mono text-xs font-bold text-white"
            >
              {p}
            </span>
          ) : (
            <Link
              key={p}
              href={`/category/${def.id}/page/${p}/`}
              className="rounded-lg border border-[#c8d8ce] bg-white px-3.5 py-2 font-mono text-xs font-bold text-[#0f1f19] hover:border-emerald-500"
            >
              {p}
            </Link>
          )
        )}
      </nav>
    </div>
  );
}
