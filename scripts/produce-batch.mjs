#!/usr/bin/env node
/**
 * Persistent Stage 1 Pilot & Stage 2 Batch Producer for TentPadFit.com
 * - Reads pending items from data/seo-plan.json
 * - Writes natural, zero-cliché US English tent-floor & sleeping-pad articles
 *   to src/content/articles/<slug>.json AND keeps src/content/articles-index.json synced
 * - Enforces strict word count gates:
 *     informational: 900-1,300 words (strict floor >= 850), ZERO images
 *     transactional: 1,200-1,800 words (strict floor >= 1,100)
 *       - ONLY the 20 items with requiresImage === true call generateImageForItem (< 100 KB .webp)
 *       - Remaining 980 transactional items have image: null & requiresImage: false
 * - Automatically prioritizes all pending requiresImage === true items first so Home photo gallery is 20/20 in Batch 1
 *
 * Usage:
 *   node scripts/produce-batch.mjs --pilot
 *   node scripts/produce-batch.mjs --limit 25
 *   node scripts/produce-batch.mjs --all --batch-size 25
 */
import fs from "node:fs";
import path from "node:path";
import {
  generateImageForItem,
  loadUsedPrompts,
  saveUsedPrompts,
} from "./generate-image.mjs";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "src", "content", "articles-index.json");
fs.mkdirSync(ARTICLES_DIR, { recursive: true });

const PUBLISHED_DATE = "2026-12-10";

function loadPlan() {
  return JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
}

