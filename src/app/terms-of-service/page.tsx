import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing access to ${SITE_DOMAIN}, interactive floor-plan calculators, and editorial sleeping pad comparisons.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19]">Terms of Service</h1>
      <p className="mt-2 font-mono text-xs text-[#4b5e55]">Last updated: December 10, 2026</p>

      <div className="prose-tpf mt-6 space-y-5">
        <p>
          By accessing or using <strong>{SITE_DOMAIN}</strong> (owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>,
          email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#047857]">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>

        <h2>1. Informational &amp; Dimensional Guidance</h2>
        <p>
          All tent floor dimensions, taper ratios, sleeping pad specs, and simulator outputs on{" "}
          {SITE_DOMAIN} are provided for informational and gear-planning purposes. Manufacturers
          periodically revise tent floor patterns across model years, and fabric stretch or inflation
          pressure varies in the field. Always verify exact return policies and current year specs
          with the retailer before purchasing.
        </p>

        <h2>2. Intellectual Property</h2>
        <p>
          Original editorial copy, top-down floor diagrams, simulator logic, and compiled
          compatibility tables on {SITE_DOMAIN} belong to {LEGAL_OWNER.name}. All third-party tent
          and sleeping pad trademarks remain the property of their respective manufacturers.
        </p>

        <h2>3. External Retailer Links</h2>
        <p>
          {SITE_DOMAIN} links to external marketplaces including Amazon.com and Amazon.es. Prices,
          availability, and shipping terms are determined exclusively by those third-party sellers
          and may change without notice.
        </p>
      </div>
    </div>
  );
}
