export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  fitStatus: "True Taper-Safe Fit" | "Wide Comfort Fit" | "Double Wall-to-Wall Fit" | "Essential Fit Accessory";
  padDimensions: string;
  features: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  ctaLabel: string;
  priceRange: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA / Americas / Rest of World (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  input: { asinUS?: string; asinES?: string; queryUS: string; queryES: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (input.asinES) {
      return `https://www.amazon.es/dp/${input.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(input.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (input.asinUS) {
    return `https://www.amazon.com/dp/${input.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(input.queryUS)}&tag=${AMAZON_TAG_US}`;
}

/**
 * Detects whether the user should route to Amazon.es (Spain/Europe) or Amazon.com (USA/Global).
 */
export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const SLEEPING_PAD_CATALOG: Record<string, AmazonProductRecommendation> = {
  THERMAREST_XLITE_NXT: {
    id: "thermarest-neoair-xlite-nxt",
    badge: "Best Tapered-Tent UL Pad",
    title: "Therm-a-Rest NeoAir XLite NXT Sleeping Pad (Regular / Regular Wide)",
    subtitle: "Tapered mummy silhouette (20\" or 25\" torso tapering toward the foot) with 3.0\" height and R-4.5 warmth.",
    fitStatus: "True Taper-Safe Fit",
    padDimensions: "20\"×72\" Reg (13 oz) · 25\"×72\" RW (15.5 oz) · 3.0\" Thick · R-4.5",
    features: [
      "Mummy foot taper prevents two 25-inch wide pads from overlapping in 52\"/42\" tapered 2P tents",
      "3.0-inch profile minimizes bathtub sidewall pinch compared to bulky 4.0-inch mattresses",
      "R-4.5 Triangular Core Matrix handles shoulder-season mountain nights under 16 oz",
    ],
    queryUS: "Therm-a-Rest NeoAir XLite NXT sleeping pad regular wide",
    queryES: "Therm-a-Rest NeoAir XLite NXT esterilla ultraligera",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$199 – $239",
  },
  NEMO_TENSOR_ALL_SEASON: {
    id: "nemo-tensor-all-season",
    badge: "Best Dual 25\" Wide Rectangular",
    title: "NEMO Tensor All-Season Ultralight Insulated Pad (Regular Wide / Long Wide)",
    subtitle: "Full rectangular 25\" width with R-5.4 thermal mirror baffles for 50\"–56\" symmetrical 2P & 3P floors.",
    fitStatus: "Wide Comfort Fit",
    padDimensions: "25\"×72\" RW / 25\"×76\" LW · 3.5\" Thick · R-5.4",
    features: [
      "Side-by-side 25\"+25\" = 50\" footprint drops cleanly into REI Half Dome SL 2+ and Hubba Hubba NX 2",
      "Quiet Spaceframe baffles eliminate crinkle noise and edge collapse when sleeping next to a partner",
      "40D bottom nylon resists abrasion against thin 15D–20D ultralight tent floors",
    ],
    queryUS: "NEMO Tensor All-Season Regular Wide sleeping pad",
    queryES: "NEMO Tensor All-Season colchoneta camping ancha",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$199 – $229",
  },
  BIG_AGNES_RAPIDE_SL_DOUBLE: {
    id: "big-agnes-rapide-sl-double",
    badge: "Best Backpacking Double Pad",
    title: "Big Agnes Rapide SL Insulated Double Sleeping Pad (40\" or 50\" Wide)",
    subtitle: "Dedicated 2-person backcountry pad engineered to eliminate the cold center gap in 2P tents.",
    fitStatus: "Double Wall-to-Wall Fit",
    padDimensions: "40\"×72\" (Regular Double) or 50\"×78\" (Tent Floor Wide) · 3.5\" Thick · R-4.8",
    features: [
      "40-inch model fits narrow tapered 42\"-foot tents like Copper Spur HV UL2 without pushing walls",
      "Raised 4.25\" outer perimeter rails cradle couples toward center rather than into wet mesh walls",
      "Dual high-volume valves inflate fast with included Pumphouse sack",
    ],
    queryUS: "Big Agnes Rapide SL Insulated Double sleeping pad",
    queryES: "Big Agnes Rapide SL Double colchoneta doble trekking",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$269 – $329",
  },
  EXPED_MEGAMAT_DUO: {
    id: "exped-megamat-duo-10",
    badge: "Best Car-Camping & 4P–6P Double",
    title: "Exped MegaMat Duo 10 Self-Inflating Foam Mattress (M 41\" / LW+ 52\")",
    subtitle: "3.9-inch open-cell foam comfort with vertical sidewalls that fit edge-to-edge in 3P, 4P, and SUV setups.",
    fitStatus: "Double Wall-to-Wall Fit",
    padDimensions: "40.9\"×72\" (M) or 52\"×77.6\" (LW+) · 3.9\" Thick · R-8.1",
    features: [
      "Medium 41\"×72\" width fits inside larger 2P+ tents while LW+ 52\"×77.6\" anchors 4P–6P family tents",
      "Vertical 3D sidewalls prevent edge drop-off and maximize usable sleeping width across the entire floor",
      "R-8.1 insulation eliminates ground cold during four-season car camping and rooftop tent trips",
    ],
    queryUS: "Exped MegaMat Duo 10 sleeping mat",
    queryES: "Exped MegaMat Duo 10 colchoneta autoinflable doble",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$349 – $419",
  },
  SEA_TO_SUMMIT_ETHER_LIGHT_XT: {
    id: "sea-to-summit-ether-light-xt",
    badge: "Best 4-Inch Side Sleeper Pad",
    title: "Sea to Summit Ether Light XT Insulated (Regular Wide / Long Wide)",
    subtitle: "4-inch Air Sprung Cell thickness built for side sleepers in steeper-walled 2P and 3P tents.",
    fitStatus: "Wide Comfort Fit",
    padDimensions: "25\"×72\" RW / 25\"×78\" LW · 4.0\" Thick · R-3.2",
    features: [
      "4.0-inch plush depth prevents hip bottom-out—account for ~2\" of sloped-wall width deduction at top",
      "Available in both tapered mummy and rectangular profiles to match your tent's foot width",
      "PillowLock patches keep camp pillows anchored instead of sliding into the head-wall mesh",
    ],
    queryUS: "Sea to Summit Ether Light XT Insulated Rectangular Wide sleeping pad",
    queryES: "Sea to Summit Ether Light XT Insulated colchoneta",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$189 – $229",
  },
  KLYMIT_DOUBLE_V: {
    id: "klymit-double-v",
    badge: "Best Budget 2-Person Pad",
    title: "Klymit Double V Sleeping Pad (47\" × 74\")",
    subtitle: "Affordable 47-inch wide two-person pad sized for rectangular 50\"–56\" 2P and 3P tents.",
    fitStatus: "Double Wall-to-Wall Fit",
    padDimensions: "47\"×74\" · 3.0\" Thick · 75D Tough Polyester",
    features: [
      "75D ripstop polyester shell handles family campers, kids, and camp dogs far better than 20D UL mats",
      "47-inch width drops cleanly inside 50\"–54\" rectangular tents without squeezing dome poles",
      "V-chamber baffles limit motion transfer when one sleeper shifts overnight",
    ],
    queryUS: "Klymit Double V sleeping pad 2 person",
    queryES: "Klymit Double V colchoneta doble camping",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$119 – $169",
  },
  THERMAREST_XTHERM_NXT: {
    id: "thermarest-neoair-xtherm-nxt",
    badge: "Best Winter 4-Season R-7.3 Pad",
    title: "Therm-a-Rest NeoAir XTherm NXT MAX (Regular Wide / Large)",
    subtitle: "Expedition R-7.3 warmth in a 3.0-inch profile that preserves usable width inside sloped 4-season tents.",
    fitStatus: "True Taper-Safe Fit",
    padDimensions: "25\"×72\" RW / 25\"×77\" L · 3.0\" Thick · R-7.3",
    features: [
      "70D bottom nylon resists frozen alpine terrain and stacks cleanly atop closed-cell foam pads",
      "3.0-inch height avoids stealing precious lateral space inside steep A-frame and dome winter tents",
      "Available in tapered mummy (XTherm NXT) and rectangular MAX cuts to fit narrow alpine floors",
    ],
    queryUS: "Therm-a-Rest NeoAir XTherm NXT MAX sleeping pad",
    queryES: "Therm-a-Rest NeoAir XTherm NXT esterilla invierno",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$239 – $279",
  },
  THERMAREST_PROLITE_SHORT_KIDS: {
    id: "thermarest-prolite-short-kids",
    badge: "Best Kids / Short + Dog-Safe Pad",
    title: "Therm-a-Rest Trail Scout / ProLite Self-Inflating Short & Regular Pad",
    subtitle: "Compact 47\"–66\" self-inflating foam pad ideal for adult + child layouts that preserve backpack storage.",
    fitStatus: "True Taper-Safe Fit",
    padDimensions: "20\"×47\"–66\" · 1.0\"–1.5\" Thick · Durable Polyester",
    features: [
      "Short 47\"–60\" length frees up 24\"–36\" of dead-flat tent floor at the foot end for two 55L backpacks",
      "Low 1.0\"–1.5\" profile eliminates bathtub wall pinch in small 2P and 3P family backpacking tents",
      "Tough self-inflating foam core resists sudden deflation if a child bounces or a camp dog steps aboard",
    ],
    queryUS: "Therm-a-Rest Trail Scout self inflating camping pad small regular",
    queryES: "Therm-a-Rest Trail Scout esterilla autoinflable camping",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$54 – $99",
  },
  EXPED_PAD_COUPLER_KIT: {
    id: "exped-universal-pad-coupler-kit",
    badge: "Best Anti-Gap Pad Coupler",
    title: "Exped Universal Mat Coupler Kit & Non-Slip Tent Floor Straps",
    subtitle: "Lightweight webbing straps that lock two 20\" or 25\" pads together so they never separate overnight.",
    fitStatus: "Essential Fit Accessory",
    padDimensions: "Fits 2 × 20\"–26\" Pads (up to 4.0\" thick) · 1.3 oz",
    features: [
      "Eliminates the cold midnight gap between side-by-side pads on slick 15D–30D silnylon tent floors",
      "Adjusts cleanly around mismatched combos like 1 × 25\" Adult Wide + 1 × 20\" Kids Regular pad",
      "Weighs just 1.3 oz and packs flat inside any sleeping pad stuff sack",
    ],
    queryUS: "sleeping pad coupler straps two pads together camping",
    queryES: "correas union esterillas camping acoplador doble",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$15 – $28",
  },
  LUNO_AIR_MATTRESS_VEHICLE: {
    id: "luno-suv-truck-camping-mattress",
    badge: "Best SUV / Truck Wheel-Well Fit",
    title: "Self-Inflating Contoured SUV & Truck Bed Camping Mattress (Wheel-Well Cutout)",
    subtitle: "Contoured foam-air vehicle mattress cut around rear wheel arches with dual-chamber firmness.",
    fitStatus: "Double Wall-to-Wall Fit",
    padDimensions: "42\"–55\" Contoured Width × 72\"–75\" Length · 3.5\"–4.5\" Thick",
    features: [
      "Tapered wheel-well cutouts fit cleanly inside Subaru Outback, Toyota 4Runner, RAV4, and 5.5-ft truck beds",
      "Dual-zone chambers let solo campers fold one side flat for coolers and duffel storage",
      "Heavy-duty 300D Oxford bottom shrugs off metal tie-down anchors and tailgate hinges",
    ],
    queryUS: "SUV camping mattress contoured wheel well self inflating",
    queryES: "colchon camping SUV maletero autoinflable",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$179 – $329",
  },
};

export function getClusterAmazonProduct(clusterId: string): AmazonProductRecommendation {
  const map: Record<string, AmazonProductRecommendation> = {
    "two-person-backpacking-tent-pad-fit": SLEEPING_PAD_CATALOG.NEMO_TENSOR_ALL_SEASON,
    "ultralight-tapered-trekking-pole-tent-pads": SLEEPING_PAD_CATALOG.THERMAREST_XLITE_NXT,
    "double-sleeping-pads-for-couples-tents": SLEEPING_PAD_CATALOG.BIG_AGNES_RAPIDE_SL_DOUBLE,
    "three-person-tents-two-wide-or-trio-pads": SLEEPING_PAD_CATALOG.SEA_TO_SUMMIT_ETHER_LIGHT_XT,
    "family-4p-6p-cabin-tents-cots-airbeds": SLEEPING_PAD_CATALOG.EXPED_MEGAMAT_DUO,
    "adult-and-kid-dog-tent-pad-combinations": SLEEPING_PAD_CATALOG.THERMAREST_PROLITE_SHORT_KIDS,
    "solo-1p-bivy-tall-camper-long-wide-pads": SLEEPING_PAD_CATALOG.THERMAREST_XLITE_NXT,
    "winter-4-season-high-r-value-thick-pad-fit": SLEEPING_PAD_CATALOG.THERMAREST_XTHERM_NXT,
    "car-camping-rooftop-truck-tent-mattress-fit": SLEEPING_PAD_CATALOG.LUNO_AIR_MATTRESS_VEHICLE,
    "tent-floor-plan-blueprints-backpack-gear-space": SLEEPING_PAD_CATALOG.EXPED_PAD_COUPLER_KIT,
  };
  return map[clusterId] || SLEEPING_PAD_CATALOG.NEMO_TENSOR_ALL_SEASON;
}
