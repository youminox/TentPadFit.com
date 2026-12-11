import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19]">
        Amazon Affiliate Disclosure
      </h1>
      <div className="prose-tpf mt-6 space-y-5">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-[#2d2007]">
          <strong>Official Amazon Associates Statement:</strong> As an Amazon Associate,{" "}
          <strong>{SITE_DOMAIN}</strong> earns from qualifying purchases.
        </div>

        <p>
          <strong>{SITE_DOMAIN}</strong> is owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
          (contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#047857]">
            {LEGAL_OWNER.email}
          </a>
          ).
        </p>

        <h2>How Affiliate Links Work on {SITE_DOMAIN}</h2>
        <p>
          To keep our top-down Tent Pad Fit Simulator and 2,500+ compatibility guides free for
          campers, {SITE_DOMAIN} participates in the Amazon Services LLC Associates Program (USA,
          Amazon.com) and the Amazon EU Associates Programme (Spain/Europe, Amazon.es).
        </p>
        <p>
          When you click a sleeping pad, pad coupler, or camping accessory link marked with{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code> and make a purchase on Amazon, we may
          receive a small referral fee at <strong>zero additional cost to you</strong>.
        </p>

        <h2>Zero Pay-for-Fit Policy</h2>
        <p>
          No tent or sleeping pad brand can pay to change a dimensional fit verdict. If two 25-inch
          wide pads collide at the tapered foot of a tent floor, we state that clash plainly—even
          when both brands are sold on Amazon.
        </p>
      </div>
    </div>
  );
}
