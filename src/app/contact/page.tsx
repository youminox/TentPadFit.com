import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership notice and editorial contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19]">
        Legal Notice &amp; Contact
      </h1>
      <div className="prose-tpf mt-6 space-y-5">
        <p>
          Have a tent model you want added to our interactive top-down simulator, noticed a new
          season floor-plan revision, or have a legal inquiry regarding{" "}
          <strong>{SITE_DOMAIN}</strong>? Reach us directly below.
        </p>

        <div className="rounded-2xl border border-[#c8d8ce] bg-white p-6 text-sm shadow-xs">
          <h2 className="!mt-0 text-lg">Site Ownership &amp; Legal Notice</h2>
          <ul className="mt-3 space-y-2 text-[#1e3129]">
            <li>
              <strong>Domain:</strong> {SITE_DOMAIN}
            </li>
            <li>
              <strong>Owner / Legal Responsible:</strong> {LEGAL_OWNER.name}
            </li>
            <li>
              <strong>Domicile:</strong> {LEGAL_OWNER.location}
            </li>
            <li>
              <strong>Contact Email:</strong>{" "}
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="font-semibold text-[#047857] underline"
              >
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
