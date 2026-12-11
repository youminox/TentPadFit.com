"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  asinUS,
  asinES,
  label = "Check Price on Amazon",
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl({ queryUS, queryES, asinUS, asinES }, region);
  const storeBadge = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      data-magnetic
      className={
        className ||
        "btn btn-amber shine text-sm"
      }
    >
      <span>{label}</span>
      <span className="rounded-full bg-black/10 px-2 py-0.5 text-[11px] font-semibold">
        {storeBadge} ↗
      </span>
    </a>
  );
}
