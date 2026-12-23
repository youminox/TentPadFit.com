import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#1e3a2f] bg-[#0a1813] text-emerald-50/80">
      <div className="wrap py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1.4fr_1fr]">
          <div>
            <Link href="/" className="font-display text-2xl font-extrabold text-white">
              TentPadFit<span className="text-emerald-400">.com</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-emerald-100/70">
              Independent top-down tent floor and sleeping pad geometry reference. We compare real
              head-to-foot taper dimensions, bathtub wall height loss, and remaining backpack space
              across backpacking, ultralight, family, and vehicle tents.
            </p>
            <p className="mt-4 text-xs text-emerald-200/60">
              As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases via Amazon.com
              and Amazon.es at no extra cost to you.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-emerald-400">
              Tent &amp; Sleeping Pad Fit Clusters
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/category/${c.id}/`}
                    className="transition hover:text-emerald-300 hover:underline"
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-emerald-400">
              Editorial Trust &amp; Legal
            </h3>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link href="/guides/" className="transition hover:text-emerald-300">
                  All 2,500 Fit Guides Directory
                </Link>
              </li>
              <li>
                <Link href="/about/" className="transition hover:text-emerald-300">
                  About Us &amp; Measurement Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="transition hover:text-emerald-300">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="transition hover:text-emerald-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="transition hover:text-emerald-300">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="transition hover:text-emerald-300">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-emerald-100/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-semibold text-emerald-200 underline decoration-emerald-400/60 underline-offset-4 transition hover:text-emerald-300"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            . Contact:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-emerald-300">
              {LEGAL_OWNER.email}
            </a>
          </p>
          <p>100% Independent Floor-Plan Fit Analysis</p>
        </div>
      </div>
    </footer>
  );
}