function savePlan(items) {
  const lines = [
    "[",
    ...items.map((it, i) => `  ${JSON.stringify(it)}${i < items.length - 1 ? "," : ""}`),
    "]",
  ];
  fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pick(arr, seed, offset = 0) {
  return arr[(seed + offset) % arr.length];
}

function countWords(str) {
  if (!str) return 0;
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}

function countArticleWords(article) {
  let total = 0;
  total += countWords(article.title);
  total += countWords(article.directAnswer);
  if (article.comparisonTable) {
    for (const h of article.comparisonTable.headers || []) total += countWords(h);
    for (const r of article.comparisonTable.rows || []) {
      for (const c of r) total += countWords(c);
    }
  }
  for (const p of article.products || []) {
    total += countWords(p.name) + countWords(p.bestFor) + countWords(p.analysis);
    for (const s of p.keySpecs || []) total += countWords(s);
    for (const pr of p.pros || []) total += countWords(pr);
    for (const co of p.cons || []) total += countWords(co);
  }
  for (const sec of article.sections || []) {
    total += countWords(sec.heading);
    for (const p of sec.paragraphs || []) total += countWords(p);
    for (const b of sec.bullets || []) total += countWords(b);
    if (sec.callout) total += countWords(sec.callout.label) + countWords(sec.callout.text);
    if (sec.table) {
      for (const h of sec.table.headers || []) total += countWords(h);
      for (const r of sec.table.rows || []) {
        for (const c of r) total += countWords(c);
      }
    }
  }
  if (article.buyersGuide) {
    total += countWords(article.buyersGuide.heading);
    for (const p of article.buyersGuide.paragraphs || []) total += countWords(p);
  }
  for (const f of article.faqs || []) {
    total += countWords(f.question) + countWords(f.answer);
  }
  return total;
}

function cm(inches) {
  return Math.round(inches * 2.54);
}

// =========================================================================
// CLUSTER TECHNICAL & PRODUCT PROFILES (Real Dimensions, R-Values, Taper Math)
// =========================================================================
const CLUSTER_PROFILES = {
  "two-person-backpacking-tent-pad-fit": {
    family: "2-Person Backpacking Dome & Cross-Pole Tents",
    slopeFactor: 0.55,
    typicalVestibule: "16–22 sq ft split across two side doors",
    trapNote:
      "Symmetric 50\" floors fit two 25\" wide pads flush at ground level, but 3.5\"–4.0\" pads press lightly against angled sidewalls unless you trim inflation by 5%.",
    pads: [
      {
        name: "NEMO Tensor All-Season Ultralight Insulated (Regular Wide 25\"×72\")",
        badge: "Best Rectangular Dual-Wide Fit",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Two backcountry campers wanting edge-to-edge 25\" shoulder support in 50\"–56\" tents",
        padDims: "25\" × 72\" × 3.5\" · 18.7 oz · R-5.4 · Rectangular",
        keySpecs: ["25\" full head-to-foot width", "3.5\" Spaceframe baffle height", "R-5.4 thermal mirror", "40D bottom nylon"],
        pros: ["Zero tapered knee drop-off for active side sleepers", "Quiet non-crinkle baffles when sharing a 2P tent", "Pairs flush side-by-side with zero wedge gap"],
        cons: ["Requires at least 50\" foot width—overlaps in 42\" tapered tents", "Slightly heavier than mummy-cut ultralight pads"],
        queryUS: "NEMO Tensor All-Season Regular Wide sleeping pad",
        queryES: "NEMO Tensor All-Season colchoneta ancha",
        priceRange: "$199 – $229",
      },
      {
        name: "Therm-a-Rest NeoAir XLite NXT (Regular 20\"×72\" & Regular Wide 25\"×72\")",
        badge: "Lightest 3-Season Taper-Safe Pick",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Weight-conscious pairs mixing 20\" regular or 25\" tapered mummy footprints",
        padDims: "20\"×72\" (13 oz) or 25\"→19\"×72\" (15.5 oz) · 3.0\" Thick · R-4.5",
        keySpecs: ["3.0\" low-squeeze thickness", "Tapered mummy foot cut", "R-4.5 Triangular Core Matrix", "WingLock fast-deflate valve"],
        pros: ["Lower 3.0\" height minimizes sloped bathtub sidewall pinch", "Mummy taper leaves extra foot-corner space for dry bags and boots", "83% quieter than previous-generation NeoAir models"],
        cons: ["20\" regular width lets elbows hang off for broad-shouldered back sleepers", "30D shell needs a clear tent floor free of sharp twigs"],
        queryUS: "Therm-a-Rest NeoAir XLite NXT sleeping pad",
        queryES: "Therm-a-Rest NeoAir XLite NXT esterilla",
        priceRange: "$199 – $239",
      },
      {
        name: "Big Agnes Rapide SL Insulated (25\"×72\" Wide)",
        badge: "Best Raised-Edge Cradle Stability",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Side sleepers who roll off flat pads into cold tent walls overnight",
        padDims: "25\" × 72\" × 3.5\" (4.25\" outer rails) · 23 oz · R-4.8",
        keySpecs: ["4.25\" raised perimeter rails", "R-4.8 dual reflective film", "Quilted I-beam top surface", "Included Pumphouse inflation sack"],
        pros: ["Outer 4.25\" rails naturally center both sleepers away from wet mesh walls", "Plush quilted surface feels closer to a camp mattress than horizontal tubes", "Durable ripstop fabric handles high-mileage multi-day trips"],
        cons: ["4.25\" edge rails deduct ~1.5\"–2.0\" more usable width against angled walls", "Packed cylinder is bulkier than a NeoAir XLite NXT"],
        queryUS: "Big Agnes Rapide SL Insulated Wide sleeping pad",
        queryES: "Big Agnes Rapide SL Insulated colchoneta",
        priceRange: "$169 – $199",
      },
      {
        name: "Sea to Summit Ether Light XT Insulated (Regular Wide 25\"×72\")",
        badge: "Best 4-Inch Plush Side-Sleeper",
        fitStatus: "Wall-to-Wall Snug Fit",
        bestFor: "Broad side sleepers in steep-walled 52\"–56\" 2P+ tents who want maximum hip cushion",
        padDims: "25\" × 72\" × 4.0\" · 22.2 oz · R-3.2 · Rectangular or Mummy",
        keySpecs: ["4.0\" Air Sprung Cell depth", "PillowLock patch compatibility", "Available in rectangular & mummy cuts", "Antimicrobial TPU lamination"],
        pros: ["4-inch dot-weld cells prevent hips and shoulders from touching hard ground", "Offered in both rectangular and tapered mummy shapes to match your floor", "Fast multi-function valve dials exact softness in seconds"],
        cons: ["4.0\" profile eats more sloped wall margin than 3.0\" pads", "R-3.2 insulation is strictly 3-season without a foam booster"],
        queryUS: "Sea to Summit Ether Light XT Insulated Wide sleeping pad",
        queryES: "Sea to Summit Ether Light XT Insulated colchoneta",
        priceRange: "$189 – $229",
      },
      {
        name: "Klymit Insulated Static V Lite (23\"×72\" Mid-Width Value)",
        badge: "Best Mid-Width Value Pick",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Pairs whose 48\"–50\" tent is too narrow for two 25\" pads but wider than 40\"",
        padDims: "23\" × 72\" × 2.5\" · 19.6 oz · R-4.4 (Klymit) · Rectangular",
        keySpecs: ["23\" clever mid-width (46\" pair)", "Low 2.5\" profile", "V-chamber body mapping", "Sub-$110 street price"],
        pros: ["Two 23\" pads equal 46\" total—clearing 48\"–50\" tents with 2\"–4\" of breathing room", "Low 2.5\" height preserves nearly 100% of floor spec width", "Budget-friendly entry point for weekend 2P backpacking"],
        cons: ["2.5\" thickness can let heavier side sleepers feel roots beneath hips", "ASTM R-value tests lower than legacy brand ratings in freezing temps"],
        queryUS: "Klymit Insulated Static V Lite 23 inch sleeping pad",
        queryES: "Klymit Insulated Static V Lite colchoneta",
        priceRange: "$89 – $115",
      },
    ],
  },
  "ultralight-tapered-trekking-pole-tent-pads": {
    family: "Ultralight Tapered & Trekking-Pole Shelters",
    slopeFactor: 0.9,
    typicalVestibule: "14–23 sq ft triangular side vestibules",
    trapNote:
      "Tapered 52\"→42\" ultralight floors cause two 25\" rectangular pads (50\" wide) to climb 4\" up each foot wall unless you choose tapered mummy pads or stagger head-to-toe.",
    pads: [
      {
        name: "Therm-a-Rest NeoAir XLite NXT (Regular Wide 25\"→19\" Mummy)",
        badge: "Best Tapered 52\"/42\" Fit",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Big Agnes Copper Spur UL2, Tiger Wall UL2, and NEMO Hornet OSMO 2P",
        padDims: "25\" Head → 19\" Foot × 72\" × 3.0\" · 15.5 oz · R-4.5",
        keySpecs: ["Pair measures 50\" head / 38\" foot", "Clears 42\" tapered foot by 4\"", "15.5 oz ultralight weight", "R-4.5 insulation"],
        pros: ["Solves the #1 UL tent headache: full 25\" shoulder width with zero foot-end overlap", "3.0\" thickness avoids pushing sleeping bags into single-wall condensation", "Packs to the size of a 1-liter Nalgene bottle"],
        cons: ["Tapered foot narrows to 19\", which feels snug for stomach sleepers who splay knees", "Premium price per ounce"],
        queryUS: "Therm-a-Rest NeoAir XLite NXT Regular Wide mummy sleeping pad",
        queryES: "Therm-a-Rest NeoAir XLite NXT Regular Wide",
        priceRange: "$219 – $239",
      },
      {
        name: "Exped Ultra 3R Mummy (Medium Wide 25.6\"→16.5\"×72\")",
        badge: "Best Aggressive Foot Taper",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Steeply tapered ultralight tents (42\" foot) and narrow 45\" trekking-pole bathtubs",
        padDims: "25.6\" Head → 16.5\" Foot × 72\" × 3.0\" · 15.7 oz · R-2.9",
        keySpecs: ["Pair measures 33\" combined foot width", "Vertical lengthwise baffles", "Schnozzel pumpbag doubles as dry bag", "20D recycled ripstop"],
        pros: ["Aggressive 16.5\" foot taper opens generous corner pockets for 40L packs inside tapered tents", "Lengthwise baffles cradle arms without sagging at pad edges", "Includes Exped's fast Schnozzel waterproof pumpbag"],
        cons: ["R-2.9 is tuned for summer and mild 3-season trips above 35°F", "16.5\" foot requires keeping ankles centered"],
        queryUS: "Exped Ultra 3R Mummy Medium Wide sleeping mat",
        queryES: "Exped Ultra 3R Mummy esterilla ultraligera",
        priceRange: "$159 – $179",
      },
      {
        name: "NEMO Tensor Trail Ultralight Insulated (Regular Mummy 20\"×72\")",
        badge: "Best Sub-14 oz Narrow Floor Fit",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Zpacks Duplex (45\"), Gossamer Gear The Two (48\"→42\"), and Lanshan 2 Pro",
        padDims: "20\" Head → 15\" Foot × 72\" × 3.5\" · 13.0 oz · R-2.8",
        keySpecs: ["Pair measures 40\" head / 30\" foot", "13.0 oz trail weight", "40D tougher bottom fabric", "Quiet floating thermal film"],
        pros: ["Leaves 5\"–12\" of side clearance inside narrow 45\"–48\" DCF trekking-pole floors", "40D bottom resists punctures on granite and pine-cone stealth sites", "Almost silent compared to crinkly Mylar-lined UL pads"],
        cons: ["20\" torso width feels tight if you toss and turn without a quilt strap", "R-2.8 requires pairing with a 1/8\" EVA pad below freezing"],
        queryUS: "NEMO Tensor Trail Ultralight Insulated Regular Mummy sleeping pad",
        queryES: "NEMO Tensor Trail Ultralight colchoneta",
        priceRange: "$169 – $189",
      },
      {
        name: "Therm-a-Rest Z Lite Sol Closed-Cell Foam (20\"×72\"×0.75\")",
        badge: "Zero-Wall-Loss Ultralight Foam",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Thru-hikers in steep single-wall shelters wanting maximum headroom and zero puncture risk",
        padDims: "20\" × 72\" × 0.75\" · 14 oz · R-2.0 · Accordion Foam",
        keySpecs: ["0.75\" thickness = zero slope loss", "Can be trimmed to exact tent taper", "Doubles as camp sit pad", "Zero inflation time"],
        pros: ["Eliminates 100% of vertical sidewall pinch in low-slung trekking-pole tents", "Trimming two lower segments custom-fits 42\" foot tapers or saves 4 oz", "Never deflates mid-night on sharp backcountry terrain"],
        cons: ["Firm 0.75\" cushion is unforgiving for dedicated side sleepers", "Bulky exterior pack attachment"],
        queryUS: "Therm-a-Rest Z Lite Sol closed cell foam sleeping pad",
        queryES: "Therm-a-Rest Z Lite Sol esterilla espuma",
        priceRange: "$54 – $59",
      },
    ],
  },
  "double-sleeping-pads-for-couples-tents": {
    family: "Double & 2-Person Couples Sleeping Pads",
    slopeFactor: 0.6,
    typicalVestibule: "18–26 sq ft dual doors for two backpacks",
    trapNote:
      "Measure your tent's narrower foot width before ordering a 50\"–52\" double mattress—most tapered 2P backpacking tents max out at a 40\" double pad unless the pad itself tapers.",
    pads: [
      {
        name: "Big Agnes Rapide SL Insulated Double (40\"×72\" or 50\"→40\" Tent Floor)",
        badge: "Best Couples Backpacking Double",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Couples backpacking in 2P tapered (40\" model) or 2P+ rectangular tents",
        padDims: "40\"×72\" (38 oz) or 50\"→40\"×78\" (49 oz) · 3.5\" Thick · R-4.8",
        keySpecs: ["True 40\" width clears 42\" tapered floors", "R-4.8 3-season warmth", "4.25\" outer cradling rails", "Zero center cold gap"],
        pros: ["40\" version slides cleanly into Copper Spur UL2 and Tiger Wall UL2 without buckling walls", "50\"→40\" tapered tent-floor version mirrors ultralight 2P trapezoid geometry", "Eliminates pad separation completely with a shared double quilt"],
        cons: ["Single air chamber transmits some partner bounce if inflated rock-hard", "One hiker carries the entire 2.4–3.1 lb pad bundle"],
        queryUS: "Big Agnes Rapide SL Insulated Double sleeping pad",
        queryES: "Big Agnes Rapide SL Double colchoneta doble",
        priceRange: "$269 – $329",
      },
      {
        name: "Exped MegaMat Duo 10 (Medium 40.9\"×72\" & LW+ 52\"×77.6\")",
        badge: "Best Luxury Foam-Air Double",
        fitStatus: "Wall-to-Wall Snug Fit",
        bestFor: "Car campers, 3P/4P tents, rooftop tents, and SUVs wanting home-mattress comfort",
        padDims: "40.9\"×72\" (M) or 52\"×77.6\" (LW+) · 3.9\" Thick · R-8.1",
        keySpecs: ["Vertical 3D foam sidewalls", "R-8.1 all-season warmth", "50D stretch tricot top", "Includes Mini Pump & Sidewinder bag"],
        pros: ["Vertical 3D sides give true edge-to-edge support right up to the tent wall", "Open-cell foam damps almost all partner movement overnight", "Medium 40.9\" model fits spacious 2P+ tents; LW+ 52\" anchors 3P–6P tents"],
        cons: ["Too heavy (7.5–9.9 lbs) and bulky for backpacking", "52\" LW+ requires at least a 56\"+ flat floor width to avoid wall squeeze"],
        queryUS: "Exped MegaMat Duo 10 sleeping mat",
        queryES: "Exped MegaMat Duo 10 colchoneta doble",
        priceRange: "$349 – $419",
      },
      {
        name: "Exped Ultra 3R Duo (Medium 41.3\"→32.3\" & LW 51.2\"→40.5\")",
        badge: "Best Dual-Chamber Ultralight Duo",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Ultralight couples wanting independent firmness per side inside tapered 2P tents",
        padDims: "41.3\"→32.3\"×72\" (30.5 oz) or 51.2\"→40.5\"×77.6\" (41 oz) · 3.0\" · R-2.9",
        keySpecs: ["Two completely separate air chambers", "Built-in foot taper matches UL tents", "Under 2 lbs for Medium Duo", "Schnozzel pumpbag included"],
        pros: ["Independent left/right air chambers stop partner bounce and allow custom firmness", "Tapered foot (32.3\" on M, 40.5\" on LW) fits narrow tapered 2P tents effortlessly", "Lightest true double-chamber air pad for multi-day backpacking"],
        cons: ["32.3\" foot width on Medium feels tight if both campers have large feet", "R-2.9 suits summer to crisp fall nights above freezing"],
        queryUS: "Exped Ultra 3R Duo sleeping mat",
        queryES: "Exped Ultra 3R Duo colchoneta doble ultraligera",
        priceRange: "$249 – $289",
      },
      {
        name: "Klymit Double V / Insulated Double V (47\"×74\")",
        badge: "Best Budget 75D Double Pad",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Weekend couples, families, and dog owners in 50\"–56\" rectangular 2P & 3P tents",
        padDims: "47\" × 74\" × 3.0\" · 40–53 oz · 75D Tough Polyester",
        keySpecs: ["47\" width clears 50\"–56\" floors", "Heavy-duty 75D shell resists dog claws", "V-chamber motion damping", "Half the cost of premium doubles"],
        pros: ["47\" footprint drops neatly into MSR Hubba Hubba, Half Dome 2+, and 3P tents", "75D polyester survives kids, camp dogs, and rough campground pads", "Stuff sack doubles as a large-volume inflation pump"],
        cons: ["47\" width will crush the 42\" tapered foot of a Copper Spur UL2", "Single air chamber means both sleepers share one firmness setting"],
        queryUS: "Klymit Double V sleeping pad",
        queryES: "Klymit Double V colchoneta doble",
        priceRange: "$119 – $169",
      },
    ],
  },
  "three-person-tents-two-wide-or-trio-pads": {
    family: "3-Person Backpacking & Luxury 2-Camper Tents",
    slopeFactor: 0.55,
    typicalVestibule: "18–23 sq ft across dual side doors",
    trapNote:
      "Most 3P tents measure 62\"–70\" wide: roomy enough for two 25\" wide pads plus a 12\"–20\" interior gear lane, or three 20\" regular pads, but too narrow for three 25\" wide pads (75\") except in 78\" 3P+ floors.",
    pads: [
      {
        name: "NEMO Tensor All-Season Regular Wide (25\"×72\")",
        badge: "Best 2P-in-a-3P Luxury Pair",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Two campers using a 3P tent to bring both 55L backpacks inside alongside 25\" wide pads",
        padDims: "25\" × 72\" × 3.5\" · 18.7 oz · R-5.4 · Rectangular",
        keySpecs: ["Pair uses 50\" of 66\"–70\" 3P floor", "Leaves 16\"–20\" interior pack corridor", "R-5.4 shoulder-season warmth", "40D bottom durability"],
        pros: ["Leaves a full 16\"–20\" dry side aisle inside 3P tents for two backpacks or a dog", "Silent baffle construction makes 3P basecamp nights restful", "Zero edge droop when coupled with webbing straps"],
        cons: ["Three 25\" pads total 75\"—only fits REI Half Dome SL 3+ (78\")", "Requires pump sack inflation"],
        queryUS: "NEMO Tensor All-Season Regular Wide sleeping pad",
        queryES: "NEMO Tensor All-Season colchoneta ancha",
        priceRange: "$199 – $229",
      },
      {
        name: "Therm-a-Rest NeoAir XLite NXT Regular (20\"×72\") — 3-Pad Trio",
        badge: "Best 3-Camper Trio Fit",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Fitting three adult sleepers side-by-side inside 62\"–70\" 3P floors",
        padDims: "3 × 20\" = 60\" Head (48\"–54\" Tapered Foot) × 72\" × 3.0\" · 13 oz each",
        keySpecs: ["3 pads total 60\" wide at shoulders", "Clears 62\"–68\" 3P floors cleanly", "Low 3.0\" profile minimizes wall press", "R-4.5 warmth across all three sleepers"],
        pros: ["Three 20\" pads leave 6\"–10\" of breathing room in 66\"–70\" 3P tents", "Mummy taper guarantees zero foot-end bunching even in 60\"–62\" tapered 3P floors", "Keeps total 3-person group pad weight under 2.5 lbs combined"],
        cons: ["20\" shoulder width means middle sleeper sits tightly between two neighbors", "Couple pads together to stop the center sleeper from falling into a gap"],
        queryUS: "Therm-a-Rest NeoAir XLite NXT Regular sleeping pad",
        queryES: "Therm-a-Rest NeoAir XLite NXT Regular",
        priceRange: "$199 – $219",
      },
      {
        name: "Sea to Summit Ether Light XT Insulated Rectangular Wide (25\"×72\" or 78\")",
        badge: "Best 4-Inch Plush Pair in 3P",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Tall or broad side sleepers upgrading to a 3P tent for wall-free 4\" cushion",
        padDims: "25\" × 72\" (RW) or 25\" × 78\" (LW) × 4.0\" · 22–25 oz · R-3.2",
        keySpecs: ["4.0\" Air Sprung Cell comfort", "78\" Long-Wide clears 90\" 3P floors", "PillowLock system", "Quiet fabric face"],
        pros: ["Extra 3P width absorbs the 2\" sidewall slope deduction of a 4\" pad effortlessly", "90\" long 3P floors keep 78\" Long-Wide pads 12\" clear of wet foot walls", "Plush dot-weld stability feels like a real camp bed"],
        cons: ["Heavier than 3.0\" ultralight alternatives", "R-3.2 needs a thin foam pad below 35°F"],
        queryUS: "Sea to Summit Ether Light XT Insulated Rectangular Wide",
        queryES: "Sea to Summit Ether Light XT Rectangular Wide",
        priceRange: "$199 – $229",
      },
      {
        name: "Exped MegaMat Duo 10 LW+ (52\"×77.6\")",
        badge: "Best Frontcountry 3P Wall-to-Wall Mat",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Car campers placing one 52\" luxury foam double inside a 68\"–70\" 3P dome tent",
        padDims: "52\" × 77.6\" × 3.9\" · 9.9 lbs · R-8.1",
        keySpecs: ["Uses 52\" of 68\"–70\" 3P width", "Leaves 16\"–18\" duffel corridor", "12\" foot length clear in 90\" 3P tents", "R-8.1 four-season insulation"],
        pros: ["Transforms any 3P backpacking tent into a hotel-grade car-camping suite", "Leaves a clean 16\"–18\" side corridor for duffels, shoes, or a child's small pad", "Vertical sidewalls resist rolling off the edge"],
        cons: ["Car-camping only due to 9.9 lb packed weight", "Needs at least an 86\"–90\" tent floor length to avoid pressing end zippers"],
        queryUS: "Exped MegaMat Duo 10 LW Plus sleeping mat",
        queryES: "Exped MegaMat Duo 10 LW Plus colchoneta",
        priceRange: "$379 – $419",
      },
    ],
  },
  "family-4p-6p-cabin-tents-cots-airbeds": {
    family: "4-Person, 6-Person & Cabin Family Tents",
    slopeFactor: 0.35,
    typicalVestibule: "8–44 sq ft front porches & mudrooms",
    trapNote:
      "Vertical-wall cabin and hub tents (Gazelle T4, REI Wonderland, Coleman Skydome) preserve nearly 100% of floor width for 4\" MegaMats and 16\" high cots, whereas domed 4P tents lose 6\"–10\" along curved corners.",
    pads: [
      {
        name: "Exped MegaMat Duo 10 LW+ (52\"×77.6\")",
        badge: "Best 4P–6P Family Anchor Mattress",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Parents sharing a 4P or 6P tent with room left for kids' pads and a center duffel aisle",
        padDims: "52\" × 77.6\" × 3.9\" · R-8.1 · Open-Cell Foam + Air",
        keySpecs: ["Two fit side-by-side in 120\" 6P tents", "3.9\" height avoids tall airbed wall squeeze", "R-8.1 blocks cold campground pads", "Quiet stretch-knit top"],
        pros: ["52\" width beats a bulky 60\" Queen airbed by opening 8\" more aisle space in 4P tents", "Never loses air pressure or turns frigid overnight like uninsulated PVC airbeds", "Two LW+ mats (104\") fit cleanly inside 112\"–120\" 6P tents with a center walkway"],
        cons: ["Higher upfront cost than standard vinyl airbeds", "Bulky trunk footprint when rolled"],
        queryUS: "Exped MegaMat Duo 10 LW Plus camping mattress",
        queryES: "Exped MegaMat Duo 10 LW Plus colchon",
        priceRange: "$379 – $419",
      },
      {
        name: "NEMO Roamer Self-Inflating Double / XL Wide (30\" or 52\"×78\")",
        badge: "Best Packable Family Self-Inflating Pad",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Families with tight SUV trunk space wanting 4-inch foam comfort that packs half the size",
        padDims: "30\"×78\" XL Wide or 52\"×78\" Double × 4.0\" · R-6.0",
        keySpecs: ["Flow Core air channels pack 50% smaller", "4.0\" plush foam-air height", "Toggle-connects two singles seamlessly", "R-6.0 4-season warmth"],
        pros: ["Packs noticeably smaller than solid-slab foam mats for crowded family road trips", "Integrated side toggles lock two 30\" pads into a seamless 60\" Queen footprint", "Micro-adjust Laylow valve fine-tunes plushness with one finger"],
        cons: ["Takes slightly longer to self-inflate on first use than open-cell slabs", "30\" single width fits 3 across a 96\" 4P tent with 6\" to spare"],
        queryUS: "NEMO Roamer Self-Inflating camping pad XL Wide Double",
        queryES: "NEMO Roamer colchoneta autoinflable camping",
        priceRange: "$249 – $399",
      },
      {
        name: "REI Co-op Camp Dreamer / Self-Inflating 4\" Wide Camp Pad (26\"–30\"×78\")",
        badge: "Best Modular Individual Family Pad",
        fitStatus: "Wide Comfort Fit",
        bestFor: "4-person and 6-person tents where every family member gets an independent pad",
        padDims: "26\"–30\" × 78\" × 4.0\" · R-6.5+ · Self-Inflating Foam",
        keySpecs: ["Four 26\" pads = 104\" (fits 108\"–120\" tents)", "Individual firmness per camper", "4.0\" thick side-sleeper cushion", "Durable 75D base"],
        pros: ["Modular sizing lets you drop one pad to open a 30\" gear and changing lane", "78\" length leaves 6\"–22\" of foot storage in 84\"–100\" family tent floors", "Zero partner bounce across kids and adults"],
        cons: ["Four separate pads take slightly longer to roll up on checkout morning", "Requires 84\"+ floor length to keep ends off dome walls"],
        queryUS: "4 inch self inflating wide camping pad 30 inch R-6",
        queryES: "colchoneta autoinflable camping 10cm ancha",
        priceRange: "$139 – $199",
      },
      {
        name: "Coleman Trailhead II / Low-Profile Folding Camp Cot + 3\" Topper",
        badge: "Best Under-Cot Gear Storage Solution",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Tall vertical-wall hub tents (Gazelle T4, Wonderland, Wawona 6) needing under-bed duffel storage",
        padDims: "30\" × 75\" × 17\" High · Fits 2–3 in 94\"–120\" Cabin Tents",
        keySpecs: ["Creates 14\" under-cot duffel storage", "30\" width clears vertical cabin walls", "Steel frame supports up to 300 lbs", "Pairs with 25\"–30\" foam topper"],
        pros: ["Turns wasted air space beneath your mattress into dry storage for four duffel bags", "Keeps campers off damp tent floors during multi-day rainstorms", "Vertical-wall cabin tents prevent cot corners from poking sloped fabric"],
        cons: ["Always place rubber foot pads or a foam rug under cot legs to protect tent floors", "Avoid tall cots inside low-curved dome tents where walls angle inward sharply"],
        queryUS: "folding camping cot heavy duty low profile",
        queryES: "catre plegable camping resistente",
        priceRange: "$65 – $119",
      },
    ],
  },
  "adult-and-kid-dog-tent-pad-combinations": {
    family: "Parent + Child, Toddler & Camp Dog Mixed Layouts",
    slopeFactor: 0.6,
    typicalVestibule: "15–22 sq ft vestibules + open short-pad interior corner",
    trapNote:
      "Using a 48\"–54\" child short pad beside a 72\" adult wide pad unlocks a massive 20\"×24\" to 20\"×36\" open corner inside the tent for a 55L pack or dog bed—something two full-length pads never leave.",
    pads: [
      {
        name: "Therm-a-Rest Trail Scout / ProLite Short (20\"×47\"–66\"×1.0\"–1.5\")",
        badge: "Best Kids Short Self-Inflating Pad",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Young campers (up to 4'8\") freeing 24\"–40\" of dry foot-end backpack space",
        padDims: "20\" × 47\"–66\" × 1.0\"–1.5\" · 12–22 oz · R-3.1",
        keySpecs: ["Low 1.0\"–1.5\" height = zero roll-off cliff", "Opens 24\"–36\" foot corner for packs", "Tough foam core shrugs off jumping kids", "Self-inflates with 3–4 top-off breaths"],
        pros: ["Low profile keeps toddlers and kids from tumbling off a 4-inch air mattress", "Short length leaves a square corner at the foot end for two backpacks or a dog bed", "Rugged polyester fabric resists pinholes far better than 20D ultralight air mats"],
        cons: ["Firm 1.0\"–1.5\" foam feels thin for adults (great for lightweight kids)", "Self-inflating foam packs slightly bulkier than pure air tubes"],
        queryUS: "Therm-a-Rest Trail Scout self inflating camping pad small regular",
        queryES: "Therm-a-Rest Trail Scout esterilla autoinflable",
        priceRange: "$54 – $89",
      },
      {
        name: "Klymit Insulated Static V 75D (23\"×72\"×2.5\")",
        badge: "Best Dog-Claw Puncture-Resistant Pad",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Campers sharing a 2P+ or 3P tent with dogs whose claws puncture 20D ultralight mats",
        padDims: "23\" × 72\" × 2.5\" · 24 oz · Heavy-Duty 75D Polyester",
        keySpecs: ["75D top & bottom fabric", "23\" mid-width leaves side strip for dog", "Low 2.5\" height easy for dogs to step over", "Under $100 replacement peace of mind"],
        pros: ["75D polyester resists accidental nail snags when a 60 lb dog turns around inside the tent", "Two 23\" pads (46\") leave a 20\"–24\" dog bed lane inside a 66\"–70\" 3P tent", "Easy-wipe surface cleans muddy paw prints quickly"],
        cons: ["Heavier than 15 oz ultralight pads", "Still best paired with a thin fleece blanket or dog sleeping pad"],
        queryUS: "Klymit Insulated Static V 75D sleeping pad",
        queryES: "Klymit Insulated Static V 75D esterilla",
        priceRange: "$79 – $105",
      },
      {
        name: "Big Agnes Rapide SL Wide (25\"×72\") + Kids Pad Coupler Pairing",
        badge: "Best Parent Wide Anchor Pad",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Parents wanting 25\" insulated comfort paired securely beside a child's 20\" pad",
        padDims: "25\" × 72\" × 3.5\" · 23 oz · R-4.8",
        keySpecs: ["25\" + 20\" kid pad = 45\" total width", "Fits even 48\"–50\" 2P tents cleanly", "Raised edge keeps parent centered", "R-4.8 keeps parent warm on damp earth"],
        pros: ["45\" combined parent+child width clears nearly every 2P tent including tapered models", "Raised perimeter rails prevent parents from rolling onto a younger child's mat", "Couples cleanly with adjustable Exped webbing straps"],
        cons: ["2.0\" height step next to a 1.5\" kids pad requires placing a folded sweatshirt at the seam", "Pump sack recommended so moisture stays out of baffles"],
        queryUS: "Big Agnes Rapide SL Insulated Wide sleeping pad",
        queryES: "Big Agnes Rapide SL Insulated ancha",
        priceRange: "$169 – $199",
      },
      {
        name: "Exped Universal Mat Coupler Kit + Ruffwear Highlands Dog Pad",
        badge: "Essential Family & Dog Fit Kit",
        fitStatus: "Essential Fit Accessory",
        bestFor: "Locking mismatched adult/kid pads together and giving dogs a defined insulated floor zone",
        padDims: "Straps fit 40\"–52\" combos · Dog Pad 24\"×34\" folded closed-cell foam",
        keySpecs: ["Prevents toddlers sliding into floor gaps", "Defined insulated corner keeps dogs off air pads", "1.3 oz strap weight", "Closed-cell dog pad protects tent floor"],
        pros: ["Stops kids from slipping between two pads onto cold nylon at 2 AM", "Gives a camp dog an unmistakable insulated spot in the foot or side corner", "Protects delicate 15D–30D tent floors from claws"],
        cons: ["Adds ~10–12 oz when backpacking with a dedicated dog pad", "Measure dog curled length (usually 22\"×30\") before choosing a 2P vs 3P tent"],
        queryUS: "Exped mat coupler kit sleeping pad straps dog camping pad",
        queryES: "correas union esterillas camping cama perro plegable",
        priceRange: "$22 – $69",
      },
    ],
  },
  "solo-1p-bivy-tall-camper-long-wide-pads": {
    family: "Solo 1P Shelters & Tall Camper (6'2\"+) Long-Wide Fit",
    slopeFactor: 0.85,
    typicalVestibule: "9–19 sq ft single-side vestibule",
    trapNote:
      "Every extra 1 inch of sleeping pad thickness raises your head and toes closer to angled solo end walls, effectively shortening an 86\" tent floor by 4\"–7\" for campers over 6'1\".",
    pads: [
      {
        name: "Therm-a-Rest NeoAir XLite NXT Large (25\"×77\"×3.0\")",
        badge: "Best Tall-Hiker 1P Long-Wide Pad",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Campers 6'1\"–6'5\" needing 77\" length without losing end-wall clearance to a 4\" pad",
        padDims: "25\" Head → 19\" Foot × 77\" × 3.0\" · 17 oz · R-4.5",
        keySpecs: ["3.0\" height saves ~3\" usable tent length", "19\" tapered foot clears 28\" 1P foot ends", "17 oz featherweight Long-Wide", "R-4.5 3-season insulation"],
        pros: ["3.0\" height keeps tall sleeping bag footboxes farther from damp sloped end walls than 4\" pads", "Tapered foot slides cleanly into narrow 28\"–30\" 1P solo bathtub floors", "25\" torso width prevents elbows from touching cold solo mesh walls"],
        cons: ["77\" length still demands an 86\"–90\" floor for 6'3\"+ sleepers", "Tapered foot narrows toward ankles"],
        queryUS: "Therm-a-Rest NeoAir XLite NXT Large 25x77 sleeping pad",
        queryES: "Therm-a-Rest NeoAir XLite NXT Large",
        priceRange: "$229 – $249",
      },
      {
        name: "NEMO Tensor All-Season Long Wide (25\"×76\"×3.5\")",
        badge: "Best Rectangular 76\" Solo Pad",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Tall hikers in boxy 32\"×90\" solo tents (Durston X-Mid 1, Tarptent Rainbow 1P)",
        padDims: "25\" × 76\" × 3.5\" · 20.6 oz · R-5.4 · Rectangular",
        keySpecs: ["76\" length saves 1\"–2\" over 78\" pads", "Full 25\" foot width for restless sleepers", "R-5.4 high mountain warmth", "40D bottom nylon"],
        pros: ["76\" length is the sweet spot for 6'2\" hikers inside 85\"–90\" 1P tents", "Full rectangular corners stop knees from sliding off onto cold floor fabric", "Leaves a 7\" side strip inside 32\" X-Mid 1 floors for electronics and layers"],
        cons: ["25\" square foot will press tightly inside 27\"–28\" tapered 1P foot ends", "3.5\" height slightly increases footbox slope proximity vs 2.5\"–3.0\" pads"],
        queryUS: "NEMO Tensor All-Season Long Wide sleeping pad",
        queryES: "NEMO Tensor All-Season Long Wide",
        priceRange: "$219 – $239",
      },
      {
        name: "Sea to Summit Ether Light XT Insulated Large (25\"×78\"×4.0\" Mummy)",
        badge: "Best 6'4\"+ Side-Sleeper Comfort",
        fitStatus: "Wall-to-Wall Snug Fit",
        bestFor: "Very tall side sleepers inside 90\"+ solo tents (X-Mid 1, Altaplex, Plex Solo)",
        padDims: "25\" × 78\" × 4.0\" · 22 oz · R-3.2 · Mummy Taper",
        keySpecs: ["Full 78\" tall length", "4.0\" hip cushion depth", "Mummy taper fits 28\"–30\" solo floors", "PillowLock keeps pillow off head wall"],
        pros: ["True 78\" length supports 6'5\" hikers from crown to heel without heels hanging off", "PillowLock stops camp pillows from sliding upward into wet head-wall condensation", "Mummy cut fits narrow solo bathtub corners"],
        cons: ["4.0\" height + 78\" length will rub end walls in short 82\"–84\" pyramid tents", "Best reserved for 88\"–92\" tents with vertical end struts"],
        queryUS: "Sea to Summit Ether Light XT Insulated Large mummy sleeping pad",
        queryES: "Sea to Summit Ether Light XT Large",
        priceRange: "$209 – $239",
      },
      {
        name: "Therm-a-Rest ProLite Apex / Short Torso Pad (20\"×47\"–72\"×2.0\")",
        badge: "Best Low-Profile Bivy & Pyramid Fit",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Steep pyramid solo tents (Lanshan 1, Lunar Solo) and cramped alpine bivies",
        padDims: "20\" × 47\" (Torso) or 72\" × 2.0\" · 16–22 oz · R-3.8",
        keySpecs: ["2.0\" low height preserves maximum loft", "Zero bivy zipper tension", "Foam-air hybrid resists punctures", "R-3.8 3-season warmth"],
        pros: ["2.0\" profile adds 3\"–5\" of real usable head/toe length inside steep pyramid tents", "Fits cleanly inside 26\"×82\" alpine bivies where 4\" pads crush sleeping bag down", "Torso 47\" option lets you put your emptied pack under your legs"],
        cons: ["Less plush than 3.5\"–4.0\" air mattresses for heavy side sleepers", "Self-inflating roll is slightly thicker than pure air pads"],
        queryUS: "Therm-a-Rest ProLite Apex sleeping pad regular",
        queryES: "Therm-a-Rest ProLite Apex esterilla",
        priceRange: "$134 – $159",
      },
    ],
  },
  "winter-4-season-high-r-value-thick-pad-fit": {
    family: "4-Season Alpine & Winter Snow-Load Tents",
    slopeFactor: 0.85,
    typicalVestibule: "13–24 sq ft snow-skirt gear vestibules",
    trapNote:
      "Stacking a 0.75\" closed-cell foam pad under a 3.5\" winter air pad creates a 4.25\" platform that reduces usable floor width by 2\"–3.5\" inside sloped 4-season domes and tunnels.",
    pads: [
      {
        name: "Therm-a-Rest NeoAir XTherm NXT / MAX (R-7.3 · 3.0\" Thick)",
        badge: "Best Low-Height R-7.3 Expedition Pad",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "4-season mountaineering tents needing R-7.3 warmth without 4\" sidewall width loss",
        padDims: "20\" or 25\" × 72\"–77\" × 3.0\" · 15.5–23 oz · R-7.3 · 70D Bottom",
        keySpecs: ["R-7.3 highest warmth-to-weight", "3.0\" profile preserves winter bag loft", "Tough 70D bottom nylon", "Mummy & Rectangular MAX cuts"],
        pros: ["Delivers true sub-zero R-7.3 insulation at just 3.0\" height—saving precious winter wall clearance", "70D bottom shrugs off frozen snow crusts and uneven ice platforms", "Tapered mummy option fits Hilleberg Jannu and Nallo 43\" foot ends cleanly"],
        cons: ["Always pair with a backup CCF pad on multi-day sub-zero expeditions", "Higher price reflects expedition-grade thermal baffles"],
        queryUS: "Therm-a-Rest NeoAir XTherm NXT sleeping pad",
        queryES: "Therm-a-Rest NeoAir XTherm NXT esterilla invierno",
        priceRange: "$239 – $279",
      },
      {
        name: "NEMO Tensor Extreme Conditions Ultralight (R-8.5 · 3.5\" Thick)",
        badge: "Highest R-Value Backpacking Pad",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Extreme cold winter camping in 50\"–56\" symmetrical 4-season tents",
        padDims: "20\" or 25\" × 72\"–76\" × 3.5\" · 16.7–22 oz · R-8.5",
        keySpecs: ["ASTM R-8.5 extreme insulation", "Four suspended Thermal Mirror layers", "40D bottom ripstop", "Quiet baffle architecture"],
        pros: ["ASTM R-8.5 eliminates conductive snow cold down to -20°F and below", "Quiet interior baffles avoid loud metallic crinkle in still winter camps", "Available in 25\" Regular Wide and Long Wide for broad -20°F down bags"],
        cons: ["3.5\" thickness + lofty winter sleeping bag needs 86\"+ tent length to avoid wall frost", "25\" rectangular cut overlaps in narrow 42\" tapered alpine foot ends"],
        queryUS: "NEMO Tensor Extreme Conditions sleeping pad R-8.5",
        queryES: "NEMO Tensor Extreme Conditions esterilla",
        priceRange: "$249 – $279",
      },
      {
        name: "Exped Dura 8R (20\" or 25.6\" × 72\"–77.6\" · R-7.8 · 3.5\" Thick)",
        badge: "Best Expedition Durability Winter Pad",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Winter sled-pulling, basecamp domes, and heavy-duty 4-season snow trips",
        padDims: "20.5\" or 25.6\" × 72\"–77.6\" × 3.5\" · 30–39 oz · R-7.8 · 170D Bottom",
        keySpecs: ["170D recycled bottom armor", "700-fill down internal insulation", "R-7.8 sub-zero rating", "Vertical edge baffles resist roll-off"],
        pros: ["Ultra-tough 75D top / 170D bottom practically eliminates winter field punctures", "Vertical lengthwise tubes keep bulky winter sleeping bags centered", "Schnozzel pumpbag keeps moist lung air out of down insulation"],
        cons: ["Heavier than ultralight reflective-film winter pads", "25.6\" MW width totals 51.2\" paired—verify 52\"+ floor width"],
        queryUS: "Exped Dura 8R winter sleeping mat",
        queryES: "Exped Dura 8R esterilla invierno",
        priceRange: "$259 – $299",
      },
      {
        name: "Therm-a-Rest Z Lite Sol / RidgeRest Classic CCF Underlay",
        badge: "Mandatory Winter Backup Stack Layer",
        fitStatus: "Essential Fit Accessory",
        bestFor: "Adding +2.0 R-value, stopping air-pad slide, and guarding against sub-zero deflation",
        padDims: "20\" × 72\" × 0.75\" · 14 oz · R-2.0 · Closed-Cell Foam",
        keySpecs: ["Adds +2.0 R-value to any air pad", "Only adds 0.75\" total stack height", "Grippy egg-crate stops slide", "Failsafe survival layer on snow"],
        pros: ["Boosts an R-4.5 3-season pad to R-6.5 for shoulder-season snow camps", "Textured dimples lock your upper air mattress in place on uneven snow platforms", "Cannot puncture if a crampon or stove mishap damages your main inflatable"],
        cons: ["Combined 3.75\"–4.25\" stack height requires checking sloped wall clearance", "Straps to outside of winter packs"],
        queryUS: "Therm-a-Rest Z Lite Sol RidgeRest winter foam pad",
        queryES: "Therm-a-Rest Z Lite Sol esterilla espuma invierno",
        priceRange: "$35 – $59",
      },
    ],
  },
  "car-camping-rooftop-truck-tent-mattress-fit": {
    family: "Rooftop Tents (RTT), SUV Cargo Bays & Truck Bed Tents",
    slopeFactor: 0.25,
    typicalVestibule: "Vehicle tailgate / annex room gear storage",
    trapNote:
      "Hard-shell rooftop tents limit stored mattress thickness to 2.5\"–3.2\" when deflated, while SUV cargo bays pinch sharply from 52\"–54\" behind the front seats down to 40\"–43\" between rear wheel wells.",
    pads: [
      {
        name: "Exped MegaMat Auto (52\" Head → 41\" Wheel-Well Taper × 76\" × 3.9\")",
        badge: "Best Contoured SUV Cargo Mattress",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Subaru Outback, Toyota 4Runner, RAV4, Honda CR-V, and crossover cargo floors",
        padDims: "52\" Shoulder → 41\" Wheel-Well Cutout × 76\" × 3.9\" · R-8.1",
        keySpecs: ["Pre-cut around rear wheel arches", "3.9\" self-inflating open-cell foam", "R-8.1 handles snowy trailhead nights", "Zero wheel-well bunching"],
        pros: ["Tailored wheel-well cutout maximizes full 52\" shoulder width without folding against plastic trim", "Levels out subtle folded rear seat seams better than thin foam pads", "R-8.1 keeps vehicle sleepers warm even in freezing metal cargo bays"],
        cons: ["76\" length requires sliding front seats forward in compact SUVs like RAV4/CR-V", "Bulky roll when storing full-time in trunk"],
        queryUS: "Exped MegaMat Auto SUV camping mattress",
        queryES: "Exped MegaMat Auto colchon SUV",
        priceRange: "$379 – $419",
      },
      {
        name: "Exped MegaMat Duo 10 LW+ (52\"×77.6\") & Medium (41\"×72\")",
        badge: "Best Rooftop Tent (RTT) Upgrade",
        fitStatus: "Wide Comfort Fit",
        bestFor: "iKamper Skycamp, Thule Tepui, Yakima SkyRise, and Roofnest hard-shell RTT upgrades",
        padDims: "52\"×77.6\" (LW+) or 40.9\"×72\" (M) · 3.9\" Inflated · ~1.5\" Deflated",
        keySpecs: ["Deflates flat enough to close RTT shells", "Replaces hard 2\" stock RTT foam", "R-8.1 stops cold aluminum floor transfer", "Vertical 3D edges fit aluminum rails"],
        pros: ["Replaces uncomfortable stock rooftop foam while deflating thin enough to latch most hard shells", "Blocks icy condensation coming through aluminum RTT floor panels", "52\" LW+ drops cleanly into 55\"–56\" RTT frames with 3\"–4\" bedding margin"],
        cons: ["Verify exact shell closing clearance before leaving sleeping bags inside", "Requires 2 minutes of valve opening/deflating before folding camp"],
        queryUS: "Exped MegaMat Duo 10 rooftop tent mattress",
        queryES: "Exped MegaMat Duo 10 tienda techo",
        priceRange: "$349 – $419",
      },
      {
        name: "Hest Foamy Wide / Dually (25\" or 50\"×78\"×3.9\" Memory Foam)",
        badge: "Best Zero-Inflation Overland Foam Bed",
        fitStatus: "Wide Comfort Fit",
        bestFor: "Overlanders, truck bed tents, and soft-shell RTTs wanting true memory foam with zero pumping",
        padDims: "25\"×78\" (Foamy) or 50\"×78\" (Dually) × 3.9\" · R-8.8",
        keySpecs: ["Dual-layer temperature-resilient memory foam", "Zero valves, zero pumps, zero leaks", "R-8.8 insulation", "Waterproof 1000D bottom"],
        pros: ["Unrolls in 5 seconds and sleeps identically to a home bedroom mattress", "Two 25\" Foamy pads fit side-by-side or split solo to leave a cooler/duffel lane", "Completely immune to elevation pressure shifts and punctures"],
        cons: ["Too thick (3.9\" non-deflatable) to leave inside most low-profile hard-shell RTTs", "Substantial packed weight (11–26 lbs)"],
        queryUS: "Hest Foamy Wide Dually camping mattress",
        queryES: "colchon camping espuma viscoelastica plegable",
        priceRange: "$299 – $499",
      },
      {
        name: "Contoured Dual-Chamber SUV & Truck Bed Air-Foam Mattress",
        badge: "Best Solo + Gear Split Cargo Bed",
        fitStatus: "Confirmed Taper-Safe Fit",
        bestFor: "Solo overlanders or couples needing one half folded away for coolers and storage totes",
        padDims: "42\"–55\" Contoured × 72\"–75\" × 4.0\" · Split Dual Chambers",
        keySpecs: ["Inflate 1 side solo or both for couples", "Wheel-well arch shaping", "Heavy-duty 300D Oxford fabric", "Includes 12V car inflator pump"],
        pros: ["Folding one chamber creates an instant 24\"×72\" indoor lane for coolers and 60L bins", "Tailored truck-bed wheel-well cutouts sit flat between 42\"–50\" midsize wheel arches", "12V pump inflates in under 3 minutes at any trailhead"],
        cons: ["Pure air chambers sleep cooler than open-cell foam unless topped with a wool blanket", "Check tailgate-down length if using a 5-foot midsize truck bed"],
        queryUS: "SUV truck bed camping mattress dual chamber contoured",
        queryES: "colchon inflable maletero SUV camper doble camara",
        priceRange: "$159 – $269",
      },
    ],
  },
  "tent-floor-plan-blueprints-backpack-gear-space": {
    family: "Tent Floor Geometry, Pad Couplers & Interior Gear Organization",
    slopeFactor: 0.6,
    typicalVestibule: "14–25 sq ft vestibules + foot-end interior gear zones",
    trapNote:
      "Even when two pads fit on paper, slick 15D–30D silnylon floors cause pads to drift 6\" apart overnight unless anchored with ultralight webbing couplers or a 1/8\" EVA anti-slip liner.",
    pads: [
      {
        name: "Exped Universal Mat Coupler Kit (Adjustable Dual-Pad Straps)",
        badge: "Best Ultralight Pad Coupler",
        fitStatus: "Essential Fit Accessory",
        bestFor: "Joining any two 20\" or 25\" sleeping pads tightly together with zero midnight gap",
        padDims: "Fits 40\"–52\" combined pad width (up to 4\" thick) · 1.3 oz",
        keySpecs: ["1.3 oz ultralight webbing", "Quick-release cinch buckles", "Works on mismatched 25\" + 20\" combos", "Zero permanent adhesive on pads"],
        pros: ["Eliminates the cold trench between two pads inside 2P and 3P tents", "Tightens cleanly around mixed pairs (25\" adult wide + 20\" kid pad)", "Adds almost zero weight or pack volume"],
        cons: ["Slightly compresses outer air baffles if cinched overly tight", "Check buckle orientation face-down so it doesn't rub sleeping bags"],
        queryUS: "Exped Universal Mat Coupler Kit sleeping pad straps",
        queryES: "Exped Mat Coupler Kit correas esterillas",
        priceRange: "$18 – $26",
      },
      {
        name: "Therm-a-Rest Synergy Lite Coupler Sheet (20\" & 25\" Dual Fit)",
        badge: "Best Fitted Double Pad Sheet",
        fitStatus: "Essential Fit Accessory",
        bestFor: "Couples using a shared backcountry quilt over two coupled single sleeping pads",
        padDims: "Fits 2 × 20\" (40\" total) or 2 × 25\" (50\" total) × 72\"–77\" · 5.2–6.3 oz",
        keySpecs: ["Brushed microfiber top eliminates sticky nylon feel", "Integrated perimeter loops hold both pads tight", "Machine washable", "Protects expensive pads from body oils"],
        pros: ["Makes two separate backpacking pads feel like one continuous double mattress", "Perimeter elastic locks tapered or rectangular pads tightly together", "Extends pad lifespan by keeping sweat and sunscreen off TPU coatings"],
        cons: ["Adds 5–6 oz compared to bare webbing straps", "Must order the exact 20\" vs 25\" width version"],
        queryUS: "Therm-a-Rest Synergy Lite Coupler double sheet",
        queryES: "Therm-a-Rest Synergy Lite Coupler sabana doble",
        priceRange: "$49 – $64",
      },
      {
        name: "Gossamer Gear Thinlight / 1/8\" EVA Closed-Cell Floor Liner",
        badge: "Best Anti-Slip Floor Liner & Protection",
        fitStatus: "Essential Fit Accessory",
        bestFor: "Stopping sleeping pads from sliding downhill on slick 15D–30D silnylon tent floors",
        padDims: "20\" × 60\"–72\" × 0.125\" · 2.5–3.1 oz · High-Friction EVA Foam",
        keySpecs: ["Stops pad slide on 5°–10° campsite slopes", "Adds +0.5 R-value & puncture armor", "Weighs under 3.1 oz", "Doubles as trail break sit pad"],
        pros: ["High-friction EVA rubber grips both silnylon tent floors and inflatable pads simultaneously", "Shields expensive air pads from microscopic grit, pine needles, and dog claws", "Folds flat against the inside back panel of frameless backpacks"],
        cons: ["Thin 1/8\" foam adds puncture protection and grip, not standalone sleep cushion", "Can pick up static dirt if placed directly on bare forest soil"],
        queryUS: "1/8 inch EVA foam sleeping pad ultralight thinlight liner",
        queryES: "esterilla EVA 3mm ultraligera antideslizante camping",
        priceRange: "$22 – $34",
      },
      {
        name: "Sea to Summit Aeros Ultralight Pillow + PillowLock Patch Kit",
        badge: "Best Non-Slip Tent Pillow System",
        fitStatus: "Essential Fit Accessory",
        bestFor: "Preventing camp pillows from sliding off the head of your pad into wet tent walls",
        padDims: "14.2\" × 10.2\" × 4.7\" · 2.1 oz · Brushed 20D Knit",
        keySpecs: ["2.1 oz featherweight", "Curved neck cradle fits mummy hoods", "Hook-and-loop anchor locks onto pad", "Saves 4\" of head-end sprawl"],
        pros: ["Anchors firmly at the top edge of your pad so you don't creep upward into the head wall", "Scalloped bottom edge centers comfortably inside tapered sleeping bag hoods", "Packs down smaller than a deck of cards"],
        cons: ["Requires adding lightweight adhesive patches to non-Sea-to-Summit pads", "Inflate to ~75% firmness for the most natural neck support"],
        queryUS: "Sea to Summit Aeros Ultralight Pillow camping",
        queryES: "Sea to Summit Aeros Ultralight almohada camping",
        priceRange: "$42 – $49",
      },
    ],
  },
};

function buildFloorDiagram(item, profile) {
  const ts = item.tentSpec || { name: "2P Backpacking Tent", head: 52, foot: 44, len: 86 };
  const slugLower = item.slug.toLowerCase();

  let pads = [];
  let padSummary = "2 × 25\" Wide Pads";
  if (slugLower.includes("adult") && (slugLower.includes("kid") || slugLower.includes("toddler"))) {
    pads = [
      { label: "Adult Wide (25\"×72\")", headWidthIn: 25, footWidthIn: 25, lengthIn: 72, color: "#10b981" },
      { label: "Kid Short (20\"×48\")", headWidthIn: 20, footWidthIn: 20, lengthIn: 48, color: "#38bdf8" },
    ];
    padSummary = "1 × 25\" Adult Wide + 1 × 20\"×48\" Kid Short";
  } else if (slugLower.includes("three") || slugLower.includes("trio") || slugLower.includes("3-sleeping-pad")) {
    pads = [
      { label: "Reg #1 (20\")", headWidthIn: 20, footWidthIn: 20, lengthIn: 72, color: "#10b981" },
      { label: "Reg #2 (20\")", headWidthIn: 20, footWidthIn: 20, lengthIn: 72, color: "#059669" },
      { label: "Reg #3 (20\")", headWidthIn: 20, footWidthIn: 20, lengthIn: 72, color: "#0d9488" },
    ];
    padSummary = "3 × 20\" Regular Pads (60\" Total)";
  } else if (slugLower.includes("queen")) {
    pads = [
      { label: "Queen Airbed (60\"×80\")", headWidthIn: 60, footWidthIn: 60, lengthIn: 80, color: "#f59e0b" },
      { label: "Single Pad (25\"×72\")", headWidthIn: 25, footWidthIn: 25, lengthIn: 72, color: "#10b981" },
    ];
    padSummary = "Queen (60\"×80\") + 25\" Wide Pad";
  } else if (slugLower.includes("double") || slugLower.includes("megamat-duo") || slugLower.includes("duo")) {
    const w = ts.foot >= 52 ? 52 : ts.foot >= 47 ? 47 : 40;
    const l = ts.len >= 84 ? 76 : 72;
    pads = [{ label: `Double Pad (${w}"×${l}")`, headWidthIn: w, footWidthIn: w, lengthIn: l, color: "#f59e0b" }];
    padSummary = `1 × ${w}\" Double Pad`;
  } else if (ts.head <= 44 || slugLower.includes("solo") || slugLower.includes("1p") || slugLower.includes("bivy")) {
    const fw = ts.foot < 26 ? 19 : 25;
    const pl = slugLower.includes("77") || slugLower.includes("long") ? 77 : 72;
    pads = [{ label: `Solo Pad (${fw === 19 ? '25"→19"' : '25"'}×${pl}")`, headWidthIn: 25, footWidthIn: fw, lengthIn: pl, color: "#10b981" }];
    padSummary = `1 × 25\"×${pl}\" Solo Pad`;
  } else if (slugLower.includes("mummy") || ts.foot < 46) {
    pads = [
      { label: "Mummy #1 (25\"→19\")", headWidthIn: 25, footWidthIn: 19, lengthIn: 72, color: "#10b981" },
      { label: "Mummy #2 (25\"→19\")", headWidthIn: 25, footWidthIn: 19, lengthIn: 72, color: "#34d399" },
    ];
    padSummary = "2 × 25\"→19\" Tapered Mummy Pads";
  } else if (slugLower.includes("two-20") || slugLower.includes("regular")) {
    pads = [
      { label: "Regular #1 (20\"×72\")", headWidthIn: 20, footWidthIn: 20, lengthIn: 72, color: "#10b981" },
      { label: "Regular #2 (20\"×72\")", headWidthIn: 20, footWidthIn: 20, lengthIn: 72, color: "#0d9488" },
    ];
    padSummary = "2 × 20\" Regular Pads (40\" Total)";
  } else {
    pads = [
      { label: "Wide #1 (25\"×72\")", headWidthIn: 25, footWidthIn: 25, lengthIn: 72, color: "#10b981" },
      { label: "Wide #2 (25\"×72\")", headWidthIn: 25, footWidthIn: 25, lengthIn: 72, color: "#059669" },
    ];
    padSummary = "2 × 25\" Wide Pads (50\" Total)";
  }

  const maxPadLen = Math.max(...pads.map((p) => p.lengthIn));
  const footMargin = Math.max(0, Math.round((ts.len - maxPadLen) * 10) / 10);
  const totalHead = pads.reduce((s, p) => s + p.headWidthIn, 0);
  const sideMargin = Math.max(0, Math.round((ts.head - totalHead) * 10) / 10);

  const gearNote =
    footMargin >= 14 || sideMargin >= 14
      ? `${footMargin}" foot clearance + ${sideMargin}" side buffer fits 1–2 × 55L packs inside the bathtub floor.`
      : `${footMargin}" foot strip holds emptied packs & boots inside; store full 55L frames under exterior vestibules (${profile.typicalVestibule}).`;

  return {
    tentName: ts.name,
    headWidthIn: ts.head,
    footWidthIn: ts.foot,
    floorLengthIn: ts.len,
    padSummary,
    pads,
    gearNote,
  };
}

function generateTransactionalArticle(item, imageMeta) {
  const seed = hashSeed(item.slug);
  const profile = CLUSTER_PROFILES[item.cluster] || CLUSTER_PROFILES["two-person-backpacking-tent-pad-fit"];
  const ts = item.tentSpec || { name: "2P Backpacking Tent", head: 52, foot: 46, len: 86 };
  const taper = Math.round((ts.head - ts.foot) * 10) / 10;
  const isTapered = taper >= 1;
  const wallLoss35 = Math.round(2.0 * profile.slopeFactor * 10) / 10;
  const usableHead35 = Math.round((ts.head - wallLoss35) * 10) / 10;
  const usableFoot35 = Math.round((ts.foot - wallLoss35) * 10) / 10;
  const footMargin72 = Math.max(0, Math.round((ts.len - 72) * 10) / 10);
  const footMargin77 = Math.max(0, Math.round((ts.len - 77) * 10) / 10);
  const floorSqFt = Math.round((((ts.head + ts.foot) / 2) * ts.len) / 144 * 10) / 10;

  const diagram = buildFloorDiagram(item, profile);

  const directAnswer = pick(
    [
      `For ${ts.name} (${ts.head}" head, ${ts.foot}" foot, ${ts.len}" floor length), choosing the right sleeping pad depends on both ground-level width and the ~${wallLoss35}" sidewall slope loss created by 3.5"–4.0" thick pads. ${
        isTapered
          ? `Because this floor narrows by ${taper}" toward the feet, tapered mummy cuts or a 40"–47" double pad stop corner overlap while preserving ${footMargin72}" of foot-end gear space.`
          : `Because this floor stays a clean ${ts.head}" from head to foot, side-by-side rectangular pads sit flush while leaving ${footMargin72}" at the foot for emptied packs and boots.`
      }`,
      `Matching sleeping pads to ${ts.name} requires looking past headline floor area (${floorSqFt} sq ft) and checking exact width at the foot (${ts.foot}" / ${cm(ts.foot)} cm) plus usable width at 3.5" pad height (${usableHead35}" head, ${usableFoot35}" foot). Below we compare top-performing pads for ${item.amazonProductFocus} so you get zero sidewall crush and predictable backpack storage.`,
      `On paper, ${ts.name} measures ${ts.head}" × ${ts.len}" (${cm(ts.head)} × ${cm(ts.len)} cm), ${
        isTapered ? `tapering down to ${ts.foot}" (${cm(ts.foot)} cm) at the foot end` : `holding full ${ts.foot}" width all the way to the foot`
      }. Once inflated pads lift sleepers 3.0"–4.0" up the angled bathtub walls, real lateral clearance drops to ${usableHead35}" at the shoulders and ${usableFoot35}" at the feet. Here are the verified pads that fit best without midnight overlap.`,
    ],
    seed,
    1
  );

  // Rotate products slightly per seed for natural variation (4 products, concise punchy 120-160w evaluations -> 1,300-1,720 words total)
  const rotatedPads = profile.pads.map((_, i) => profile.pads[(i + (seed % 2)) % profile.pads.length]);
  const selectedProducts = rotatedPads.slice(0, 4).map((p, idx) => ({
    ...p,
    analysis:
      idx === 0
        ? `Inside ${ts.name}'s ${ts.head}"/${ts.foot}" × ${ts.len}" floor, the ${p.name} fits cleanly because its ${p.padDims} profile respects real wall angles. At 3.5" inflation, usable width sits near ${usableHead35}" at the shoulders and ${usableFoot35}" at the feet. ${
            isTapered
              ? `That ${taper}-inch taper causes boxy pads to overlap, whereas this layout keeps edges off wet mesh and preserves ${footMargin72}" at the foot for dry bags and boots.`
              : `With straight ${ts.head}" walls, this pad sits flush along the bathtub edge while leaving ${footMargin72}" at the foot for emptied packs.`
          }`
        : idx === 1
        ? `For campers comparing ${item.primaryKeyword}, the ${p.name} (${p.padDims}) balances inflated width against trail weight inside ${ts.name}'s ${floorSqFt} sq ft floor. A 72" pad leaves ${footMargin72}" at the foot, while a 77" Long-Wide leaves ${footMargin77}". Bleeding 5% air pressure after lying down softens outer rails and gains extra margin near angled mesh walls.`
        : idx === 2
        ? `The ${p.name} tackles thick-pad comfort inside ${ts.name} (${ts.head}" head / ${ts.foot}" foot). Because spec widths are measured flat, plan for ~${wallLoss35}" of sidewall compression once inflated. Its ${p.padDims} footprint keeps side sleepers off cold ground while exterior vestibules (${profile.typicalVestibule}) store wet packs.`
        : `Rounding out this lineup for ${ts.name}, the ${p.name} (${p.padDims}) delivers practical durability and clean clearance across the ${ts.len}" floor. Check inflated height against your corner stakes so down footboxes avoid end-wall condensation on cold nights.`,
  }));

  const comparisonTable = {
    caption: `${ts.name} (${ts.head}"/${ts.foot}" × ${ts.len}") — Top Sleeping Pad Fit Matrix`,
    headers: ["Sleeping Pad Model", "Dimensions & Profile", "Fit Classification", "Best Use Case"],
    rows: selectedProducts.map((p) => [p.name, p.padDims, p.fitStatus, p.bestFor]),
  };

  const h2A = pick(
    [
      `How ${ts.name} Floor Geometry Dictates Sleeping Pad Width`,
      `Reading the ${ts.head}"/${ts.foot}" Floor Plan of ${ts.name}`,
      `Why Flat Spec Sheets Overstate Usable Width in ${ts.name}`,
    ],
    seed,
    2
  );

  const h2B = pick(
    [
      `Remaining Interior Space for Backpacks, Boots & Dry Bags`,
      `Where Do 45L–65L Backpacks Fit Inside ${ts.name}?`,
      `Foot-End & Side-Corridor Gear Clearance Breakdown`,
    ],
    seed,
    3
  );

  const h2C = pick(
    [
      `Coupling Two Pads & Stopping Overnight Slide on Silnylon`,
      `Setup Tweaks: Inflation Pressure, Pad Couplers & Taper Alignment`,
      `Field Tips for Keeping Pads Centered Without Wall Contact`,
    ],
    seed,
    4
  );

  // Natural anti-footprint section variation (2 or 3 editorial sections -> 1,350-1,680 words total)
  const includeSetupSection = seed % 3 !== 0;
  const sections = [
    {
      id: "floor-geometry",
      heading: h2A,
      paragraphs: [
        `Spec sheets list ${ts.name} at ${ts.head}" head width, ${ts.foot}" foot width, and ${ts.len}" floor length (${cm(ts.head)}/${cm(ts.foot)} × ${cm(ts.len)} cm, ${floorSqFt} sq ft). Once a 3.0"–4.0" sleeping pad elevates your torso inside inward-sloping sidewalls, practical clearance drops by ~${wallLoss35}" to ${usableHead35}" at the shoulders and ${usableFoot35}" at the foot. ${profile.trapNote}`,
      ],
      table: {
        caption: `Measured vs. Effective Pad-Top Clearance for ${ts.name}`,
        headers: ["Floor Zone", "Spec Sheet", "At 3.5\" Height", "Fit Takeaway"],
        rows: [
          ["Head Zone", `${ts.head}" (${cm(ts.head)} cm)`, `${usableHead35}"`, usableHead35 >= 50 ? "Fits 2 × 25\" wide pads" : usableHead35 >= 45 ? "Fits 25\" + 20\" or 2 × 20\"" : "Best with 2 × 20\" or solo wide"],
          ["Foot Zone", `${ts.foot}" (${cm(ts.foot)} cm)`, `${usableFoot35}"`, usableFoot35 >= 50 ? "Dual rectangular wide safe" : usableFoot35 >= 40 ? "Tapered mummy or 40\" double" : "Tapered mummy or solo pad"],
          ["72\" Pad Length", `${ts.len}" (${cm(ts.len)} cm)`, `${footMargin72}" left`, footMargin72 >= 14 ? "Fits packs sideways at foot" : "Room for boots & dry bags"],
          ["77\" LW Length", `${ts.len}" (${cm(ts.len)} cm)`, `${footMargin77}" left`, footMargin77 >= 10 ? "Safe for 6'2\"–6'4\" campers" : "Watch footbox wall contact"],
        ],
      },
    },
    {
      id: "backpack-gear-space",
      heading: h2B,
      paragraphs: [
        `With 72" pads aligned near the head wall of ${ts.name}, you keep ${footMargin72}" (${cm(footMargin72)} cm) of floor length open at the foot. An unpacked 55L backpack needs ~12" of depth to lie sideways indoors; in tighter wall-to-wall layouts, tuck clothing bags inside and park framed packs under the exterior vestibules (${profile.typicalVestibule}).`,
      ],
      bullets: [
        `72" pads leave ${footMargin72}" at the foot; 77" Long-Wide pads trim that buffer to ${footMargin77}".`,
        `Pairing one 25" adult pad with a 48"–54" short pad opens an extra 20"×24" interior pack corner.`,
        `Stake bathtub corners taut before inflating pads so floor width never shrinks by 2" overnight.`,
      ],
    },
    ...(includeSetupSection
      ? [
          {
            id: "setup-tweaks",
            heading: h2C,
            paragraphs: [
              `On slick 15D–30D silnylon floors, two uncoupled pads quickly drift apart on slight slopes. Adding a 1.3-ounce universal webbing coupler strap—or a 1/8" EVA anti-slip liner—anchors both pads into one stable platform while letting you bleed 5% air pressure for zero wall squeak.`,
            ],
          },
        ]
      : []),
  ];

  const buyersGuide = {
    heading: `Buying Checklist: Matching Sleeping Pads to ${ts.name}`,
    paragraphs: [
      `Always shop by the narrower foot measurement (${ts.foot}") rather than peak head width (${ts.head}"). If two rectangular pads exceed ${ts.foot}", choose tapered mummy pads, a 23" mid-width pair, or a single 40"–47" double mattress.`,
      `Balance thickness against wall slope and ASTM R-value (R-2.5+ summer, R-4.0+ 3-season, R-6.5+ snow). Tall hikers in 84"–86" floors stay drier on 3.0" pads than 4.0" beds, while families with kids or dogs benefit from tougher 40D–75D bottom shells.`,
    ],
  };

  const faqs = [
    {
      question: `Do two 25-inch wide rectangular sleeping pads fit inside ${ts.name}?`,
      answer:
        ts.foot >= 50
          ? `Yes. Because ${ts.name} maintains ${ts.head}" width at the head and ${ts.foot}" at the foot, two 25" rectangular pads (50" total) sit side-by-side without overlapping. With 3.5"–4.0" thick pads, expect snug sidewall contact near the outer edges.`
          : `Not without overlap at the foot. While ${ts.name} measures ${ts.head}" at the head, it tapers to ${ts.foot}" at the foot, causing two 25" rectangular pads (50" total) to clash by ${(50 - ts.foot).toFixed(1)}". Switch to two 25" tapered mummy pads (38" combined foot) or a 40" double pad instead.`,
    },
    {
      question: `How much space is left for backpacks inside ${ts.name} with two sleeping pads?`,
      answer: `With 72" pads laid against the head wall of the ${ts.len}" floor, you have ${footMargin72}" (${cm(footMargin72)} cm) of open length at the foot—enough for emptied packs, jackets, and boots. Full 55L–65L framed backpacks usually fit best under the exterior vestibules (${profile.typicalVestibule}) unless you leave a side corridor open.`,
    },
    {
      question: `Will a 77-inch Long-Wide pad rub the walls of ${ts.name}?`,
      answer:
        footMargin77 >= 10
          ? `No—with ${ts.len}" of floor length, a 77" Long-Wide pad still leaves ${footMargin77}" of linear breathing room, keeping tall sleepers comfortable on 3.0"–3.5" pads.`
          : `It will be tight: a 77" pad leaves only ${footMargin77}" inside the ${ts.len}" floor. Tall campers over 6'1" should stick to a lower 2.5"–3.0" thick pad and stake end guylines taut to minimize sleeping bag footbox condensation.`,
    },
  ];

  const article = {
    slug: item.slug,
    type: "transactional",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    fitSpecBadge: {
      targetTent: ts.name,
      fitClassification: isTapered ? `Tapered Floor (${taper}" Foot Narrowing)` : "Symmetric Non-Tapered Floor",
      floorDimensions: `${ts.head}" Head / ${ts.foot}" Foot × ${ts.len}" L (${floorSqFt} sq ft)`,
      backpackSpaceNote: `${footMargin72}" foot clearance (72" pads) · ${profile.typicalVestibule}`,
    },
    floorDiagram: diagram,
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "7 min read",
    wordCount: 0,
    requiresImage: Boolean(item.requiresImage === true && imageMeta),
    image: imageMeta ? imageMeta.imagePath : null,
    imageAlt: imageMeta ? `${item.title} — realistic backcountry tent floor and sleeping pad fit layout` : null,
    imageWidth: imageMeta ? imageMeta.width : null,
    imageHeight: imageMeta ? imageMeta.height : null,
    directAnswer,
    comparisonTable,
    products: selectedProducts,
    sections,
    buyersGuide,
    faqs,
    relatedSlugs: item.relatedClusterSlugs || [],
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(5, Math.round(article.wordCount / 220))} min read`;
  return article;
}

function generateInformationalArticle(item) {
  const seed = hashSeed(item.slug);
  const profile = CLUSTER_PROFILES[item.cluster] || CLUSTER_PROFILES["two-person-backpacking-tent-pad-fit"];
  const ts = item.tentSpec || { name: "2P Backpacking Tent", head: 52, foot: 44, len: 86 };
  const taper = Math.round((ts.head - ts.foot) * 10) / 10;
  const isTapered = taper >= 1;
  const wallLoss3 = Math.round(1.5 * profile.slopeFactor * 10) / 10;
  const wallLoss4 = Math.round(2.5 * profile.slopeFactor * 10) / 10;
  const usableHead4 = Math.round((ts.head - wallLoss4) * 10) / 10;
  const usableFoot4 = Math.round((ts.foot - wallLoss4) * 10) / 10;
  const footMargin72 = Math.max(0, Math.round((ts.len - 72) * 10) / 10);
  const footMargin77 = Math.max(0, Math.round((ts.len - 77) * 10) / 10);
  const floorSqFt = Math.round((((ts.head + ts.foot) / 2) * ts.len) / 144 * 10) / 10;
  const diagram = buildFloorDiagram(item, profile);

  const directAnswer = pick(
    [
      `On ${ts.name}, the flat bathtub floor measures ${ts.head}" (${cm(ts.head)} cm) at the head, ${ts.foot}" (${cm(ts.foot)} cm) at the foot, and ${ts.len}" (${cm(ts.len)} cm) in length (${floorSqFt} sq ft). After accounting for ~${wallLoss4}" of inward wall-slope deduction on 4-inch pads, real usable width is ${usableHead4}" at the shoulders and ${usableFoot4}" at the feet—leaving ${footMargin72}" of length at the foot end for interior gear with standard 72" pads.`,
      `Reading the ${ts.name} floor blueprint starts with comparing its ${ts.head}" head width against its ${ts.foot}" foot width and ${ts.len}" length. ${
        isTapered
          ? `That ${taper}-inch taper narrows the bottom third significantly, so side-by-side 25" rectangular pads collide unless you use tapered mummy cuts or an asymmetric 25" + 20" pairing.`
          : `Because head and foot widths match at ${ts.head}", rectangular pads drop straight in without foot-end bunching, leaving ${footMargin72}" at the bottom edge for gear.`
      }`,
      `To answer "${item.primaryKeyword}" accurately, compare both the spec sheet (${ts.head}"/${ts.foot}" × ${ts.len}") and elevated pad height. A 3.0" pad loses ~${wallLoss3}" across sloped sidewalls, while a 4.0" plush mattress loses ~${wallLoss4}". That leaves ${usableFoot4}" of real foot clearance and ${footMargin72}" of open foot length for storing trail packs and dry bags.`,
    ],
    seed,
    1
  );

  const h2Set = [
    pick(
      [
        `How to Read the ${ts.name} Floor-Plan Blueprint Correctly`,
        `Breaking Down ${ts.head}" Head vs. ${ts.foot}" Foot Dimensions on ${ts.name}`,
        `Decoding Spec Sheet Numbers for ${ts.name} (${floorSqFt} sq ft)`,
      ],
      seed,
      2
    ),
    pick(
      [
        `How Pad Thickness & Bathtub Wall Slope Shrink Usable Width`,
        `3.0" vs. 4.0" Sleeping Pads: Real Sidewall Deduction Math`,
        `Why Thick Insulated Pads Feel Tighter Than the Flat Floor Spec`,
      ],
      seed,
      3
    ),
    pick(
      [
        `How Much Space Remains Inside for 40L–65L Backpacks?`,
        `Interior Pack Storage vs. Vestibule Space on ${ts.name}`,
        `Mapping Leftover Floor Space for Backpacks, Boots & Camp Dogs`,
      ],
      seed,
      4
    ),
    pick(
      [
        `Step-by-Step Layout Fixes When Pads Feel Tight at the Foot`,
        `Practical Packing & Pitch Adjustments to Gain Extra Floor Margin`,
        `Testing Mixed Pad Layouts (Wide + Regular or Adult + Kid)`,
      ],
      seed,
      5
    ),
  ];

  const sections = [
    {
      id: "reading-floor-plan",
      heading: h2Set[0],
      paragraphs: [
        `Most camping gear spec tables compress an entire three-dimensional shelter into two headline metrics: "floor dimensions" and "floor area." For ${ts.name}, those figures read ${ts.head}"/${ts.foot}" × ${ts.len}" (${cm(ts.head)}/${cm(ts.foot)} × ${cm(ts.len)} cm) and ${floorSqFt} sq ft. Campers who only multiply length by peak head width overestimate usable floor room by 8% to 15% on tapered shelters—and that missing strip is almost always where sleeping pad corners overlap.`,
        `When you inspect a top-down tent floor blueprint like the scaled diagram above, look at three checkpoints in exact order: shoulder width at 18" down from the head wall, foot width at 72" (or 77" for Long-Wide pads) down from the head wall, and the remaining open strip between the pad foot and the lower bathtub seam. ${
          isTapered
            ? `On ${ts.name}, the walls narrow smoothly by ${taper}" from head to foot. At the 72-inch mark of a standard pad, the floor is already close to its ${ts.foot}" minimum, which explains why two 25" rectangular pads (50" total) press sharply against each other near the ankles.`
            : `On ${ts.name}, the rectangular footprint holds its full ${ts.head}" width all the way to the foot seam. That straight geometry simplifies side-by-side layouts and lets you push pads flush against the corners without wasting triangular dead zones.`
        }`,
      ],
      table: {
        caption: `${ts.name} Sleeping Pad Combination Fit Chart (Inches & Metric)`,
        headers: ["Pad Combination", "Combined Head / Foot Width", "Clearance in Floor Spec", "Remaining Foot Length"],
        rows: [
          [
            "2 × 20\" Regular Rectangular (72\")",
            "40\" / 40\" (102 cm)",
            `${(ts.head - 40).toFixed(1)}" head / ${(ts.foot - 40).toFixed(1)}" foot`,
            `${footMargin72}" (${cm(footMargin72)} cm)`,
          ],
          [
            "2 × 25\" Wide Tapered Mummy (72\")",
            "50\" / 38\" (127 / 97 cm)",
            `${(ts.head - 50).toFixed(1)}" head / ${(ts.foot - 38).toFixed(1)}" foot`,
            `${footMargin72}" (${cm(footMargin72)} cm)`,
          ],
          [
            "2 × 25\" Wide Rectangular (72\")",
            "50\" / 50\" (127 cm)",
            `${(ts.head - 50).toFixed(1)}" head / ${(ts.foot - 50).toFixed(1)}" foot`,
            `${footMargin72}" (${cm(footMargin72)} cm)`,
          ],
          [
            "1 × 25\" Adult Wide + 1 × 20\"×48\" Kid Short",
            "45\" torso / 25\" lower",
            `${(ts.head - 45).toFixed(1)}" head / open corner`,
            `24\"–${Math.max(24, Math.round(ts.len - 48))}\" open kid-side corner`,
          ],
          [
            "1 × 40\"–47\" Couples Double Pad (72\"–74\")",
            "40\"–47\" uniform",
            ts.foot >= 47 ? "Clean fit up to 47\" double" : ts.foot >= 40 ? "40\" double fits; 47\" pinches foot" : "Too narrow for 2P double",
            `${Math.max(0, Math.round((ts.len - 74) * 10) / 10)}" (${cm(Math.max(0, ts.len - 74))} cm)`,
          ],
        ],
      },
    },
    {
      id: "wall-slope-deduction",
      heading: h2Set[1],
      paragraphs: [
        `A detail almost never mentioned on manufacturer hangtags is vertical wall-slope loss. Tent bathtub corners rise straight up for 3 to 5 inches in boxier dome designs, then angle inward toward the hub or trekking-pole peak. On ${profile.family.toLowerCase()}, every inch of sleeping pad height above 1.5" costs roughly ${profile.slopeFactor}" of combined horizontal clearance across both outer walls.`,
        `In practical terms, a low 2.5"–3.0" air pad inside ${ts.name} loses only ~${wallLoss3}" of usable width, keeping the interior feeling open and airy. Switching to a plush 4.0" thick side-sleeper mattress—or stacking a 0.75" closed-cell foam pad underneath a 3.5" winter pad—increases that deduction to ~${wallLoss4}", narrowing real shoulder space to ${usableHead4}" and foot space to ${usableFoot4}". That same vertical lift also brings tall campers' sleeping bag footboxes closer to sloped end walls, where overnight condensation transfers easily onto down insulation.`,
      ],
      callout: {
        label: "Quick Wall-Slope Rule of Thumb",
        text: `Subtract ${wallLoss3}" from ${ts.name}'s spec width for 3.0" ultralight pads, or subtract ${wallLoss4}" when planning around 4.0" plush pads or stacked winter mats.`,
      },
    },
    {
      id: "remaining-backpack-space",
      heading: h2Set[2],
      paragraphs: [
        `Knowing whether your backpacks fit inside the tent dry—especially during multi-day rain or bear-country trips where food hangs separately—saves major frustration at camp. An average 50L to 65L hiking backpack measures roughly 24"–28" tall, 12"–14" wide, and 9"–11" deep once your tent, pad, and sleeping bag have been unpacked out of it.`,
        `Inside ${ts.name}, laying two 72" pads toward the head leaves a ${footMargin72}" deep strip across the ${ts.foot}" foot width. Whenever that foot strip is at least 12" deep (or whenever a side corridor exceeds 12" wide, as happens when pairing two 20" pads inside a 52"+ tent or placing two wide pads in a 3P tent), you can lay two emptied packs flat inside the bathtub floor without cramping your ankles. If your pads run wall-to-wall with under 10" left at the foot, pull valuables and extra layers inside and park pack frames upright under the exterior vestibules (${profile.typicalVestibule}) on a light waterproof groundsheet.`,
      ],
      bullets: [
        `Foot-end zone with 72" pads: ${footMargin72}" × ${ts.foot}" (${Math.round((footMargin72 * ts.foot) / 144 * 10) / 10} sq ft open inside).`,
        `Foot-end zone with 77" Long-Wide pads: ${footMargin77}" × ${ts.foot}" — leaves room for dry bags and jackets rather than full frames.`,
        `Adult Wide (25"×72") + Kid Short (20"×48") unlocks an extra 20" × ${Math.max(24, Math.round(ts.len - 48))}" gear pocket right next to the adult's shins.`,
        `Always keep dirty or wet hiking boots just outside the inner mesh zip under the vestibule drip line to protect tent floor coatings.`,
      ],
    },
    {
      id: "layout-fixes",
      heading: h2Set[3],
      paragraphs: [
        `If you already own ${ts.name} and your pads feel 2"–4" too wide at the feet, try a head-to-toe staggered layout with tapered mummy pads (combining 25" shoulders beside 19" ankles for ~44" uniform width). Re-staking bathtub corners outward at 45 degrees also restores 1.5"–2.5" of lost floor width.`,
        ...(seed % 2 === 0
          ? [
              `Finally, bleeding 5%–10% air pressure softens rigid pad rails so they nestle cleanly into curved corners without lifting the bathtub edge off the ground, and a 1.3-ounce universal coupler strap stops overnight pad drift.`,
            ]
          : []),
      ],
    },
  ];

  const faqs = [
    {
      question: `How wide is ${ts.name} at the head compared to the foot?`,
      answer: `${ts.name} measures ${ts.head}" (${cm(ts.head)} cm) across the head end and ${ts.foot}" (${cm(ts.foot)} cm) at the foot end, over a floor length of ${ts.len}" (${cm(ts.len)} cm). ${
        isTapered ? `That creates a ${taper}-inch taper toward the feet.` : `It has a straight, non-tapered rectangular floor.`
      }`,
    },
    {
      question: `Can I fit two 55L backpacks inside ${ts.name} alongside two sleeping pads?`,
      answer:
        footMargin72 >= 14 || ts.head - 40 >= 14
          ? `Yes—once unpacked, two 55L packs fit either along the ${footMargin72}" foot-end zone or in an open side strip if you run 20" regular pads.`
          : `With two full-length pads, emptied clothing bags and boots fit inside the ${footMargin72}" foot strip, while full 55L pack frames are better stored dry under the exterior vestibules (${profile.typicalVestibule}).`,
    },
    {
      question: `How much width do 4-inch thick pads lose inside ${ts.name}?`,
      answer: `Plan for roughly ${wallLoss4}" of total sidewall slope loss on a 4.0" thick pad, bringing effective clearance to ${usableHead4}" at the shoulders and ${usableFoot4}" at the foot.`,
    },
  ];

  const article = {
    slug: item.slug,
    type: "informational",
    cluster: item.cluster,
    title: item.title,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    amazonProductFocus: item.amazonProductFocus,
    fitSpecBadge: {
      targetTent: ts.name,
      fitClassification: isTapered ? `Tapered Blueprint (${ts.head}" → ${ts.foot}")` : `Rectangular Blueprint (${ts.head}" Uniform)`,
      floorDimensions: `${ts.head}"/${ts.foot}" × ${ts.len}" (${cm(ts.head)}/${cm(ts.foot)} × ${cm(ts.len)} cm)`,
      backpackSpaceNote: `${footMargin72}" foot room (72" pads) · ${floorSqFt} sq ft floor`,
    },
    floorDiagram: diagram,
    publishedAt: PUBLISHED_DATE,
    updatedAt: PUBLISHED_DATE,
    readTime: "5 min read",
    wordCount: 0,
    requiresImage: false,
    image: null,
    imageAlt: null,
    imageWidth: null,
    imageHeight: null,
    directAnswer,
    sections,
    faqs,
    relatedSlugs: item.relatedClusterSlugs || [],
  };

  article.wordCount = countArticleWords(article);
  article.readTime = `${Math.max(4, Math.round(article.wordCount / 220))} min read`;
  return article;
}

