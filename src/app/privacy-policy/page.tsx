import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, detailing analytics, Google AdSense cookies, Amazon affiliate referrals, and AI chat data handling.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-extrabold text-[#0f1f19]">Privacy Policy</h1>
      <p className="mt-2 font-mono text-xs text-[#4b5e55]">Last updated: December 10, 2026</p>

      <div className="prose-tpf mt-6 space-y-5">
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong>{" "}
          (contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#047857]">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and safeguards visitor information.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          You can browse {SITE_DOMAIN} and use the interactive Tent Pad Fit Simulator without
          creating an account. If you voluntarily interact with our online AI Fit Advisor chat, we
          store an anonymous random browser visitor identifier, the page URL, and your chat messages
          so our team can monitor answer accuracy and improve tent compatibility data. Do not submit
          sensitive personal or payment information inside the chat box.
        </p>

        <h2>2. Cookies, Google AdSense &amp; Third-Party Vendors</h2>
        <p>
          Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s
          prior visits to this website or other websites. Google&apos;s use of advertising cookies
          enables it and its partners to serve ads to users based on their visit to {SITE_DOMAIN}{" "}
          and/or other sites on the Internet. Users may opt out of personalized advertising by
          visiting Google Ads Settings.
        </p>

        <h2>3. Amazon Associates Referral Links</h2>
        <p>
          Outbound links to Amazon.com and Amazon.es contain affiliate tracking tags. Once you click
          a product link, Amazon&apos;s own Privacy Notice governs your visit and purchases. We never
          receive your name, address, or payment details from Amazon.
        </p>

        <h2>4. Data Deletion &amp; Contact</h2>
        <p>
          To request deletion of any correspondence or chat transcript associated with your session,
          email <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#047857]">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
