import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Floor-Plan Measurement Methodology",
  description:
    "How TentPadFit.com evaluates tent floor geometry, head-to-foot taper ratios, bathtub wall slope loss, sleeping pad pairings, and remaining interior backpack space.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19] sm:text-4xl">
        About {SITE_DOMAIN} &amp; How We Verify Tent-to-Pad Fit
      </h1>
      <div className="prose-tpf mt-6 space-y-5">
        <p>
          <strong>{SITE_DOMAIN}</strong> exists to solve one frustrating backcountry gear puzzle:
          knowing whether two 25-inch wide pads, a dedicated double mattress, or an adult-plus-child
          pad combination will genuinely fit inside your tent before you set up camp at dusk.
        </p>

        <h2>Why Comparing Two Spec Sheets Often Fails</h2>
        <p>
          Tent manufacturers typically advertise peak floor width at the widest shoulder point,
          which hides two critical real-world constraints:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-sm">
          <li>
            <strong>Head-to-Foot Floor Taper:</strong> Many popular 2-person and 3-person ultralight
            tents taper 6 to 10 inches narrower at the foot end (for example, 52&quot; head narrowing
            to 42&quot; foot). Two 25&quot; rectangular pads physically collide by 8 inches unless
            you switch to tapered mummy pads or offset widths.
          </li>
          <li>
            <strong>Bathtub Sidewall Slope Compression:</strong> Spec widths are measured flat at
            ground zero. When you inflate a 3.5&quot; to 4.5&quot; thick insulated sleeping pad, its
            top surface rises into the inward-sloping tent walls, cutting 1.5&quot; to 3.0&quot; of
            usable lateral clearance.
          </li>
          <li>
            <strong>Interior Backpack &amp; Gear Space:</strong> Campers rarely sleep with empty
            tents. Every blueprint on {SITE_NAME} calculates the leftover floor buffer at the foot
            end and along side corridors so you know whether 40L–65L backpacks stay dry inside or
            belong under the vestibule.
          </li>
        </ul>

        <h2>Editorial Independence &amp; Ownership</h2>
        <p>
          {SITE_DOMAIN} is independently owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>.
          Questions, specification corrections, or partnership inquiries can be sent directly to{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#047857] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>

        <div className="pt-4">
          <Link href="/#simulator" className="btn btn-primary text-sm">
            Try the Top-Down Scale Simulator →
          </Link>
        </div>
      </div>
    </div>
  );
}