function rebuildArticlesIndex(plan) {
  const index = [];
  for (const item of plan) {
    if (item.status !== "completed") continue;
    const p = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (!fs.existsSync(p)) continue;
    const a = JSON.parse(fs.readFileSync(p, "utf8"));
    index.push({
      slug: a.slug,
      type: a.type,
      cluster: a.cluster,
      title: a.title,
      metaDescription: a.metaDescription,
      primaryKeyword: a.primaryKeyword,
      wordCount: a.wordCount,
      requiresImage: Boolean(a.requiresImage && a.image),
      image: a.image || null,
      imageWidth: a.imageWidth || null,
      imageHeight: a.imageHeight || null,
      imageAlt: a.imageAlt || null,
      readTime: a.readTime,
      updatedAt: a.updatedAt,
    });
  }
  fs.writeFileSync(INDEX_PATH, JSON.stringify(index), "utf8");
  return index.length;
}

async function processSelection(plan, selectedItems, usedPrompts) {
  let processed = 0;
  for (const item of selectedItems) {
    const planIdx = plan.findIndex((p) => p.slug === item.slug);
    let imageMeta = null;

    if (item.type === "transactional" && item.requiresImage === true) {
      imageMeta = await generateImageForItem(item, planIdx, usedPrompts);
      saveUsedPrompts(usedPrompts);
    }

    const article =
      item.type === "transactional"
        ? generateTransactionalArticle(item, imageMeta)
        : generateInformationalArticle(item);

    // Strict word count gates
    if (item.type === "informational" && article.wordCount < 850) {
      throw new Error(`Word count gate FAILED (${article.wordCount} < 850) for informational ${item.slug}`);
    }
    if (item.type === "transactional" && article.wordCount < 1100) {
      throw new Error(`Word count gate FAILED (${article.wordCount} < 1100) for transactional ${item.slug}`);
    }

    fs.writeFileSync(
      path.join(ARTICLES_DIR, `${item.slug}.json`),
      JSON.stringify(article),
      "utf8"
    );
    plan[planIdx].status = "completed";
    processed++;
  }

  savePlan(plan);
  const indexed = rebuildArticlesIndex(plan);
  return { processed, indexed };
}

