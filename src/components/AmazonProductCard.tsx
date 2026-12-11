import type { AmazonProductRecommendation } from "@/lib/amazon";
import AmazonButton from "./AmazonButton";

interface AmazonProductCardProps {
  product: AmazonProductRecommendation;
  contextLabel?: string;
}

export default function AmazonProductCard({
  product,
  contextLabel = "Recommended Tent-Matched Pad",
}: AmazonProductCardProps) {
  return (
    <aside className="card spot my-8 overflow-hidden border-[#a7f3d0] bg-gradient-to-br from-white via-[#f7fbf9] to-[#ecfdf5] p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0a1813] px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          {product.badge}
        </span>
        <span className="rounded-full border border-emerald-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-emerald-800">
          {product.fitStatus}
        </span>
      </div>

      <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#047857]">
        {contextLabel}
      </p>
      <h3 className="mt-1 font-display text-xl font-extrabold text-[#0f1f19]">
        {product.title}
      </h3>
      <p className="mt-1.5 text-sm text-[#4b5e55]">{product.subtitle}</p>

      <div className="mt-3 rounded-xl border border-emerald-200/70 bg-white/90 px-3.5 py-2 font-mono text-xs text-[#0f1f19]">
        <strong>Measured Pad Spec:</strong> {product.padDimensions}
      </div>

      <ul className="mt-4 space-y-1.5 text-sm text-[#1e3129]">
        {product.features.map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="mt-0.5 text-emerald-600">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200/70 pt-4">
        <div className="text-xs text-[#4b5e55]">
          <span className="block font-semibold text-[#0f1f19]">
            Typical Street Price: {product.priceRange}
          </span>
          <span>Auto-routed to Amazon.com (US) or Amazon.es (Spain/EU)</span>
        </div>
        <AmazonButton
          queryUS={product.queryUS}
          queryES={product.queryES}
          asinUS={product.asinUS}
          asinES={product.asinES}
          label={product.ctaLabel}
        />
      </div>
    </aside>
  );
}
