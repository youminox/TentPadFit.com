export const SITE_NAME = "TentPadFit";
export const SITE_DOMAIN = "TentPadFit.com";
export const SITE_URL = "https://tentpadfit.com";
export const SITE_TAGLINE =
  "Top-Down Tent Floor & Sleeping Pad Fit Simulator — Check Wide, Double & Tapered Pad Layouts";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const INFO_PER_HUB_PAGE = 35;
export const MAX_PROJECT_IMAGES = 20;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "two-person-backpacking-tent-pad-fit",
    name: "2-Person Backpacking Tents: Dual Wide vs Regular Pad Fit",
    shortName: "2P Backpacking",
    eyebrow: "50\"–56\" Floors · 2×20\" vs 2×25\" Check",
    description:
      "Exact top-down pad compatibility for REI Half Dome SL 2+, MSR Hubba Hubba NX 2, NEMO Dagger OSMO 2P, Marmot Tungsten 2P, and Naturehike Mongar 2.",
    transactionalTarget: 115,
    informationalTarget: 170,
    imageTarget: 2,
  },
  {
    id: "ultralight-tapered-trekking-pole-tent-pads",
    name: "Ultralight Tapered & Trekking-Pole Tents: Mummy & Asymmetric Fit",
    shortName: "Tapered UL Tents",
    eyebrow: "52\" Head → 42\" Foot Taper Geometry",
    description:
      "Prevent foot-end pad overlap inside tapered ultralight floors like Big Agnes Copper Spur HV UL2, Tiger Wall UL2, NEMO Hornet OSMO 2P, Durston X-Mid 2, and Zpacks Duplex.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "double-sleeping-pads-for-couples-tents",
    name: "Double & 2-Person Sleeping Pads Fitted to Specific Tents",
    shortName: "Double Pads",
    eyebrow: "40\"–52\" Couples & Wall-to-Wall Mats",
    description:
      "Compare Exped MegaMat Duo M/LW+, Big Agnes Rapide SL Double, NEMO Quasar 3D Double, and Klymit Double V against real tent floor dimensions.",
    transactionalTarget: 105,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "three-person-tents-two-wide-or-trio-pads",
    name: "3-Person Tents: Two 25\" Wide Pads + Gear vs Three-Pad Setups",
    shortName: "3P Tent Layouts",
    eyebrow: "62\"–70\" Floors · Luxury 2P vs Tight 3P",
    description:
      "See whether two 25-inch wide pads leave room for two 55L backpacks inside Copper Spur HV UL3, MSR Mutha Hubba 3, NEMO Dagger 3P, and REI Half Dome SL 3+.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "family-4p-6p-cabin-tents-cots-airbeds",
    name: "4P, 6P & Cabin Family Tents: MegaMats, Queen Airbeds & Cot Combos",
    shortName: "4P–6P Family",
    eyebrow: "84\"–120\" Floors · Multi-Pad & Cot Math",
    description:
      "Scale floor layouts for Coleman Sundome 4P/6P, Skydome, REI Wonderland 4/6, Base Camp 6, Gazelle T4, and North Face Wawona 6 with queen mattresses and cots.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "adult-and-kid-dog-tent-pad-combinations",
    name: "Parent + Child, Toddler & Camp Dog Mixed Pad Layouts",
    shortName: "Adult + Kid / Dog",
    eyebrow: "25\" Wide + 48\"–60\" Short Pad Combos",
    description:
      "Pair adult wide pads with kids short pads and 75D puncture-resistant dog zones to maximize interior gear pockets and prevent midnight pad drift.",
    transactionalTarget: 95,
    informationalTarget: 140,
    imageTarget: 2,
  },
  {
    id: "solo-1p-bivy-tall-camper-long-wide-pads",
    name: "Solo 1P Tents & Tall Camper (6'2\"+) Long-Wide Pad Clearance",
    shortName: "1P & Tall Campers",
    eyebrow: "77\"–80\" Long-Wide · Head & Foot Wall Rub",
    description:
      "Check usable length and sloped head/foot wall clearance for 25\"×77\" Long-Wide pads inside Copper Spur UL1, Hubba NX 1, Durston X-Mid 1, and Lanshan 1.",
    transactionalTarget: 95,
    informationalTarget: 145,
    imageTarget: 2,
  },
  {
    id: "winter-4-season-high-r-value-thick-pad-fit",
    name: "4-Season & Winter Tents: Thick 3.5\"–4.5\" High R-Value Pad Geometry",
    shortName: "Winter & Thick Pads",
    eyebrow: "Bathtub Slope Loss & CCF + Air Stacking",
    description:
      "Calculate how 4-inch thick winter pads (NeoAir XTherm NXT + Z Lite Sol) reduce usable sloped wall width inside 4-season geodesic and alpine tents.",
    transactionalTarget: 95,
    informationalTarget: 145,
    imageTarget: 2,
  },
  {
    id: "car-camping-rooftop-truck-tent-mattress-fit",
    name: "Rooftop Tents, SUV/Truck Bed Tents & Self-Inflating Foam Mats",
    shortName: "RTT & Vehicle Tents",
    eyebrow: "Wheel-Well Cutouts & 3\"–4\" Foam Mats",
    description:
      "Fit self-inflating foam mattresses like Exped MegaMat Auto, Luno, and Deepsleep inside iKamper Skycamp, Thule Tepui, SUV cargo bays, and truck bed tents.",
    transactionalTarget: 90,
    informationalTarget: 135,
    imageTarget: 2,
  },
  {
    id: "tent-floor-plan-blueprints-backpack-gear-space",
    name: "Tent Floor Plan Reading, Taper Math & Interior Backpack Space Guides",
    shortName: "Floor Plans & Packs",
    eyebrow: "How to Read Specs · 40L–65L Pack Storage",
    description:
      "Master reading tent floor blueprints, bathtub wall deductions, remaining interior space for 40L–65L backpacks, pad coupling straps, and anti-slip floor liners.",
    transactionalTarget: 90,
    informationalTarget: 150,
    imageTarget: 2,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
