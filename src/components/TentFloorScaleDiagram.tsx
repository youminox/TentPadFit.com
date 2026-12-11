import type { FloorScaleSpec } from "@/lib/articles";

interface TentFloorScaleDiagramProps {
  spec: FloorScaleSpec;
}

/**
 * Lightweight pure-SVG top-down to-scale tent floor vs sleeping pad diagram.
 * Renders zero <img> elements so imageless articles stay ultra-light (< 150 KB)
 * while still giving readers an immediate scaled visual answer.
 */
export default function TentFloorScaleDiagram({ spec }: TentFloorScaleDiagramProps) {
  const maxW = Math.max(spec.headWidthIn, spec.footWidthIn, 40);
  const maxL = Math.max(spec.floorLengthIn, 76);

  // Canvas viewBox: 520 x 300 (rotated horizontally or vertical top-down: vertical top-down feels natural!)
  // Let's draw horizontal orientation (Head on left, Foot on right) so it fits compactly in editorial columns!
  const padX = 54;
  const padY = 44;
  const drawW = 410;
  const drawH = 190;
  const scale = Math.min(drawW / maxL, drawH / maxW);

  const tentLenPx = spec.floorLengthIn * scale;
  const headHPx = spec.headWidthIn * scale;
  const footHPx = spec.footWidthIn * scale;

  const x0 = padX + (drawW - tentLenPx) / 2;
  const x1 = x0 + tentLenPx;
  const cy = padY + drawH / 2;

  const headTop = cy - headHPx / 2;
  const headBot = cy + headHPx / 2;
  const footTop = cy - footHPx / 2;
  const footBot = cy + footHPx / 2;

  const totalPadHeadW = spec.pads.reduce((s, p) => s + p.headWidthIn, 0);
  const totalPadFootW = spec.pads.reduce((s, p) => s + p.footWidthIn, 0);
  const maxPadLen = Math.max(...spec.pads.map((p) => p.lengthIn), 0);

  const footOverflow = totalPadFootW > spec.footWidthIn;
  const headOverflow = totalPadHeadW > spec.headWidthIn;
  const freeFootLenIn = Math.max(0, Math.round((spec.floorLengthIn - maxPadLen) * 10) / 10);

  // Stack pads vertically centered along cy (head at x0 + 4px)
  const totalPadHeadPx = totalPadHeadW * scale;
  let curY = cy - totalPadHeadPx / 2;

  const padPolygons = spec.pads.map((p) => {
    const ph = p.headWidthIn * scale;
    const pf = p.footWidthIn * scale;
    const pl = p.lengthIn * scale;
    const px0 = x0 + 3;
    const px1 = px0 + pl;
    const yHeadCenter = curY + ph / 2;
    const y0Top = curY + 1;
    const y0Bot = curY + ph - 1;
    const y1Top = yHeadCenter - pf / 2 + 1;
    const y1Bot = yHeadCenter + pf / 2 - 1;
    curY += ph;
    return {
      ...p,
      points: `${px0.toFixed(1)},${y0Top.toFixed(1)} ${px1.toFixed(1)},${y1Top.toFixed(1)} ${px1.toFixed(1)},${y1Bot.toFixed(1)} ${px0.toFixed(1)},${y0Bot.toFixed(1)}`,
      cx: (px0 + px1) / 2,
      cy: yHeadCenter,
    };
  });

  const isTapered = Math.abs(spec.headWidthIn - spec.footWidthIn) >= 1;

  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-[#c8d8ce] bg-[#0a1813] p-5 text-white shadow-md">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
            To-Scale Top-Down Floor Blueprint
          </p>
          <p className="font-display text-base font-bold text-white">
            {spec.tentName} — {spec.padSummary}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold ${
            footOverflow || headOverflow
              ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/50"
              : "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/50"
          }`}
        >
          {footOverflow
            ? `Foot Taper Overlap (+${(totalPadFootW - spec.footWidthIn).toFixed(1)}")`
            : headOverflow
            ? `Head Width Exceeded (+${(totalPadHeadW - spec.headWidthIn).toFixed(1)}")`
            : `Clearance OK · ${freeFootLenIn}" Foot Buffer`}
        </span>
      </div>

      <svg
        viewBox="0 0 520 278"
        className="h-auto w-full rounded-xl bg-[#0e221b]"
        role="img"
        aria-label={`To-scale top-down diagram of ${spec.tentName} floor (${spec.headWidthIn}" head, ${spec.footWidthIn}" foot, ${spec.floorLengthIn}" length) with ${spec.padSummary}`}
      >
        {/* Blueprint grid */}
        <defs>
          <pattern id="tpf-grid-sm" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="520" height="278" fill="url(#tpf-grid-sm)" />

        {/* Tent Floor Polygon */}
        <polygon
          points={`${x0.toFixed(1)},${headTop.toFixed(1)} ${x1.toFixed(1)},${footTop.toFixed(1)} ${x1.toFixed(1)},${footBot.toFixed(1)} ${x0.toFixed(1)},${headBot.toFixed(1)}`}
          fill="#153328"
          stroke="#34d399"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Remaining Foot Backpack Zone if >= 8" */}
        {freeFootLenIn >= 8 && (
          <g>
            <rect
              x={x0 + maxPadLen * scale + 5}
              y={footTop + 6}
              width={Math.max(12, x1 - (x0 + maxPadLen * scale) - 9)}
              height={Math.max(16, footHPx - 12)}
              rx="4"
              fill="rgba(245,158,11,0.12)"
              stroke="#fbbf24"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <text
              x={x0 + maxPadLen * scale + 5 + Math.max(12, x1 - (x0 + maxPadLen * scale) - 9) / 2}
              y={cy + 3}
              textAnchor="middle"
              fill="#fde68a"
              fontSize="9"
              fontFamily="monospace"
            >
              Pack
            </text>
          </g>
        )}

        {/* Sleeping Pads */}
        {padPolygons.map((p, idx) => (
          <g key={idx}>
            <polygon
              points={p.points}
              fill={p.color}
              fillOpacity="0.72"
              stroke={footOverflow || headOverflow ? "#fbbf24" : "#d1fae5"}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <text
              x={p.cx}
              y={p.cy + 3}
              textAnchor="middle"
              fill="#051b13"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {p.label}
            </text>
          </g>
        ))}

        {/* Dimension Annotations */}
        <text x={x0 - 8} y={cy} textAnchor="end" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
          Head
        </text>
        <text x={x0 - 8} y={cy + 13} textAnchor="end" fill="#fff" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          {spec.headWidthIn}&quot;
        </text>

        <text x={x1 + 8} y={cy} textAnchor="start" fill={isTapered ? "#fbbf24" : "#6ee7b7"} fontSize="10" fontFamily="monospace">
          {isTapered ? "Tapered Foot" : "Foot"}
        </text>
        <text x={x1 + 8} y={cy + 13} textAnchor="start" fill="#fff" fontSize="10.5" fontWeight="700" fontFamily="monospace">
          {spec.footWidthIn}&quot;
        </text>

        {/* Bottom Length Dimension Line */}
        <line x1={x0} y1="252" x2={x1} y2="252" stroke="#6ee7b7" strokeWidth="1" strokeDasharray="3 3" />
        <text x={(x0 + x1) / 2} y="266" textAnchor="middle" fill="#a7f3d0" fontSize="10.5" fontFamily="monospace">
          Floor Length: {spec.floorLengthIn}&quot; ({Math.round(spec.floorLengthIn * 2.54)} cm) · Pads: {totalPadHeadW}&quot; head / {totalPadFootW}&quot; foot
        </text>
      </svg>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-100/75">
        <span>
          <strong className="text-emerald-300">Gear &amp; Backpack Buffer:</strong> {spec.gearNote}
        </span>
        <span className="font-mono text-[11px] text-emerald-300/80">1:1 Proportional SVG Scale</span>
      </figcaption>
    </figure>
  );
}
