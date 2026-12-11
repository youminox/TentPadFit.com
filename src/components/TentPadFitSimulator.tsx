"use client";

import { useMemo, useState } from "react";
import {
  PAD_COMBO_PRESETS,
  TENT_MODELS,
  type TentModelSpec,
} from "@/lib/tent-models";
import { SLEEPING_PAD_CATALOG } from "@/lib/amazon";
import AmazonButton from "./AmazonButton";
import { openChat } from "@/lib/chat-constants";

type UnitMode = "in" | "cm";
type CapacityFilter = "ALL" | "1P" | "2P" | "3P" | "4P-6P" | "RTT";

function fmt(inches: number, unit: UnitMode): string {
  if (unit === "cm") return `${Math.round(inches * 2.54)} cm`;
  const rounded = Math.round(inches * 10) / 10;
  return `${rounded}"`;
}

export default function TentPadFitSimulator() {
  const [unit, setUnit] = useState<UnitMode>("in");
  const [capFilter, setCapFilter] = useState<CapacityFilter>("ALL");
  const [selectedTentId, setSelectedTentId] = useState<string>("ba-copper-spur-hv-ul2");
  const [customMode, setCustomMode] = useState(false);

  // Custom tent state
  const [customHeadIn, setCustomHeadIn] = useState(52);
  const [customFootIn, setCustomFootIn] = useState(42);
  const [customLenIn, setCustomLenIn] = useState(88);
  const [customSlopeLoss, setCustomSlopeLoss] = useState(0.7);

  // Pad combo state
  const [selectedComboId, setSelectedComboId] = useState<string>("two-wide-rect");

  const filteredTents = useMemo(() => {
    if (capFilter === "ALL") return TENT_MODELS;
    if (capFilter === "2P") return TENT_MODELS.filter((t) => t.capacity === "2P" || t.capacity === "2P+");
    if (capFilter === "4P-6P") return TENT_MODELS.filter((t) => t.capacity === "4P" || t.capacity === "6P");
    return TENT_MODELS.filter((t) => t.capacity === capFilter);
  }, [capFilter]);

  const activeTent: TentModelSpec = useMemo(() => {
    if (customMode) {
      return {
        id: "custom-tent",
        brand: "Custom",
        name: `Custom Tent Floor (${customHeadIn}"/${customFootIn}" × ${customLenIn}")`,
        capacity: customHeadIn >= 88 ? "4P" : customHeadIn >= 62 ? "3P" : customHeadIn >= 40 ? "2P" : "1P",
        headWidthIn: customHeadIn,
        footWidthIn: customFootIn,
        lengthIn: customLenIn,
        floorAreaSqFt: Math.round((((customHeadIn + customFootIn) / 2) * customLenIn) / 144 * 10) / 10,
        vestibuleSqFt: 16,
        wallSlopeLossPerIn: customSlopeLoss,
        shapeLabel: Math.abs(customHeadIn - customFootIn) >= 1 ? "Tapered Trapezoid" : "Rectangular",
        notes: "Custom user floor dimensions with bathtub wall-slope deduction active.",
      };
    }
    return TENT_MODELS.find((t) => t.id === selectedTentId) || TENT_MODELS[0];
  }, [customMode, customHeadIn, customFootIn, customLenIn, customSlopeLoss, selectedTentId]);

  const activeCombo = useMemo(
    () => PAD_COMBO_PRESETS.find((c) => c.id === selectedComboId) || PAD_COMBO_PRESETS[0],
    [selectedComboId]
  );

  // Geometric calculations accounting for tapered floor AND bathtub sidewall slope loss on thick pads
  const calc = useMemo(() => {
    const maxPadThickness = Math.max(...activeCombo.pads.map((p) => p.thicknessIn));
    const extraHeight = Math.max(0, maxPadThickness - 1.5);
    const slopeDeductionIn = Math.round(extraHeight * activeTent.wallSlopeLossPerIn * 10) / 10;

    const usableHeadIn = Math.max(16, Math.round((activeTent.headWidthIn - slopeDeductionIn) * 10) / 10);
    const usableFootIn = Math.max(16, Math.round((activeTent.footWidthIn - slopeDeductionIn) * 10) / 10);

    const padsHeadIn = activeCombo.pads.reduce((s, p) => s + p.headWidthIn, 0);
    const padsFootIn = activeCombo.pads.reduce((s, p) => s + p.footWidthIn, 0);
    const maxPadLenIn = Math.max(...activeCombo.pads.map((p) => p.lengthIn));

    // Width of tent floor at the bottom edge of the longest pad (interpolating taper!)
    const padFootRatio = Math.min(1, maxPadLenIn / activeTent.lengthIn);
    const tentFloorAtPadFootIn =
      activeTent.headWidthIn - (activeTent.headWidthIn - activeTent.footWidthIn) * padFootRatio;
    const usableAtPadFootIn = Math.round((tentFloorAtPadFootIn - slopeDeductionIn) * 10) / 10;

    const headClearanceIn = Math.round((usableHeadIn - padsHeadIn) * 10) / 10;
    const footClearanceIn = Math.round((usableAtPadFootIn - padsFootIn) * 10) / 10;
    const lenClearanceIn = Math.round((activeTent.lengthIn - maxPadLenIn) * 10) / 10;

    // Raw floor clearances (ignoring bathtub wall press)
    const rawFootClearanceIn = Math.round((tentFloorAtPadFootIn - padsFootIn) * 10) / 10;
    const rawHeadClearanceIn = Math.round((activeTent.headWidthIn - padsHeadIn) * 10) / 10;

    let status: "confirmed" | "snug" | "overlap" = "confirmed";
    let verdictTitle = "Confirmed True Fit";
    let verdictExplain =
      "Pads sit flat inside the bathtub floor with clean sidewall breathing room and zero foot-end overlap.";

    if (rawHeadClearanceIn < -1 || rawFootClearanceIn < -1 || lenClearanceIn < 1) {
      status = "overlap";
      if (rawFootClearanceIn < -1 && rawHeadClearanceIn >= 0) {
        verdictTitle = "Foot-End Taper Overlap — Switch to Mummy or Narrower Pad";
        verdictExplain = `Pads fit at the ${fmt(activeTent.headWidthIn, unit)} head end, but collide by ${fmt(
          Math.abs(rawFootClearanceIn),
          unit
        )} where this tapered floor narrows to ${fmt(activeTent.footWidthIn, unit)} at the feet. Switch to tapered mummy pads or a 40" double pad.`;
      } else if (lenClearanceIn < 1) {
        verdictTitle = "Length Conflict — Sleeping Bag Wall Rub";
        verdictExplain = `Your longest pad (${fmt(maxPadLenIn, unit)}) leaves almost zero margin inside the ${fmt(
          activeTent.lengthIn,
          unit
        )} floor length, pushing your bag footbox against wet walls.`;
      } else {
        verdictTitle = "Too Wide for Floor Spec";
        verdictExplain = `Combined pad width (${fmt(padsHeadIn, unit)}) exceeds the ${fmt(
          activeTent.headWidthIn,
          unit
        )} tent floor width.`;
      }
    } else if (headClearanceIn < 0 || footClearanceIn < 0 || lenClearanceIn < 6) {
      status = "snug";
      verdictTitle = "Snug Wall-Touch Fit (Thick Pad Sidewall Squeeze)";
      verdictExplain = `Fits inside the flat floor spec, but your ${maxPadThickness}" pad height loses ~${fmt(
        slopeDeductionIn,
        unit
      )} to sloped sidewalls, pressing edges gently against the bathtub walls.`;
    }

    // Remaining backpack / gear storage calculation
    const tentAreaIn2 = ((activeTent.headWidthIn + activeTent.footWidthIn) / 2) * activeTent.lengthIn;
    const padsAreaIn2 = activeCombo.pads.reduce(
      (s, p) => s + ((p.headWidthIn + p.footWidthIn) / 2) * p.lengthIn,
      0
    );
    const freeAreaSqFt = Math.max(0, Math.round(((tentAreaIn2 - padsAreaIn2) / 144) * 10) / 10);

    // Check short pad foot pocket (e.g., Adult Wide + Kid Short leaves 24"+ x 20" open corner!)
    const hasShortPad = activeCombo.pads.some((p) => p.lengthIn <= 60);
    const sideStripIn = Math.max(0, Math.min(rawHeadClearanceIn, rawFootClearanceIn));

    let backpackVerdict = "Store 50L–65L backpacks under vestibules; keep daypacks & boots at foot.";
    if (sideStripIn >= 14 || lenClearanceIn >= 16 || (hasShortPad && freeAreaSqFt >= 6)) {
      backpackVerdict =
        "Room for TWO 55L backpacks inside the tent floor (alongside or in the open foot corner).";
    } else if (lenClearanceIn >= 10 || sideStripIn >= 9 || freeAreaSqFt >= 4.5) {
      backpackVerdict =
        "Fits ONE 45L–55L pack laid sideways at the foot (or two emptied packs + boots inside).";
    }

    return {
      maxPadThickness,
      slopeDeductionIn,
      usableHeadIn,
      usableFootIn,
      padsHeadIn,
      padsFootIn,
      maxPadLenIn,
      headClearanceIn,
      footClearanceIn,
      rawFootClearanceIn,
      lenClearanceIn,
      freeAreaSqFt,
      sideStripIn,
      status,
      verdictTitle,
      verdictExplain,
      backpackVerdict,
    };
  }, [activeTent, activeCombo, unit]);

  // Top-down SVG geometry (Vertical orientation: HEAD at top, FOOT at bottom — immediately intuitive!)
  const svgGeom = useMemo(() => {
    const vbW = 440;
    const vbH = 440;
    const marginX = 64;
    const marginY = 48;
    const availW = vbW - marginX * 2;
    const availH = vbH - marginY * 2;

    const maxWIn = Math.max(activeTent.headWidthIn, activeTent.footWidthIn, calc.padsHeadIn, 40);
    const maxLIn = Math.max(activeTent.lengthIn, calc.maxPadLenIn, 78);
    const scale = Math.min(availW / maxWIn, availH / maxLIn);

    const cx = vbW / 2;
    const tentTopY = marginY + (availH - activeTent.lengthIn * scale) / 2;
    const tentBotY = tentTopY + activeTent.lengthIn * scale;

    const headHalfPx = (activeTent.headWidthIn * scale) / 2;
    const footHalfPx = (activeTent.footWidthIn * scale) / 2;

    // Inner effective bathtub line (after thick-pad wall-slope deduction)
    const effHeadHalfPx = (calc.usableHeadIn * scale) / 2;
    const effFootHalfPx = (calc.usableFootIn * scale) / 2;

    // Pad polygons positioned from HEAD top downwards, centered horizontally
    const totalPadHeadPx = calc.padsHeadIn * scale;
    let curX = cx - totalPadHeadPx / 2;

    const padShapes = activeCombo.pads.map((p) => {
      const pwHead = p.headWidthIn * scale;
      const pwFoot = p.footWidthIn * scale;
      const pl = p.lengthIn * scale;
      const padCenterX = curX + pwHead / 2;
      const xHeadL = curX + 1.5;
      const xHeadR = curX + pwHead - 1.5;
      const xFootL = padCenterX - pwFoot / 2 + 1.5;
      const xFootR = padCenterX + pwFoot / 2 - 1.5;
      const yTop = tentTopY + 3;
      const yBot = yTop + pl;
      curX += pwHead;

      // Check if pad bottom corners extend outside the tent trapezoid edge at yBot
      const ratioAtBot = Math.min(1, p.lengthIn / activeTent.lengthIn);
      const tentHalfAtYBot = headHalfPx - (headHalfPx - footHalfPx) * ratioAtBot;
      const clashesWall =
        xFootL < cx - tentHalfAtYBot - 1 ||
        xFootR > cx + tentHalfAtYBot + 1 ||
        xHeadL < cx - headHalfPx - 1 ||
        xHeadR > cx + headHalfPx + 1;

      return {
        ...p,
        points: `${xHeadL.toFixed(1)},${yTop.toFixed(1)} ${xHeadR.toFixed(1)},${yTop.toFixed(1)} ${xFootR.toFixed(1)},${yBot.toFixed(1)} ${xFootL.toFixed(1)},${yBot.toFixed(1)}`,
        cx: padCenterX,
        cy: (yTop + yBot) / 2,
        yBot,
        xFootL,
        xFootR,
        clashesWall,
      };
    });

    const freeFootY = tentTopY + 3 + calc.maxPadLenIn * scale + 5;
    const freeFootH = Math.max(0, tentBotY - freeFootY - 5);

    return {
      vbW,
      vbH,
      cx,
      tentTopY,
      tentBotY,
      headHalfPx,
      footHalfPx,
      effHeadHalfPx,
      effFootHalfPx,
      padShapes,
      freeFootY,
      freeFootH,
      scale,
    };
  }, [activeTent, activeCombo, calc]);

  const recommendedProduct =
    SLEEPING_PAD_CATALOG[activeCombo.recommendedCatalogKey] ||
    SLEEPING_PAD_CATALOG.NEMO_TENSOR_ALL_SEASON;

  return (
    <div
      id="simulator"
      className="rounded-[28px] border border-white/15 bg-[#0d2019]/95 p-5 text-white shadow-[0_30px_80px_-24px_rgba(0,0,0,0.75)] sm:p-7"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Interactive Top-Down Scale Simulator
          </span>
          <h2 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
            Will Your Sleeping Pads Fit Inside Your Tent?
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUnit("in")}
            className={`rounded-full px-3 py-1 font-mono text-xs font-bold transition ${
              unit === "in"
                ? "bg-emerald-500 text-[#051b13]"
                : "border border-white/20 text-emerald-100/80 hover:bg-white/10"
            }`}
          >
            Inches (in)
          </button>
          <button
            type="button"
            onClick={() => setUnit("cm")}
            className={`rounded-full px-3 py-1 font-mono text-xs font-bold transition ${
              unit === "cm"
                ? "bg-emerald-500 text-[#051b13]"
                : "border border-white/20 text-emerald-100/80 hover:bg-white/10"
            }`}
          >
            Metric (cm)
          </button>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT: Controls */}
        <div className="space-y-5">
          {/* Step 1: Tent Picker */}
          <div className="rounded-2xl border border-white/10 bg-[#0a1813]/85 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="tent-select"
                className="font-display text-xs font-bold uppercase tracking-wider text-emerald-300"
              >
                1. Choose Your Tent Floor Plan
              </label>
              <button
                type="button"
                onClick={() => setCustomMode((v) => !v)}
                className="font-mono text-[11px] font-semibold text-amber-300 underline decoration-amber-400/50 underline-offset-4 hover:text-amber-200"
              >
                {customMode ? "← Pick From 34 Real Tents" : "+ Enter Custom Tapered Floor"}
              </button>
            </div>

            {!customMode ? (
              <>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {(["ALL", "1P", "2P", "3P", "4P-6P", "RTT"] as CapacityFilter[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setCapFilter(c);
                        const match = TENT_MODELS.find((t) =>
                          c === "ALL"
                            ? true
                            : c === "2P"
                            ? t.capacity === "2P" || t.capacity === "2P+"
                            : c === "4P-6P"
                            ? t.capacity === "4P" || t.capacity === "6P"
                            : t.capacity === c
                        );
                        if (match) setSelectedTentId(match.id);
                      }}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                        capFilter === c
                          ? "bg-emerald-500/25 text-emerald-200 ring-1 ring-emerald-400"
                          : "bg-white/5 text-white/70 hover:bg-white/10"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                <select
                  id="tent-select"
                  value={selectedTentId}
                  onChange={(e) => setSelectedTentId(e.target.value)}
                  className="mt-3 w-full rounded-xl border border-white/20 bg-[#112820] px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-emerald-400"
                >
                  {filteredTents.map((t) => (
                    <option key={t.id} value={t.id}>
                      [{t.capacity}] {t.name} ({t.headWidthIn}&quot;/{t.footWidthIn}&quot; × {t.lengthIn}&quot;)
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs leading-relaxed text-emerald-100/75">
                  <strong className="text-emerald-300">{activeTent.shapeLabel}:</strong> {activeTent.notes}
                </p>
              </>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
                <label className="block">
                  <span className="text-emerald-200">Head Width (in): {customHeadIn}&quot;</span>
                  <input
                    type="range"
                    min={28}
                    max={124}
                    value={customHeadIn}
                    onChange={(e) => setCustomHeadIn(Number(e.target.value))}
                    className="mt-1 w-full accent-emerald-400"
                  />
                </label>
                <label className="block">
                  <span className="text-amber-200">Foot Width (in): {customFootIn}&quot;</span>
                  <input
                    type="range"
                    min={24}
                    max={124}
                    value={customFootIn}
                    onChange={(e) => setCustomFootIn(Number(e.target.value))}
                    className="mt-1 w-full accent-amber-400"
                  />
                </label>
                <label className="block">
                  <span className="text-emerald-200">Floor Length (in): {customLenIn}&quot;</span>
                  <input
                    type="range"
                    min={78}
                    max={120}
                    value={customLenIn}
                    onChange={(e) => setCustomLenIn(Number(e.target.value))}
                    className="mt-1 w-full accent-emerald-400"
                  />
                </label>
                <label className="block">
                  <span className="text-emerald-200">Wall Slope Factor: {customSlopeLoss}</span>
                  <input
                    type="range"
                    min={0.2}
                    max={1.3}
                    step={0.1}
                    value={customSlopeLoss}
                    onChange={(e) => setCustomSlopeLoss(Number(e.target.value))}
                    className="mt-1 w-full accent-emerald-400"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Step 2: Pad Layout Selector */}
          <div className="rounded-2xl border border-white/10 bg-[#0a1813]/85 p-4">
            <p className="font-display text-xs font-bold uppercase tracking-wider text-emerald-300">
              2. Test Sleeping Pad Combination
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {PAD_COMBO_PRESETS.map((combo) => (
                <button
                  key={combo.id}
                  type="button"
                  onClick={() => setSelectedComboId(combo.id)}
                  className={`rounded-xl border px-2.5 py-2 text-left text-xs font-bold transition ${
                    selectedComboId === combo.id
                      ? "border-amber-400 bg-amber-400/15 text-amber-200 shadow-inner"
                      : "border-white/10 bg-white/5 text-emerald-50/80 hover:border-emerald-400/40 hover:bg-white/10"
                  }`}
                >
                  {combo.shortLabel}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-xs text-emerald-100/75">{activeCombo.description}</p>
          </div>

          {/* Step 3: Live Verdict & Remaining Backpack Space */}
          <div
            className={`rounded-2xl border p-4 ${
              calc.status === "confirmed"
                ? "border-emerald-400/50 bg-emerald-500/10"
                : calc.status === "snug"
                ? "border-amber-400/50 bg-amber-500/10"
                : "border-rose-400/60 bg-rose-500/15"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-display text-sm font-extrabold text-white">{calc.verdictTitle}</p>
              <span className="rounded-full bg-black/30 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-200">
                Free Floor: {calc.freeAreaSqFt} sq ft
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85">{calc.verdictExplain}</p>

            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px]">
              <div className="rounded-xl bg-black/30 p-2">
                <span className="block text-white/60">Head Margin</span>
                <strong className={calc.headClearanceIn < 0 ? "text-amber-300" : "text-emerald-300"}>
                  {calc.headClearanceIn >= 0 ? "+" : ""}
                  {fmt(calc.headClearanceIn, unit)}
                </strong>
              </div>
              <div className="rounded-xl bg-black/30 p-2">
                <span className="block text-white/60">Foot Taper</span>
                <strong className={calc.footClearanceIn < 0 ? "text-rose-300" : "text-emerald-300"}>
                  {calc.footClearanceIn >= 0 ? "+" : ""}
                  {fmt(calc.footClearanceIn, unit)}
                </strong>
              </div>
              <div className="rounded-xl bg-black/30 p-2">
                <span className="block text-white/60">Foot Length</span>
                <strong className={calc.lenClearanceIn < 4 ? "text-amber-300" : "text-emerald-300"}>
                  +{fmt(calc.lenClearanceIn, unit)}
                </strong>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-xs text-emerald-100">
              <strong className="text-amber-300">Backpack &amp; Gear Room:</strong> {calc.backpackVerdict}
              {activeTent.vestibuleSqFt > 0 && (
                <span className="text-emerald-200/75"> (+ {activeTent.vestibuleSqFt} sq ft exterior vestibule)</span>
              )}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <AmazonButton
                queryUS={recommendedProduct.queryUS}
                queryES={recommendedProduct.queryES}
                label={`Shop ${activeCombo.shortLabel} on Amazon`}
                className="btn btn-amber shine !px-4 !py-2.5 text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  openChat(
                    `Will ${activeCombo.name} fit inside my ${activeTent.name} (${activeTent.headWidthIn}" head / ${activeTent.footWidthIn}" foot × ${activeTent.lengthIn}" length)?`
                  )
                }
                className="btn btn-glass !px-4 !py-2.5 text-xs"
              >
                Ask AI About This Layout
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT: Live Top-Down To-Scale SVG Blueprint */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#08130f] p-4">
          <div className="mb-2 flex items-center justify-between text-[11px] font-mono text-emerald-300/80">
            <span>TOP-DOWN SCALE VIEW (HEAD ↑ · FOOT ↓)</span>
            <span>Wall Slope Loss: -{fmt(calc.slopeDeductionIn, unit)}</span>
          </div>

          <svg
            viewBox={`0 0 ${svgGeom.vbW} ${svgGeom.vbH}`}
            className="mx-auto h-auto w-full max-w-[430px] rounded-xl bg-[#0c1d17]"
            role="img"
            aria-label={`Interactive top-down diagram showing ${activeCombo.name} inside ${activeTent.name}`}
          >
            <defs>
              <pattern id="sim-grid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect x="0" y="0" width={svgGeom.vbW} height={svgGeom.vbH} fill="url(#sim-grid)" />

            {/* Outer Tent Floor Spec Polygon */}
            <polygon
              points={`${(svgGeom.cx - svgGeom.headHalfPx).toFixed(1)},${svgGeom.tentTopY.toFixed(1)} ${(svgGeom.cx + svgGeom.headHalfPx).toFixed(1)},${svgGeom.tentTopY.toFixed(1)} ${(svgGeom.cx + svgGeom.footHalfPx).toFixed(1)},${svgGeom.tentBotY.toFixed(1)} ${(svgGeom.cx - svgGeom.footHalfPx).toFixed(1)},${svgGeom.tentBotY.toFixed(1)}`}
              fill="#133025"
              stroke="#34d399"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Effective Usable Width at Pad-Top Height (Dashed Bathtub Slope Boundary) */}
            <polygon
              points={`${(svgGeom.cx - svgGeom.effHeadHalfPx).toFixed(1)},${svgGeom.tentTopY.toFixed(1)} ${(svgGeom.cx + svgGeom.effHeadHalfPx).toFixed(1)},${svgGeom.tentTopY.toFixed(1)} ${(svgGeom.cx + svgGeom.effFootHalfPx).toFixed(1)},${svgGeom.tentBotY.toFixed(1)} ${(svgGeom.cx - svgGeom.effFootHalfPx).toFixed(1)},${svgGeom.tentBotY.toFixed(1)}`}
              fill="none"
              stroke="rgba(167,243,208,0.42)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Remaining Foot Backpack Zone */}
            {svgGeom.freeFootH >= 16 && (
              <g>
                <rect
                  x={svgGeom.cx - svgGeom.footHalfPx + 8}
                  y={svgGeom.freeFootY}
                  width={Math.max(24, svgGeom.footHalfPx * 2 - 16)}
                  height={svgGeom.freeFootH}
                  rx="6"
                  fill="rgba(245,158,11,0.12)"
                  stroke="#fbbf24"
                  strokeWidth="1.3"
                  strokeDasharray="5 3"
                />
                <text
                  x={svgGeom.cx}
                  y={svgGeom.freeFootY + svgGeom.freeFootH / 2 + 3}
                  textAnchor="middle"
                  fill="#fde68a"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  Gear / Pack Zone ({fmt(calc.lenClearanceIn, unit)})
                </text>
              </g>
            )}

            {/* Sleeping Pads Drawn To Scale */}
            {svgGeom.padShapes.map((p, idx) => (
              <g key={idx}>
                <polygon
                  points={p.points}
                  fill={p.clashesWall ? "#ef4444" : p.color}
                  fillOpacity={p.clashesWall ? "0.72" : "0.82"}
                  stroke={p.clashesWall ? "#fecaca" : "#ecfdf5"}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Pillow indicator at head */}
                <rect
                  x={p.cx - Math.min(18, (p.headWidthIn * svgGeom.scale) / 3.2)}
                  y={svgGeom.tentTopY + 11}
                  width={Math.min(36, (p.headWidthIn * svgGeom.scale) / 1.6)}
                  height="11"
                  rx="4"
                  fill="rgba(255,255,255,0.28)"
                />
                <text
                  x={p.cx}
                  y={p.cy + 4}
                  textAnchor="middle"
                  fill="#051b13"
                  fontSize="10"
                  fontWeight="800"
                  fontFamily="sans-serif"
                >
                  {p.headWidthIn === p.footWidthIn
                    ? `${p.headWidthIn}"×${p.lengthIn}"`
                    : `${p.headWidthIn}"→${p.footWidthIn}"`}
                </text>
              </g>
            ))}

            {/* Head Dimension Label */}
            <line
              x1={svgGeom.cx - svgGeom.headHalfPx}
              y1={svgGeom.tentTopY - 14}
              x2={svgGeom.cx + svgGeom.headHalfPx}
              y2={svgGeom.tentTopY - 14}
              stroke="#6ee7b7"
              strokeWidth="1.2"
            />
            <text
              x={svgGeom.cx}
              y={svgGeom.tentTopY - 21}
              textAnchor="middle"
              fill="#a7f3d0"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
            >
              HEAD WIDTH: {fmt(activeTent.headWidthIn, unit)}
            </text>

            {/* Foot Dimension Label */}
            <line
              x1={svgGeom.cx - svgGeom.footHalfPx}
              y1={svgGeom.tentBotY + 14}
              x2={svgGeom.cx + svgGeom.footHalfPx}
              y2={svgGeom.tentBotY + 14}
              stroke={activeTent.footWidthIn < activeTent.headWidthIn ? "#fbbf24" : "#6ee7b7"}
              strokeWidth="1.2"
            />
            <text
              x={svgGeom.cx}
              y={svgGeom.tentBotY + 30}
              textAnchor="middle"
              fill={activeTent.footWidthIn < activeTent.headWidthIn ? "#fde68a" : "#a7f3d0"}
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
            >
              {activeTent.footWidthIn < activeTent.headWidthIn ? "TAPERED FOOT: " : "FOOT WIDTH: "}
              {fmt(activeTent.footWidthIn, unit)}
            </text>

            {/* Floor Length Side Annotation */}
            <text
              x={22}
              y={(svgGeom.tentTopY + svgGeom.tentBotY) / 2}
              textAnchor="middle"
              fill="#a7f3d0"
              fontSize="11"
              fontFamily="monospace"
              transform={`rotate(-90 22 ${(svgGeom.tentTopY + svgGeom.tentBotY) / 2})`}
            >
              FLOOR LENGTH: {fmt(activeTent.lengthIn, unit)}
            </text>
          </svg>

          {/* Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-[11px] text-emerald-100/75">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-emerald-400" /> Fits Inside Floor
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-rose-500" /> Taper / Wall Clash
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs border border-dashed border-amber-300" /> Backpack Zone
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
