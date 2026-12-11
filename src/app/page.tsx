import Link from "next/link";
import SplitHeading from "@/components/SplitHeading";
import TentPadFitSimulator from "@/components/TentPadFitSimulator";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { SLEEPING_PAD_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getArticlesByCluster,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const MARQUEE_ROW_1 = [
  "Big Agnes Copper Spur HV UL2 (52\"→42\")",
  "REI Half Dome SL 2+ (56\"×92\")",
  "Durston X-Mid 2 (52\"×92\")",
  "MSR Hubba Hubba NX 2 (50\"×84\")",
  "NEMO Dagger OSMO 2P & 3P",
  "Zpacks Duplex (45\"×90\")",
  "Gazelle T4 Hub (94\"×94\")",
  "Coleman Sundome 4P & 6P",
];

const MARQUEE_ROW_2 = [
  "2 × 25\" Wide Rectangular vs Mummy",
  "Exped MegaMat Duo M & LW+",
  "Therm-a-Rest NeoAir XLite NXT",
  "Big Agnes Rapide SL Double",
  "Adult Wide + Kid 48\" Short Pad",
  "Bathtub Wall-Slope Deduction",
  "Remaining 55L Backpack Space",
  "Top-Down Scale Blueprints",
];

const HOME_FAQS = [
  {
    q: "Do two 25-inch wide sleeping pads fit inside a standard 2-person backpacking tent?",
    a: "Only if the tent floor is at least 50 inches wide from head to foot—such as the REI Half Dome SL 2+ (56\"), Durston X-Mid 2 (52\"), or MSR Hubba Hubba NX 2 (50\"). Tapered ultralight tents like the Big Agnes Copper Spur HV UL2 narrow from 52\" at the head to 42\" at the feet, so two 25\" rectangular pads overlap by 8 inches unless you switch to tapered mummy pads.",
  },
  {
    q: "Why do 4-inch thick sleeping pads feel tighter than the tent spec sheet says?",
    a: "Manufacturers measure floor width flat at ground level. Because tent sidewalls angle inward above the bathtub corners, a 3.5\" to 4.5\" thick insulated mattress sits higher up the slope—reducing usable lateral clearance by 1.5\" to 3.0\" depending on pole geometry.",
  },
  {
    q: "How much interior floor space stays open for backpacks when using an adult + kid pad combo?",
    a: "Pairing a 25\"×72\" adult wide pad with a 20\"×48\" child short pad totals 45\" across the shoulders and leaves an unobstructed 20\"×24\" to 20\"×40\" floor corner at the foot of the child's pad—plenty of space to bring a 50L–60L backpack and boots safely inside.",
  },
  {
    q: "Should couples buy one double sleeping pad or two coupled single pads?",
    a: "A dedicated 40\"–47\" double pad (such as the Big Agnes Rapide SL Double or Klymit Double V) eliminates the cold center gap and fits tapered 42\" foot ends cleanly, whereas two coupled 25\" pads split carry weight between two backpacks and allow individual firmness tuning.",
  },
  {
    q: "How does TentPadFit.com calculate remaining gear space?",
    a: "Our simulator subtracts each pad's real trapezoidal footprint from your tent's head-to-foot trapezoid area, checks unobstructed foot-end length clearance and side corridors, and factors in exterior vestibule square footage.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: Home visual gallery ONLY displays transactional articles with verified <100KB .webp images
  const featuredPhotoReviews = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfoGuides = getFeaturedInformationalArticles(6);

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_DOMAIN,
        description:
          "Interactive top-down tent floor and sleeping pad fit simulator with 2,500 verified fit comparisons and floor-plan guides.",
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
      />

      {/* 1. HERO + INTERACTIVE TOP-DOWN SCALE SIMULATOR */}
      <section className="hero pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="wrap relative">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-300">
              Top-Down Scale Geometry · {allArticles.length > 0 ? `${allArticles.length.toLocaleString()} Verified Guides` : "2,500 Fit Guides"}
            </span>
            <h1 className="hero-title mt-5">
              Which Sleeping Pads{" "}
              <span className="hw">Actually Fit</span> Inside Your Tent?
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/80 sm:text-lg">
              Pick your tent and test <strong className="text-white">two 25&quot; wide pads</strong>, a{" "}
              <strong className="text-white">double mattress</strong>, or an{" "}
              <strong className="text-white">adult + child layout</strong> from above. Our to-scale
              blueprint accounts for <strong className="text-amber-300">tapered foot ends</strong>,
              thick-pad sidewall squeeze, and remaining interior space for backpacks.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href="#simulator" data-magnetic className="btn btn-amber shine text-sm">
                Launch Top-Down Simulator ↓
              </a>
              <Link href="/#featured-reviews" data-magnetic className="btn btn-glass text-sm">
                Browse Illustrated Pad Reviews
              </Link>
              <Link href="/guides/" data-magnetic className="btn btn-glass text-sm">
                Explore All 2,500 Guides
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <TentPadFitSimulator />
          </div>
        </div>
      </section>

      {/* 2. BIDIRECTIONAL MARQUEE (prunex1.com GPU ribbon) */}
      <div className="relative border-y border-[#d6e0d9] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#0f1f19]/85 sm:text-lg"
              aria-hidden={k === 1}
            >
              {MARQUEE_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-emerald-400 to-amber-500" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#047857]/80"
            >
              {MARQUEE_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. MANDATORY VISUAL PHOTO GALLERY — EXCLUSIVELY requiresImage:true TRANSACTIONAL ARTICLES */}
      {featuredPhotoReviews.length > 0 && (
        <section id="featured-reviews" className="wrap py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow" data-reveal>
                Verified Visual Fit Comparisons
              </span>
              <SplitHeading
                text="Featured Tent & Sleeping Pad"
                accent={{ text: "Photo Reviews", className: "text-[#047857]" }}
                className="section-title mt-3"
              />
              <p className="mt-3 text-base text-[#4b5e55]" data-reveal>
                Our flagship model-specific sleeping pad buying comparisons—each tested against real
                head/foot tent floor geometry, wall slope clearance, and side-by-side pad fit.
              </p>
            </div>
            <Link href="/guides/" className="btn btn-ghost text-xs" data-magnetic>
              View All {allArticles.length.toLocaleString()} Guides →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPhotoReviews.map((art, idx) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="card spot group flex flex-col overflow-hidden"
                data-reveal
                data-reveal-delay={String(idx % 4)}
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0a1813]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading={idx < 4 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0a1813]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
                    Fit Review
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-extrabold leading-snug text-[#0f1f19] group-hover:text-[#047857]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4b5e55]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 font-mono text-[11px] font-bold text-[#047857]">
                    <span>{art.wordCount.toLocaleString()} words</span>
                    <span>Compare Pads →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. WHY TWO SPEC SHEETS LIE — TAPER & BATHTUB WALL GEOMETRY */}
      <section className="relative isolate overflow-hidden bg-[#0a1813] py-20 text-white">
        <div className="hero-grid opacity-45" aria-hidden="true" />
        <div className="wrap relative grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="eyebrow !text-emerald-400" data-reveal>
              Why Two Spec Sheets Aren&apos;t Enough
            </span>
            <SplitHeading
              text="Tapered Floors &amp;"
              accent={{ text: "Bathtub Wall Squeeze", className: "text-gradient" }}
              className="section-title mt-3"
            />
            <p className="mt-4 text-base leading-relaxed text-emerald-100/80" data-reveal>
              A tent advertised as <strong className="text-white">52 inches wide</strong> sounds like an
              easy fit for two 25-inch wide pads. In reality, many ultralight 2-person tents taper down
              to <strong className="text-amber-300">42 inches at the feet</strong>—and a 4-inch thick
              insulated pad sits higher up the sloped inner wall, stealing another 2 inches of usable width.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3" data-reveal>
              {[
                ["52\" → 42\"", "Foot Taper Trap"],
                ["-2.0\" Width", "4\" Pad Slope Loss"],
                ["20\" × 24\"", "Kid-Pad Pack Corner"],
              ].map(([num, label]) => (
                <div key={label} className="glass p-4 text-center">
                  <p className="font-mono text-lg font-extrabold text-emerald-300">{num}</p>
                  <p className="mt-1 text-xs font-semibold text-white/80">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/category/tent-floor-plan-blueprints-backpack-gear-space/"
                className="btn btn-primary text-xs"
                data-magnetic
              >
                How to Read Tent Floor Plans
              </Link>
              <Link
                href="/category/ultralight-tapered-trekking-pole-tent-pads/"
                className="btn btn-glass text-xs"
                data-magnetic
              >
                Tapered UL Tent Pad Guides
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/5 p-6">
            <AmazonProductCard
              product={SLEEPING_PAD_CATALOG.THERMAREST_XLITE_NXT}
              contextLabel="Top Taper-Safe Ultralight Sleeping Pad"
            />
          </div>
        </div>
      </section>

      {/* 5. BENTO GRID OF ALL 10 INDEXABLE CATEGORY HUBS (Max 2 Clicks to Every Guide) */}
      <section className="wrap py-20">
        <div className="mb-10 max-w-2xl">
          <span className="eyebrow" data-reveal>
            10 Topical Silo Hubs
          </span>
          <SplitHeading
            text="Every Tent Style &amp; Pad Combo,"
            accent={{ text: "Organized by Floor Geometry", className: "text-[#047857]" }}
            className="section-title mt-3"
          />
        </div>

        <div className="grid auto-rows-[minmax(190px,auto)] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c, i) => {
            const count = getArticlesByCluster(c.id).length;
            const big = i === 0;
            const wide = i === 1 || i === 4 || i === 9;
            return (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                className={`card spot group flex flex-col p-6 ${
                  big
                    ? "spot-dark border-transparent bg-gradient-to-br from-[#0a1813] via-[#102d22] to-[#064e3b] text-white md:col-span-2 lg:row-span-2"
                    : ""
                } ${wide ? "lg:col-span-2" : ""}`}
                data-reveal
                data-reveal-delay={String(i % 4)}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      big ? "bg-emerald-400/20 text-emerald-300" : "bg-[#ecfdf5] text-[#047857]"
                    }`}
                  >
                    {c.eyebrow}
                  </span>
                  <span
                    className={`font-mono text-xs font-bold ${
                      big ? "text-amber-300" : "text-[#047857]"
                    }`}
                  >
                    {count > 0 ? `${count} guides` : `${c.transactionalTarget + c.informationalTarget} planned`}
                  </span>
                </div>
                <h3
                  className={`mt-4 font-display font-extrabold ${
                    big ? "text-2xl sm:text-3xl" : "text-xl"
                  }`}
                >
                  {c.name}
                </h3>
                <p className={`mt-2 text-sm ${big ? "text-emerald-100/80" : "text-[#4b5e55]"}`}>
                  {c.description}
                </p>
                <span
                  className={`mt-auto pt-5 font-display text-xs font-bold uppercase tracking-wider ${
                    big ? "text-amber-300" : "text-[#047857]"
                  }`}
                >
                  Explore Cluster →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. LATEST FLOOR PLAN & BACKPACK SPACE GUIDES (Informational) */}
      {featuredInfoGuides.length > 0 && (
        <section className="border-y border-[#d6e0d9] bg-white py-20">
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow" data-reveal>
                  Blueprint &amp; Backpack Space Library
                </span>
                <SplitHeading
                  text="How to Read Tent Floor Plans"
                  accent={{ text: "& Measure Gear Clearance", className: "text-[#047857]" }}
                  className="section-title mt-2"
                />
              </div>
              <Link href="/guides/" className="btn btn-ghost text-xs" data-magnetic>
                Browse Full Directory →
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {featuredInfoGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/${g.slug}/`}
                  className="card spot flex flex-col justify-between p-6"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#047857]">
                      Technical Guide · {g.readTime}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-extrabold text-[#0f1f19]">
                      {g.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-[#4b5e55]">
                      {g.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 font-display text-xs font-bold text-[#047857]">
                    Read Floor Blueprint →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. HOME FAQS */}
      <section className="wrap py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow" data-reveal>
              Quick Answers
            </span>
            <SplitHeading
              text="Tent Pad Fit"
              accent={{ text: "FAQs", className: "text-[#047857]" }}
              className="section-title mt-3"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#4b5e55]">
              Have an unusual tent taper, a 6&apos;4&quot; tall partner, or a dog bed to fit beside two pads?
              Use our interactive simulator above or ask the TentPadFit AI Advisor in the bottom-right corner.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/about/" className="btn btn-ghost text-xs" data-magnetic>
                Our Measurement Methodology
              </Link>
              <a href="#simulator" className="btn btn-primary text-xs" data-magnetic>
                Open Scale Simulator
              </a>
            </div>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details key={f.q} className="card card-static group p-5 open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#0f1f19]">
                  <span>{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ecfdf5] text-[#047857] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4b5e55]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