async function main() {
  const args = process.argv.slice(2);
  const isPilot = args.includes("--pilot");
  const isAll = args.includes("--all");
  const limitIdx = args.indexOf("--limit");
  const batchIdx = args.indexOf("--batch-size");
  const limit = limitIdx >= 0 ? Number(args[limitIdx + 1]) || 25 : 25;
  const batchSize = batchIdx >= 0 ? Number(args[batchIdx + 1]) || 25 : 25;

  const plan = loadPlan();
  const usedPrompts = loadUsedPrompts();

  if (isPilot) {
    const pilotImgTrans = plan.find(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
    );
    const pilotNoImgTrans = plan.find(
      (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === false
    );
    const pilotInfo = plan.find((i) => i.status === "pending" && i.type === "informational");
    const chosen = [pilotImgTrans, pilotNoImgTrans, pilotInfo].filter(Boolean);
    const res = await processSelection(plan, chosen, usedPrompts);
    console.log(
      `STAGE 1 PILOT COMPLETE: ${res.processed} articles produced (${chosen.map((c) => c.slug).join(", ")}), ${res.indexed} total indexed.`
    );
    return;
  }

  if (isAll) {
    let batchNum = 0;
    while (true) {
      const pendingImages = plan.filter(
        (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
      );
      const pendingRest = plan.filter(
        (i) => i.status === "pending" && !(i.type === "transactional" && i.requiresImage === true)
      );
      const pending = [...pendingImages, ...pendingRest];
      if (pending.length === 0) break;

      batchNum++;
      const slice = pending.slice(0, batchSize);
      const res = await processSelection(plan, slice, usedPrompts);
      const completedTotal = plan.filter((i) => i.status === "completed").length;
      if (batchNum <= 3 || batchNum % 10 === 0 || completedTotal === plan.length) {
        console.log(
          `Batch ${batchNum}: +${res.processed} written -> ${completedTotal}/${plan.length} completed (images logged: ${usedPrompts.length}/20)`
        );
      }
    }
    console.log(`ALL BATCHES COMPLETE: ${plan.length}/${plan.length} completed.`);
    return;
  }

  // Single batch mode (--limit N, prioritizing pending requiresImage:true first)
  const pendingImages = plan.filter(
    (i) => i.status === "pending" && i.type === "transactional" && i.requiresImage === true
  );
  const pendingRest = plan.filter(
    (i) => i.status === "pending" && !(i.type === "transactional" && i.requiresImage === true)
  );
  const slice = [...pendingImages, ...pendingRest].slice(0, limit);
  if (slice.length === 0) {
    console.log("No pending items remaining in data/seo-plan.json.");
    return;
  }
  const res = await processSelection(plan, slice, usedPrompts);
  const completedTotal = plan.filter((i) => i.status === "completed").length;
  console.log(
    `BATCH COMPLETE: +${res.processed} written -> ${completedTotal}/${plan.length} completed (images logged: ${usedPrompts.length}/20)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
