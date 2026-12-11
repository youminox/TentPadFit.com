import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";
import AmazonProductCard from "@/components/AmazonProductCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) return {};
  const canonical = `${SITE_URL}/category/${def.id}/`;
  return {
    title: def.name,
    description: def.description,
    alternates: { canonical },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = getClusterById(cluster);
  if (!def) notFound();

  const items = getArticlesByCluster(def.id);
  const trans = items.filter((a) => a.type === "transactional");
  const info = items.filter((a) => a.type === "informational");
  const infoPage1 = info.slice(0, INFO_PER_HUB_PAGE);
  const totalInfoPages = Math.max(1, Math.ceil(info.length / INFO_PER_HUB_PAGE));
  const clusterProduct = getClusterAmazonProduct(def.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: def.name, item: `${SITE_URL}/category/${def.id}/` },
    ],
  };

  return (
    <div className="wrap py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav className="mb-5 flex items-center gap-2 text-xs font-medium text-[#4b5e55]">
        <Link href="/" className="hover:text-[#047857] hover:underline">
          Home
        </Link>
        <span>/</span>
        <span className="text-[#0f1f19]">{def.shortName}</span>
      </nav>

      <header className="rounded-3xl bg-gradient-to-br from-[#0a1813] via-[#10241d] to-[#16362b] p-7 text-white shadow-lg sm:p-10">
        <span className="rounded-full bg-emerald-400/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          {def.eyebrow}
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">{def.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-emerald-100/80 sm:text-base">
          {def.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs text-emerald-200">
          <span className="rounded-lg bg-white/10 px-3 py-1.5">
            {trans.length} Pad Comparisons
          </span>
          <span className="rounded-lg bg-white/10 px-3 py-1.5">
            {info.length} Floor-Plan &amp; Pack Guides
          </span>
          <Link
            href="/#simulator"
            className="rounded-lg bg-amber-400 px-3 py-1.5 font-bold text-[#1c1002]"
          >
            Test in Scale Simulator →
          </Link>
        </div>
      </header>

      <AmazonProductCard
        product={clusterProduct}
        contextLabel={`Top-Matched Pad for ${def.shortName}`}
      />

      {/* All Transactional Comparisons in Cluster (2 clicks from Home) */}
      <section className="mt-10">
        <h2 className="font-display text-2xl font-extrabold text-[#0f1f19]">
          Sleeping Pad Comparisons &amp; Buying Guides ({trans.length})
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trans.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="card spot flex flex-col overflow-hidden"
            >
              {art.requiresImage && art.image && (
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0a1813]">
                  <img
                    src={art.image}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-700">
                  Fit Comparison · {art.wordCount.toLocaleString()} words
                </span>
                <h3 className="mt-1.5 font-display text-base font-extrabold text-[#0f1f19]">
                  {art.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e55]">
                  {art.metaDescription}
                </p>
                <span className="mt-auto pt-3 text-xs font-bold text-[#047857]">
                  Compare Fit →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Informational Blueprint Guides (Paginated cleanly with static HTML links) */}
      <section className="mt-14">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-extrabold text-[#0f1f19]">
            Floor-Plan Geometry &amp; Backpack Space Guides ({info.length})
          </h2>
          {totalInfoPages > 1 && (
            <span className="font-mono text-xs text-[#4b5e55]">
              Page 1 of {totalInfoPages}
            </span>
          )}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {infoPage1.map((art) => (
            <Link key={art.slug} href={`/${art.slug}/`} className="card spot flex flex-col p-5">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                Blueprint Guide · {art.readTime}
              </span>
              <h3 className="mt-1.5 font-display text-base font-bold text-[#0f1f19]">
                {art.title}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e55]">{art.metaDescription}</p>
              <span className="mt-auto pt-3 text-xs font-bold text-[#047857]">Read Guide →</span>
            </Link>
          ))}
        </div>

        {totalInfoPages > 1 && (
          <nav aria-label="Cluster pagination" className="mt-8 flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#0a1813] px-3.5 py-2 font-mono text-xs font-bold text-white">
              1
            </span>
            {Array.from({ length: totalInfoPages - 1 }, (_, i) => i + 2).map((p) => (
              <Link
                key={p}
                href={`/category/${def.id}/page/${p}/`}
                className="rounded-lg border border-[#c8d8ce] bg-white px-3.5 py-2 font-mono text-xs font-bold text-[#0f1f19] hover:border-emerald-500 hover:text-[#047857]"
              >
                {p}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </div>
  );
}
