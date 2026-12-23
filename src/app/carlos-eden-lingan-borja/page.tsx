import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner & Founder",
  description: `Official owner profile for ${SITE_DOMAIN}, created and directed by Carlos Eden Lingan Borja (Charlie Lingan). Transparent editorial governance, brand history, and direct camper inquiries.`,
  alternates: { canonical: PAGE_CANONICAL },
  openGraph: {
    type: "profile",
    url: PAGE_CANONICAL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — ${SITE_DOMAIN}`,
    description: `Meet the legal owner and publisher behind ${SITE_DOMAIN}, our top-down tent floor and sleeping pad simulator, and independent backcountry fit guides.`,
  },
};

const BRAND_TRACK_RECORD = [
  {
    badge: "Venture 01",
    brand: "You Minox",
    focus:
      "Digital brand and specialized publishing platform built around clear product specs, honest buyer comparisons, and practical utility.",
  },
  {
    badge: "Venture 02",
    brand: "Venzzio",
    focus:
      "Consumer-facing brand experience emphasizing reliable positioning, customer clarity, and long-term audience trust.",
  },
  {
    badge: "Venture 03",
    brand: "Proflimsa",
    focus:
      "Established commercial venture grounded in operational consistency, real-world quality standards, and accountable leadership.",
  },
];

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    url: PAGE_CANONICAL,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      jobTitle: "Founder, Legal Owner & Editorial Director",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      worksFor: {
        "@type": "Organization",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
      },
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Variant 3: Full-bleed Alpine Topographic Hero Band */}
      <section className="hero py-14 sm:py-20">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap relative z-10">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300">
              Official Publisher &amp; E-E-A-T Ownership Record
            </span>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Carlos Eden Lingan Borja{" "}
              <span className="text-gradient">(Charlie Lingan)</span>
            </h1>

            <p className="text-base leading-relaxed text-emerald-50/85 sm:text-lg">
              <strong className="text-white">{SITE_DOMAIN}</strong> is owned and
              published by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              , founder, legal owner, and editorial director responsible for all
              tent-floor calculators, sleeping-pad fit analyses, and gear guides
              hosted on this domain.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 font-mono text-xs text-emerald-100">
                Owner: CARLOS EDEN LINGAN BORJA
              </span>
              <span className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 font-mono text-xs text-emerald-100">
                Base: {LEGAL_OWNER.location}
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1.5 font-mono text-xs text-amber-200 transition hover:bg-amber-400/25"
              >
                info@charlielingan.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="wrap py-12 sm:py-16 space-y-8">
        {/* Top Row: Two Balanced Editorial Cards (Mission + Governance) */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="card card-static p-7 sm:p-8 lg:col-span-7 space-y-4">
            <span className="eyebrow">Backcountry Fit Mission</span>
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f19] sm:text-3xl">
              Why TentPadFit.com Maps Tapered Tent Floors &amp; Sleeping Pad
              Widths
            </h2>
            <p className="text-sm leading-relaxed text-[#243830] sm:text-base">
              Buying a 2-person or 3-person tent and discovering at camp that
              two 25-inch wide pads buckle against a tapered foot wall is one of
              the most expensive mistakes in backpacking and family camping.{" "}
              {SITE_DOMAIN} was built to replace vague manufacturer capacity
              labels with an interactive top-down scale simulator that models
              head-to-foot floor taper, dual wide pads, dedicated double pads,
              adult-plus-kid setups, and remaining interior backpack space
              before you order.
            </p>
            <p className="text-sm leading-relaxed text-[#243830] sm:text-base">
              By factoring in bathtub sidewall slope loss from thick 3.5-inch to
              4.5-inch winter pads alongside realistic pack-storage clearance,
              our guides give campers verifiable measurements and plain-spoken
              verdicts that save both money and trail-day frustration.
            </p>
          </section>

          <section className="card card-static bg-[#ecfdf5]/65 p-7 sm:p-8 lg:col-span-5 space-y-4">
            <span className="eyebrow">Transparency &amp; Compliance</span>
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f19]">
              Publisher Accountability &amp; E-E-A-T Standards on TentPadFit.com
            </h2>
            <p className="text-sm leading-relaxed text-[#243830]">
              Publishing verifiable ownership under{" "}
              <strong className="text-[#0f1f19]">
                CARLOS EDEN LINGAN BORJA
              </strong>{" "}
              aligns {SITE_DOMAIN} with{" "}
              <strong className="text-[#0f1f19]">Google AdSense</strong>{" "}
              publisher policies, the{" "}
              <strong className="text-[#0f1f19]">
                Amazon Associates Operating Agreement
              </strong>
              , and Google&apos;s{" "}
              <strong className="text-[#0f1f19]">E-E-A-T</strong> guidelines.
            </p>
            <p className="text-sm leading-relaxed text-[#243830]">
              Every sleeping-pad fit call follows actual dimensional geometry.
              No brand or retailer can buy a passing fit badge when two mats
              physically clash inside a tapered ultralight shelter.
            </p>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <Link href="/about/" className="btn btn-ghost text-xs">
                Measurement Methodology
              </Link>
              <Link
                href="/affiliate-disclosure/"
                className="btn btn-ghost text-xs"
              >
                Affiliate Disclosure
              </Link>
            </div>
          </section>
        </div>

        {/* Middle Row: Full-Width 3-Column Business Trajectory Credential Showcase */}
        <section className="card card-static p-7 sm:p-9 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="eyebrow">Business Trajectory</span>
            <h2 className="font-display text-2xl font-extrabold text-[#0f1f19] sm:text-3xl">
              Entrepreneurial Track Record Guiding TentPadFit.com
            </h2>
            <p className="text-sm leading-relaxed text-[#243830] sm:text-base">
              Charlie Lingan is a digital entrepreneur and builder of
              established commercial brands with hands-on experience in product
              strategy, publishing operations, and buyer-first web tools. His
              entrepreneurial path includes recognized brand references such as{" "}
              <strong className="text-[#0f1f19]">You Minox</strong>,{" "}
              <strong className="text-[#0f1f19]">Venzzio</strong>, and{" "}
              <strong className="text-[#0f1f19]">Proflimsa</strong>, shaping
              the disciplined accuracy and transparency behind {SITE_DOMAIN}.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {BRAND_TRACK_RECORD.map((item) => (
              <div
                key={item.brand}
                className="rounded-2xl border border-[#d6e0d9] bg-[#f6f7f3] p-5 space-y-2.5"
              >
                <span className="inline-block rounded-full bg-[#0a1813] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                  {item.badge}
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#0f1f19]">
                  {item.brand}
                </h3>
                <p className="text-xs leading-relaxed text-[#3a4f46] sm:text-sm">
                  {item.focus}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Row: Contact & Official Personal Site Split */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-[22px] border border-[#1e3a2f] bg-[#0a1813] p-7 sm:p-8 text-emerald-50 space-y-4">
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400">
              Official Contact Channel
            </span>
            <h2 className="font-display text-2xl font-extrabold text-white">
              Direct Fit-Spec Corrections &amp; Partnership Contact at
              TentPadFit.com
            </h2>
            <p className="text-sm leading-relaxed text-emerald-100/80">
              Spotted a new model-year tent floor dimension, want us to add a
              specific double mattress or rooftop tent layout to the simulator,
              or reaching out with an editorial or commercial inquiry? Email the
              owner directly.
            </p>
            <div className="rounded-xl border border-emerald-400/25 bg-[#10241d] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
                Direct Publisher Inbox
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block font-mono text-base font-semibold text-amber-300 underline decoration-amber-300/60 underline-offset-4 hover:text-amber-200"
              >
                info@charlielingan.com
              </a>
            </div>
          </section>

          <section className="card card-static p-7 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="eyebrow">Founder Hub</span>
              <h2 className="font-display text-2xl font-extrabold text-[#0f1f19]">
                Official Personal Site of TentPadFit.com Founder Charlie Lingan
              </h2>
              <p className="text-sm leading-relaxed text-[#243830] sm:text-base">
                Campers, gear manufacturers, and publishing partners interested
                in the complete entrepreneurial profile, brand portfolio, and
                digital projects led by{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#047857] underline decoration-emerald-500/60 underline-offset-4 transition hover:text-[#0a1813]"
                >
                  Charlie Lingan
                </a>{" "}
                can visit his official personal website for additional
                background.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/#simulator" className="btn btn-primary text-xs">
                Launch Tent Pad Simulator →
              </Link>
              <Link href="/contact/" className="btn btn-ghost text-xs">
                Legal Notice
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
