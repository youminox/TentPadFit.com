import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";
import TentFloorScaleDiagram from "@/components/TentFloorScaleDiagram";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({ article, relatedArticles }: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Tent Floor & Sleeping Pad Fit";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasRealPhoto = Boolean(isTransactional && article.requiresImage && article.image);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Tent Fit & Pad Comparison" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "pad-evaluations", label: "Sleeping Pad Fit Evaluations" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Valid, spam-free JSON-LD (STRICTLY NO fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Gear Geometry Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#4b5e55]">
          <Link href="/" className="hover:text-[#047857] hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/category/${article.cluster}/`}
            className="hover:text-[#047857] hover:underline"
          >
            {cluster?.shortName || clusterName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0f1f19]">{article.title}</span>
        </nav>

        {/* Affiliate Transparency Banner */}
        <p className="mb-5 rounded-xl border border-[#d6e0d9] bg-white px-4 py-2.5 text-xs text-[#4b5e55]">
          <strong className="text-[#0f1f19]">Reader Support Disclosure:</strong> {SITE_DOMAIN} is
          reader-supported. When you buy sleeping pads or tent gear through our Amazon links, we may
          earn a small affiliate commission at no extra cost to you.{" "}
          <Link href="/affiliate-disclosure/" className="font-semibold text-[#047857] underline">
            Learn how we test floor fit
          </Link>
          .
        </p>

        {/* Header: Dual Template Variant (Photo vs Clean Typographic Technical Header) */}
        <header
          className={
            hasRealPhoto
              ? "mb-7"
              : "mb-8 rounded-3xl border border-[#c8d8ce] bg-gradient-to-br from-[#0a1813] via-[#10241d] to-[#163429] p-6 text-white shadow-lg sm:p-8"
          }
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider ${
                isTransactional
                  ? hasRealPhoto
                    ? "bg-amber-100 text-amber-900"
                    : "bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40"
                  : "bg-emerald-400/20 text-emerald-300 ring-1 ring-emerald-400/40"
              }`}
            >
              {isTransactional ? "Verified Fit Comparison" : "Floor Plan & Space Guide"}
            </span>
            <Link
              href={`/category/${article.cluster}/`}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                hasRealPhoto
                  ? "bg-[#ecfdf5] text-[#047857]"
                  : "bg-white/10 text-emerald-100 hover:bg-white/20"
              }`}
            >
              {cluster?.shortName || clusterName}
            </Link>
            <span className={`font-mono text-[11px] ${hasRealPhoto ? "text-[#4b5e55]" : "text-emerald-200/75"}`}>
              Updated {article.updatedAt} · {article.readTime} · {article.wordCount.toLocaleString()} words
            </span>
          </div>

          <h1
            className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
              hasRealPhoto ? "text-[#0f1f19]" : "text-white"
            }`}
          >
            {article.title}
          </h1>

          {article.fitSpecBadge && (
            <div
              className={`mt-5 grid gap-2.5 rounded-2xl p-4 text-xs sm:grid-cols-2 ${
                hasRealPhoto
                  ? "border border-[#d6e0d9] bg-white"
                  : "border border-white/15 bg-black/25 text-emerald-50"
              }`}
            >
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider opacity-70">
                  Target Tent / Geometry
                </span>
                <strong>{article.fitSpecBadge.targetTent}</strong>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider opacity-70">
                  Fit Classification
                </span>
                <strong className={hasRealPhoto ? "text-[#047857]" : "text-emerald-300"}>
                  {article.fitSpecBadge.fitClassification}
                </strong>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider opacity-70">
                  Measured Floor Dimensions
                </span>
                <strong className="font-mono">{article.fitSpecBadge.floorDimensions}</strong>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-wider opacity-70">
                  Remaining Backpack Room
                </span>
                <strong>{article.fitSpecBadge.backpackSpaceNote}</strong>
              </div>
            </div>
          )}
        </header>

        {/* Direct Answer / Quick Fit Verdict Box (50-60 word snippet target) */}
        <section className="mb-8 rounded-2xl border-l-4 border-[#10b981] bg-white p-5 shadow-xs">
          <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#047857]">
            {isTransactional ? "Quick Fit Verdict" : "Direct Floor-Plan Answer"}
          </p>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-[#0f1f19]">
            {article.directAnswer}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            <Link
              href="/#simulator"
              className="font-display font-bold text-[#047857] underline decoration-emerald-400 underline-offset-4 hover:text-[#065f46]"
            >
              Test your exact tent in our Top-Down Scale Simulator →
            </Link>
          </div>
        </section>

        {/* ABOVE-THE-FOLD Quick Comparison Table on Transactional Articles */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="mb-8 overflow-hidden rounded-2xl border border-[#d6e0d9] bg-white shadow-xs">
            <div className="border-b border-[#d6e0d9] bg-[#0a1813] px-5 py-3.5 text-white">
              <h2 className="font-display text-lg font-extrabold">
                {article.comparisonTable.caption || "Quick Tent Fit & Sleeping Pad Comparison"}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#ecfdf5] text-[#0f1f19]">
                    {article.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-display font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="border-t border-[#e5ece7] hover:bg-[#f9fbfa]">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-3 ${cIdx === 0 ? "font-bold text-[#0f1f19]" : "text-[#32463d]"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ONLY render real photo for the 20 selected transactional articles (requiresImage === true) */}
        {hasRealPhoto && article.image && (
          <figure className="mb-8 overflow-hidden rounded-2xl border border-[#d6e0d9] bg-white shadow-sm">
            <img
              src={article.image}
              alt={article.imageAlt || article.title}
              width={article.imageWidth || 840}
              height={article.imageHeight || 560}
              className="h-auto w-full object-cover"
              loading="eager"
              decoding="async"
            />
            <figcaption className="border-t border-[#e5ece7] px-4 py-2.5 text-xs text-[#4b5e55]">
              {article.imageAlt || article.title}
            </figcaption>
          </figure>
        )}

        {/* Table of Contents (Jump Links for SERP sitelinks) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of contents"
            className="mb-8 rounded-2xl border border-[#d6e0d9] bg-white p-5"
          >
            <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#047857]">
              On This Page
            </p>
            <ol className="mt-2.5 grid gap-1.5 text-sm sm:grid-cols-2">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex items-baseline gap-2 text-[#1e3129] transition hover:text-[#047857] hover:underline"
                  >
                    <span className="font-mono text-xs text-emerald-700">{idx + 1}.</span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Pure-SVG To-Scale Floor Diagram (gives visual answer without <img> weight) */}
        {article.floorDiagram && <TentFloorScaleDiagram spec={article.floorDiagram} />}

        {/* Transactional Sleeping Pad Deep Evaluations */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="pad-evaluations" className="mb-10 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f19]">
              Detailed Sleeping Pad Fit Analysis
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name}
                className="card spot overflow-hidden p-6 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#047857]">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#0a1813] text-emerald-300">
                      {idx + 1}
                    </span>
                    {prod.badge || prod.fitStatus}
                  </span>
                  <span className="rounded-full bg-[#ecfdf5] px-3 py-1 font-mono text-[11px] font-bold text-[#047857]">
                    {prod.fitStatus}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-extrabold text-[#0f1f19]">
                  {prod.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#047857]">
                  Best For: {prod.bestFor}
                </p>

                <div className="mt-3 rounded-xl border border-[#d6e0d9] bg-[#f6f7f3] px-3.5 py-2 font-mono text-xs text-[#0f1f19]">
                  <strong>Dimensions &amp; Specs:</strong> {prod.padDims}
                  {prod.priceRange ? ` · Typical Price: ${prod.priceRange}` : ""}
                </div>

                <p className="mt-3.5 text-[0.98rem] leading-relaxed text-[#1e3129]">
                  {prod.analysis}
                </p>

                {prod.keySpecs && prod.keySpecs.length > 0 && (
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {prod.keySpecs.map((spec) => (
                      <li
                        key={spec}
                        className="rounded-lg border border-[#d6e0d9] bg-white px-2.5 py-1 font-mono text-[11px] text-[#32463d]"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#ecfdf5]/80 p-3.5">
                    <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#047857]">
                      What Works Well
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-[#1e3129]">
                      {prod.pros.map((pro) => (
                        <li key={pro}>✓ {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-amber-50/80 p-3.5">
                    <p className="font-display text-xs font-extrabold uppercase tracking-wider text-amber-800">
                      Fit Trade-Offs
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-[#1e3129]">
                      {prod.cons.map((con) => (
                        <li key={con}>– {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5ece7] pt-4">
                  <span className="text-xs text-[#4b5e55]">
                    Verified dimensions for tent floor pairing
                  </span>
                  <AmazonButton
                    queryUS={prod.queryUS}
                    queryES={prod.queryES}
                    asinUS={prod.asinUS}
                    asinES={prod.asinES}
                    label="Check Price on Amazon"
                  />
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Editorial Content Sections */}
        <div className="prose-tpf">
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={secId} id={secId} className="mb-8">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="my-4 space-y-2 rounded-2xl border border-[#d6e0d9] bg-white p-5 text-sm">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rotate-45 rounded-[2px] bg-[#10b981]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.callout && (
                  <aside className="my-5 rounded-2xl border border-amber-300/70 bg-amber-50/75 p-5 text-sm text-[#2d2007]">
                    <p className="font-display text-xs font-extrabold uppercase tracking-wider text-amber-800">
                      {sec.callout.label}
                    </p>
                    <p className="mt-1.5 mb-0">{sec.callout.text}</p>
                  </aside>
                )}
                {sec.table && (
                  <div className="my-6 overflow-x-auto rounded-2xl border border-[#d6e0d9] bg-white">
                    <table>
                      <thead>
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((r, rIdx) => (
                          <tr key={rIdx}>
                            {r.map((c, cIdx) => (
                              <td key={cIdx}>{c}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Contextual Amazon Product Card mid-article on Informational pages */}
                {!isTransactional && idx === 1 && (
                  <AmazonProductCard
                    product={clusterProduct}
                    contextLabel={`Top-Matched Pad for ${article.amazonProductFocus}`}
                  />
                )}
              </section>
            );
          })}

          {/* Buyer's Guide section for Transactional pages */}
          {isTransactional && article.buyersGuide && (
            <section
              id="buyers-guide"
              className="my-8 rounded-2xl border border-[#c8d8ce] bg-white p-6"
            >
              <h2 className="!mt-0">{article.buyersGuide.heading}</h2>
              {article.buyersGuide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          )}
        </div>

        {/* Guaranteed Amazon Product Card on every page */}
        {(isTransactional || article.sections.length < 2) && (
          <AmazonProductCard
            product={clusterProduct}
            contextLabel={`Editor's Pick: ${article.amazonProductFocus}`}
          />
        )}

        {/* FAQs */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="my-10">
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f19]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="card card-static group p-5 open:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0f1f19]">
                    <span>{faq.question}</span>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#ecfdf5] text-[#047857] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#32463d]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Editorial Authority Box */}
        <section className="my-10 rounded-2xl border border-[#d6e0d9] bg-white p-6 text-sm text-[#4b5e55]">
          <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#047857]">
            How We Research &amp; Verify Tent Floor Fit
          </p>
          <p className="mt-2 leading-relaxed">
            Every layout published by the <strong className="text-[#0f1f19]">{SITE_NAME} Gear Geometry Team</strong>{" "}
            cross-checks manufacturer floor-plan CAD widths (head width vs. tapered foot width and diagonal length)
            against inflated pad dimensions and typical bathtub sidewall slope losses at 3.0&quot;–4.5&quot; height.{" "}
            <Link href="/about/" className="font-semibold text-[#047857] underline">
              Read our full measurement methodology
            </Link>
            .
          </p>
        </section>

        {/* Related Cluster Guides (Zero Orphan Interlinking) */}
        {relatedArticles.length > 0 && (
          <section className="mt-12 border-t border-[#d6e0d9] pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-extrabold text-[#0f1f19]">
                Related {cluster?.shortName || "Tent Pad Fit"} Guides
              </h2>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#047857] hover:underline"
              >
                Explore full cluster →
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot flex flex-col justify-between p-5"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                      {rel.type === "transactional" ? "Fit Comparison" : "Blueprint Guide"}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#0f1f19]">
                      {rel.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5e55]">
                      {rel.metaDescription}
                    </p>
                  </div>
                  <span className="mt-3 text-xs font-bold text-[#047857]">Read Guide →</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
