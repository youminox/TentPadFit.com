"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a1813]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-[#051b13] shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <polygon points="3,5 21,5 18,19 6,19" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
              <rect x="6.5" y="7.5" width="4.5" height="9" rx="1" fill="currentColor" />
              <rect x="13" y="7.5" width="4.5" height="9" rx="1" fill="currentColor" fillOpacity="0.65" />
            </svg>
          </span>
          <span>
            {SITE_DOMAIN.replace(".com", "")}
            <span className="text-emerald-400">.com</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium text-emerald-50/85 lg:flex">
          <Link href="/#simulator" className="transition hover:text-emerald-300">
            Scale Simulator
          </Link>
          <Link href="/#featured-reviews" className="transition hover:text-emerald-300">
            Photo Reviews
          </Link>
          <Link href="/category/two-person-backpacking-tent-pad-fit/" className="transition hover:text-emerald-300">
            2P Tents
          </Link>
          <Link href="/category/ultralight-tapered-trekking-pole-tent-pads/" className="transition hover:text-emerald-300">
            Tapered UL
          </Link>
          <Link href="/category/double-sleeping-pads-for-couples-tents/" className="transition hover:text-emerald-300">
            Double Pads
          </Link>
          <Link href="/guides/" className="transition hover:text-emerald-300">
            All 2,500 Guides
          </Link>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={() => openChat()}
            data-magnetic
            className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 font-display text-xs font-bold text-emerald-200 transition hover:bg-emerald-500/25"
          >
            Ask Pad Fit AI
          </button>
          <Link
            href="/#simulator"
            data-magnetic
            className="rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 font-display text-xs font-extrabold text-[#1c1002] shadow-md transition hover:brightness-105"
          >
            Check My Tent
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
          className="rounded-xl border border-white/15 px-3 py-1.5 text-xs font-bold text-white lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0d211a] px-5 py-4 lg:hidden">
          <div className="grid gap-2 text-sm">
            <Link href="/#simulator" onClick={() => setMobileOpen(false)} className="py-1 font-semibold text-emerald-300">
              Top-Down Tent Pad Simulator
            </Link>
            <Link href="/guides/" onClick={() => setMobileOpen(false)} className="py-1 text-white/90">
              Browse All 2,500 Guides
            </Link>
            {CLUSTERS.slice(0, 6).map((c) => (
              <Link
                key={c.id}
                href={`/category/${c.id}/`}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-xs text-emerald-100/80"
              >
                {c.shortName}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openChat();
              }}
              className="mt-2 rounded-xl bg-emerald-500 px-4 py-2 text-left font-display text-xs font-bold text-[#051b13]"
            >
              Ask Pad Fit AI Assistant
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
