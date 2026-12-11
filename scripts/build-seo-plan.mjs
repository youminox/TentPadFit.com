#!/usr/bin/env node
/**
 * Deterministic 2,500-URL Semantic SEO Plan Builder for TentPadFit.com
 * - Exact counts: 1,000 transactional + 1,500 informational = 2,500 URLs
 * - Strict image cap: EXACTLY 20 flagship transactional articles (2 per cluster) have requiresImage: true
 * - Remaining 980 transactional + 1,500 informational have requiresImage: false & uniqueVisualBrief: null
 * - Zero duplicate slugs/keywords/titles/metaDescriptions, zero SERP overlap, 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");
fs.mkdirSync(DATA_DIR, { recursive: true });

// 20 Flagship Transactional Articles (2 per cluster) — ONLY items with requiresImage: true
const FLAGSHIP_IMAGE_ITEMS = [
  // Cluster 1: two-person-backpacking-tent-pad-fit
  {
    cluster: "two-person-backpacking-tent-pad-fit",
    slug: "best-sleeping-pads-rei-half-dome-sl-2-plus-two-wide-fit",
    primaryKeyword: "best sleeping pads for rei half dome sl 2 plus two wide",
    title: "Best Sleeping Pads for REI Half Dome SL 2+ (Two 25\" Wide Fit)",
    metaDescription: "Compare two 25-inch wide rectangular sleeping pads inside the 56x92 inch REI Half Dome SL 2+ floor with real side clearance and foot-end backpack room.",
    amazonProductFocus: "NEMO Tensor All-Season RW, Big Agnes Rapide SL Wide & Therm-a-Rest XLite NXT RW",
    uniqueVisualBrief: "Two 25-inch wide rectangular baffled sleeping pads lying neatly side by side inside the open rectangular 56-inch floor of a green-and-slate 2-person backpacking tent in a pine meadow",
    secondaryKeywords: ["rei half dome sl 2 plus pad fit", "two 25 inch wide pads 56 inch floor", "side by side backpacking pads 2p", "half dome 2 plus interior gear room"],
    tentSpec: { name: "REI Co-op Half Dome SL 2+", head: 56, foot: 56, len: 92 },
  },
  {
    cluster: "two-person-backpacking-tent-pad-fit",
    slug: "best-side-by-side-pads-msr-hubba-hubba-nx-2-floor",
    primaryKeyword: "best side by side sleeping pads for msr hubba hubba nx 2",
    title: "Best Side-by-Side Sleeping Pads for MSR Hubba Hubba NX 2",
    metaDescription: "Test two 20-inch regular vs two 25-inch wide pads inside the symmetrical 50x84 inch MSR Hubba Hubba NX 2 floor with foot-end backpack clearance.",
    amazonProductFocus: "Therm-a-Rest NeoAir XLite NXT, NEMO Tensor RW & Sea to Summit Ether Light XT",
    uniqueVisualBrief: "Two ultralight inflatable sleeping pads arranged neatly side by side inside an open gray-and-red symmetrical 2-person dome tent with two trekking packs tucked along the foot edge",
    secondaryKeywords: ["msr hubba hubba nx 2 sleeping pad size", "50 inch wide tent two wide pads", "hubba hubba 84 inch floor length", "two 20 inch pads hubba hubba"],
    tentSpec: { name: "MSR Hubba Hubba NX 2", head: 50, foot: 50, len: 84 },
  },
  // Cluster 2: ultralight-tapered-trekking-pole-tent-pads
  {
    cluster: "ultralight-tapered-trekking-pole-tent-pads",
    slug: "best-tapered-mummy-pads-big-agnes-copper-spur-hv-ul2",
    primaryKeyword: "best tapered mummy sleeping pads big agnes copper spur hv ul2",
    title: "Best Tapered Mummy Pads for Big Agnes Copper Spur HV UL2",
    metaDescription: "Stop foot-end pad overlap in the 52 to 42 inch tapered Copper Spur HV UL2 floor. Compare top 25-inch tapered mummy pads vs rectangular pad fit.",
    amazonProductFocus: "Therm-a-Rest NeoAir XLite NXT RW Mummy, Exped Ultra 3R Mummy & Sea to Summit Mummy",
    uniqueVisualBrief: "Two tapered mummy-shaped inflatable sleeping pads fitting cleanly without overlap inside the trapezoidal foot-tapered bathtub floor of an orange-copper ultralight 2-person tent at alpine sunset",
    secondaryKeywords: ["copper spur hv ul2 two wide pads", "52 to 42 inch tapered tent pad fit", "mummy vs rectangular pad copper spur", "copper spur ul2 foot width overlap"],
    tentSpec: { name: "Big Agnes Copper Spur HV UL2", head: 52, foot: 42, len: 88 },
  },
  {
    cluster: "ultralight-tapered-trekking-pole-tent-pads",
    slug: "best-ultralight-sleeping-pads-durston-x-mid-2-inner",
    primaryKeyword: "best ultralight sleeping pads for durston x mid 2",
    title: "Best Ultralight Sleeping Pads for Durston X-Mid 2 Inner Floor",
    metaDescription: "Compare dual 25-inch wide and long-wide ultralight pads inside the 52x92 inch non-tapered Durston X-Mid 2 trekking-pole mesh inner.",
    amazonProductFocus: "NEMO Tensor Ultralight Insulated RW, Therm-a-Rest XLite NXT LW & Exped Ultra 5R",
    uniqueVisualBrief: "Two ultralight sleeping pads laid parallel inside the geometric mesh inner bathtub floor of a sage-gray trekking-pole tent pitched in a high alpine meadow with trekking poles visible",
    secondaryKeywords: ["durston x mid 2 two wide pads", "x mid 2 52 inch floor sleeping pads", "trekking pole tent pad fit", "x mid 2 long wide 77 inch pad"],
    tentSpec: { name: "Durston X-Mid 2", head: 52, foot: 52, len: 92 },
  },
  // Cluster 3: double-sleeping-pads-for-couples-tents
  {
    cluster: "double-sleeping-pads-for-couples-tents",
    slug: "best-double-sleeping-pads-two-person-backpacking-tents",
    primaryKeyword: "best double sleeping pads for 2 person backpacking tents",
    title: "Best Double Sleeping Pads for 2-Person Backpacking Tents",
    metaDescription: "Compare 40-inch, 47-inch, and 50-inch two-person backpacking sleeping pads against tapered and rectangular 2P tent floors to eliminate the cold center gap.",
    amazonProductFocus: "Big Agnes Rapide SL Double, NEMO Quasar 3D Double & Exped Ultra 3R Duo",
    uniqueVisualBrief: "Wide insulated two-person quilted camping sleeping pad filling an open 2-person backpacking tent floor wall to wall with a lightweight double quilt draped neatly across the foot",
    secondaryKeywords: ["40 inch double pad tapered 2p tent", "big agnes rapide sl double fit", "couples backpacking double pad width", "double sleeping pad vs two singles"],
    tentSpec: { name: "Standard 2P Backpacking Floor (50\"×86\")", head: 50, foot: 44, len: 86 },
  },
  {
    cluster: "double-sleeping-pads-for-couples-tents",
    slug: "exped-megamat-duo-medium-vs-lw-plus-tent-fit-review",
    primaryKeyword: "exped megamat duo medium vs lw plus tent floor fit",
    title: "Exped MegaMat Duo Medium (41\") vs LW+ (52\"): Tent Fit Review",
    metaDescription: "Exact tent-by-tent fit breakdown comparing the 40.9x72 inch Exped MegaMat Duo M against the 52x77.6 inch LW+ across 2P, 3P, 4P, and rooftop tents.",
    amazonProductFocus: "Exped MegaMat Duo 10 Medium & Exped MegaMat Duo 10 LW+",
    uniqueVisualBrief: "Thick emerald-green self-inflating double foam mattress with flat vertical 3D sidewalls resting neatly inside the dark bathtub floor of a spacious family dome tent in morning woodland light",
    secondaryKeywords: ["exped megamat duo medium tent size", "exped megamat duo lw plus dimensions", "52 inch megamat duo 3p tent", "megamat duo wall squeeze check"],
    tentSpec: { name: "3P / 4P Tent Floor (68\"×90\")", head: 68, foot: 68, len: 90 },
  },
  // Cluster 4: three-person-tents-two-wide-or-trio-pads
  {
    cluster: "three-person-tents-two-wide-or-trio-pads",
    slug: "best-two-wide-sleeping-pads-big-agnes-copper-spur-hv-ul3",
    primaryKeyword: "best two wide sleeping pads big agnes copper spur hv ul3",
    title: "Best Two 25\" Wide Pads for Big Agnes Copper Spur HV UL3",
    metaDescription: "See how two 25-inch wide pads fit inside the 70 to 62 inch Copper Spur HV UL3 floor while leaving a 12 to 20 inch interior corridor for two 55L backpacks.",
    amazonProductFocus: "NEMO Tensor All-Season RW, Big Agnes Rapide SL Wide & Sea to Summit Ether Light XT",
    uniqueVisualBrief: "Two 25-inch wide insulated sleeping pads positioned inside a generous 3-person backpacking tent floor with a clear side corridor holding two neat 55-liter backpacks and dry bags",
    secondaryKeywords: ["copper spur hv ul3 two wide pads", "70 to 62 inch 3p tent gear space", "3 person tent for two backpackers", "copper spur ul3 interior pack storage"],
    tentSpec: { name: "Big Agnes Copper Spur HV UL3", head: 70, foot: 62, len: 90 },
  },
  {
    cluster: "three-person-tents-two-wide-or-trio-pads",
    slug: "best-three-sleeping-pad-combinations-nemo-dagger-osmo-3p",
    primaryKeyword: "best three sleeping pad combinations nemo dagger osmo 3p",
    title: "Best 3-Sleeping-Pad Combos for NEMO Dagger OSMO 3P (70\"×90\")",
    metaDescription: "Compare 3x20 inch regular pads vs 2x25 wide + 1x20 kid pad inside the square-cut 70x90 inch NEMO Dagger OSMO 3P floor without wall compression.",
    amazonProductFocus: "NEMO Tensor Trail Regular, Therm-a-Rest XLite NXT Regular & Exped Coupler Straps",
    uniqueVisualBrief: "Three 20-inch wide backpacking sleeping pads aligned cleanly edge to edge across the 70-inch rectangular floor of an open 3-person expedition tent overlooking misty pine trees",
    secondaryKeywords: ["nemo dagger osmo 3p three pads", "70 inch tent three sleeping pads", "two 25 wide plus one 20 regular", "dagger 3p floor plan dimensions"],
    tentSpec: { name: "NEMO Dagger OSMO 3P", head: 70, foot: 70, len: 90 },
  },
  // Cluster 5: family-4p-6p-cabin-tents-cots-airbeds
  {
    cluster: "family-4p-6p-cabin-tents-cots-airbeds",
    slug: "best-camping-mattresses-coleman-sundome-4-person-tent",
    primaryKeyword: "best camping mattresses for coleman sundome 4 person tent",
    title: "Best Camping Mattresses & Pads for Coleman Sundome 4P Tent",
    metaDescription: "Test queen airbeds, dual MegaMat Duo pads, and 4x25 wide pad layouts inside the 9x7 foot (108x84 inch) Coleman Sundome 4-person tent floor.",
    amazonProductFocus: "Exped MegaMat Duo M, Klymit Double V & Self-Inflating 4-Inch Family Pads",
    uniqueVisualBrief: "Family dome tent interior showing two wide plush self-inflating foam camping mattresses arranged across a dark polyethylene floor with canvas duffel bags neatly parked along the side",
    secondaryKeywords: ["coleman sundome 4 person mattress size", "queen air mattress inside 9x7 tent", "coleman sundome 4p floor layout", "4 person dome tent pad combinations"],
    tentSpec: { name: "Coleman Sundome 4-Person", head: 108, foot: 108, len: 84 },
  },
  {
    cluster: "family-4p-6p-cabin-tents-cots-airbeds",
    slug: "best-pads-and-cots-gazelle-t4-hub-tent-94x94-floor",
    primaryKeyword: "best sleeping pads and cots for gazelle t4 hub tent",
    title: "Best Sleeping Pads & Cots for Gazelle T4 Hub Tent (94\"×94\")",
    metaDescription: "Maximize the vertical-wall 94x94 inch Gazelle T4 floor with Exped MegaMat Duo LW+, single cots, and family pad combos leaving a clear center aisle.",
    amazonProductFocus: "Exped MegaMat Duo LW+, Coleman Trailhead Cot & Hest Foamy Wide Camp Pad",
    uniqueVisualBrief: "Spacious burnt-orange hub camping tent with steep vertical walls showing a thick double self-inflating mattress beside a low-profile camping cot and clear center walkway on a flat square floor",
    secondaryKeywords: ["gazelle t4 mattress fit 94x94", "exped megamat duo lw plus gazelle t4", "two cots inside gazelle t4 hub", "gazelle t4 family sleeping layout"],
    tentSpec: { name: "Gazelle T4 Hub Tent", head: 94, foot: 94, len: 94 },
  },
  // Cluster 6: adult-and-kid-dog-tent-pad-combinations
  {
    cluster: "adult-and-kid-dog-tent-pad-combinations",
    slug: "best-adult-and-kid-sleeping-pad-combos-3-person-tents",
    primaryKeyword: "best adult and kid sleeping pad combos for 3 person tents",
    title: "Best Adult & Kid Sleeping Pad Combos for 2P & 3P Tents",
    metaDescription: "Pair 25-inch adult wide pads with 48 to 60 inch child short pads to prevent pad drift and open a dry interior floor corner for family backpacks.",
    amazonProductFocus: "Therm-a-Rest Trail Scout Small, Big Agnes Rapide SL Wide & Exped Mat Coupler",
    uniqueVisualBrief: "Full-length 25-inch adult sleeping pad coupled alongside a shorter 48-inch child sleeping pad inside a sunlit 3-person tent floor with a family backpack resting neatly in the open corner below the shorter pad",
    secondaryKeywords: ["adult wide plus kid short sleeping pad", "family backpacking pad combinations", "toddler camping pad inside 3p tent", "short sleeping pad backpack storage"],
    tentSpec: { name: "3P Family Tent (68\"×88\")", head: 68, foot: 64, len: 88 },
  },
  {
    cluster: "adult-and-kid-dog-tent-pad-combinations",
    slug: "best-puncture-resistant-sleeping-pads-tent-camping-with-dogs",
    primaryKeyword: "best puncture resistant sleeping pads tent camping with dogs",
    title: "Best Puncture-Resistant Sleeping Pads for Camping With Dogs",
    metaDescription: "Compare 75D polyester air pads, self-inflating foam mats, and closed-cell pads plus dog bed floor placement inside 2P+ and 3P tents.",
    amazonProductFocus: "Klymit Insulated Static V 75D, Therm-a-Rest Trail Pro & Ruffwear Highlands Dog Pad",
    uniqueVisualBrief: "Rugged 75-denier olive camping sleeping pad positioned beside a compact quilted foldable dog bed inside the foot corner of an open 3-person forest campsite tent",
    secondaryKeywords: ["dog proof sleeping pad 75d nylon", "where does dog sleep in 2p tent", "closed cell foam pad dog nails", "3p tent two pads plus dog bed"],
    tentSpec: { name: "3P Tent + Dog Corner (66\"×90\")", head: 66, foot: 62, len: 90 },
  },
  // Cluster 7: solo-1p-bivy-tall-camper-long-wide-pads
  {
    cluster: "solo-1p-bivy-tall-camper-long-wide-pads",
    slug: "best-long-wide-sleeping-pads-tall-campers-solo-1p-tents",
    primaryKeyword: "best long wide sleeping pads for tall campers in 1p tents",
    title: "Best Long-Wide Pads (25\"×77\") for Tall Campers in 1P Tents",
    metaDescription: "Avoid wet sleeping bag footboxes on sloped solo walls. Compare 77 to 78 inch long-wide pads inside Copper Spur UL1, X-Mid 1, and Hubba NX 1.",
    amazonProductFocus: "Therm-a-Rest NeoAir XLite NXT Large, NEMO Tensor LW & Sea to Summit Ether Light XT LW",
    uniqueVisualBrief: "Single 25-by-77 inch long-wide insulated sleeping pad centered inside a solo 1-person ultralight tent bathtub floor showing clean clearance from the sloped head and foot mesh panels",
    secondaryKeywords: ["77 inch long wide pad 1p tent", "tall camper 6 foot 4 solo tent", "sleeping bag footbox wall rub", "3 inch vs 4 inch pad tall hiker"],
    tentSpec: { name: "Big Agnes Copper Spur HV UL1", head: 38, foot: 28, len: 88 },
  },
  {
    cluster: "solo-1p-bivy-tall-camper-long-wide-pads",
    slug: "best-sleeping-pads-durston-x-mid-1-solo-inner-floor",
    primaryKeyword: "best sleeping pads for durston x mid 1 solo tent",
    title: "Best Sleeping Pads for Durston X-Mid 1 Solo Floor (32\"×90\")",
    metaDescription: "Compare 20-inch regular vs 25-inch wide and 77-inch long-wide pads inside the 32x90 inch Durston X-Mid 1 inner with interior side-strip gear math.",
    amazonProductFocus: "Therm-a-Rest NeoAir XLite NXT RW, NEMO Tensor All-Season RW & Exped Ultra 3R MW",
    uniqueVisualBrief: "Single wide ultralight sleeping pad positioned inside the narrow 32-inch geometric mesh inner of a solo trekking-pole tent with a dry pack and trail runners under the spacious open vestibule",
    secondaryKeywords: ["durston x mid 1 wide pad fit", "32 inch floor 25 inch wide pad", "x mid 1 90 inch floor tall campers", "solo trekking pole tent pad clearance"],
    tentSpec: { name: "Durston X-Mid 1", head: 32, foot: 32, len: 90 },
  },
  // Cluster 8: winter-4-season-high-r-value-thick-pad-fit
  {
    cluster: "winter-4-season-high-r-value-thick-pad-fit",
    slug: "best-4-season-high-r-value-pad-stacks-winter-mountaineering-tents",
    primaryKeyword: "best 4 season high r value pad stacks winter tents",
    title: "Best 4-Season High R-Value Pad Stacks for Winter Tents",
    metaDescription: "Compare NeoAir XTherm NXT + Z Lite Sol CCF stacking geometry inside sloped 4-season mountaineering tents without losing lateral floor width.",
    amazonProductFocus: "Therm-a-Rest NeoAir XTherm NXT, Z Lite Sol CCF & Exped Dura 8R Winter Pad",
    uniqueVisualBrief: "Accordion-folded yellow closed-cell foam pad stacked neatly beneath a slate-gray 4-season insulated winter air mattress inside a bright orange expedition dome tent pitched on alpine snow",
    secondaryKeywords: ["winter tent pad stack r value", "neoair xtherm nxt plus z lite sol", "4 season tent floor width thick pad", "exped dura 8r winter mountaineering"],
    tentSpec: { name: "Hilleberg Jannu 2 (4-Season)", head: 51, foot: 43, len: 92 },
  },
  {
    cluster: "winter-4-season-high-r-value-thick-pad-fit",
    slug: "best-thick-4-inch-side-sleeper-pads-sloped-wall-tents",
    primaryKeyword: "best thick 4 inch side sleeper pads for sloped wall tents",
    title: "Best 4-Inch Side-Sleeper Pads for Sloped-Wall Tents",
    metaDescription: "How 4-inch plush pads like Sea to Summit Ether Light XT and Big Agnes Rapide SL compress against sloped tent walls—and which cuts keep full comfort.",
    amazonProductFocus: "Sea to Summit Ether Light XT Insulated, Big Agnes Rapide SL & Exped Ultra 5R",
    uniqueVisualBrief: "Close-up editorial view inside a pitched backcountry tent showing two thick 4-inch quilted air sleeping pads sitting flush along the angled bathtub floor edge with crisp daylight illumination",
    secondaryKeywords: ["4 inch thick sleeping pad tent wall", "side sleeper pad sloped wall clearance", "ether light xt vs rapide sl width", "bathtub floor height loss 4 inch pad"],
    tentSpec: { name: "Sloped 2P Dome Tent (52\"×86\")", head: 52, foot: 46, len: 86 },
  },
  // Cluster 9: car-camping-rooftop-truck-tent-mattress-fit
  {
    cluster: "car-camping-rooftop-truck-tent-mattress-fit",
    slug: "best-self-inflating-mattresses-suv-and-crossover-cargo-camping",
    primaryKeyword: "best self inflating mattresses for suv cargo camping",
    title: "Best Self-Inflating Mattresses for SUV & Crossover Camping",
    metaDescription: "Compare contoured wheel-well SUV mattresses (Exped MegaMat Auto, Luno, Deepsleep) fitted to Subaru Outback, Toyota 4Runner, and RAV4 cargo floors.",
    amazonProductFocus: "Exped MegaMat Auto, Contoured Wheel-Well SUV Mattress & Deepsleep Solo/Duo",
    uniqueVisualBrief: "Contoured self-inflating foam camping mattress shaped cleanly around rear wheel wells inside the open hatchback cargo bay of an overland SUV overlooking a calm mountain lake at sunrise",
    secondaryKeywords: ["suv camping mattress wheel well cutout", "exped megamat auto cargo dimensions", "subaru outback sleeping pad width", "4runner two person suv mattress"],
    tentSpec: { name: "Midsize SUV Cargo Bay (52\"/42\" × 75\")", head: 52, foot: 42, len: 75 },
  },
  {
    cluster: "car-camping-rooftop-truck-tent-mattress-fit",
    slug: "best-replacement-foam-air-mattresses-hard-shell-rooftop-tents",
    primaryKeyword: "best replacement mattresses for hard shell rooftop tents",
    title: "Best Replacement Foam-Air Mattresses for Rooftop Tents (RTT)",
    metaDescription: "Upgrade thin stock rooftop tent pads with low-profile 2.5 to 3.9 inch self-inflating mats sized for iKamper Skycamp, Thule Tepui, and Roofnest shells.",
    amazonProductFocus: "Exped MegaMat Duo LW+, Hest Dually & Low-Profile RTT Self-Inflating Pads",
    uniqueVisualBrief: "Hard-shell rooftop tent opened atop an overland vehicle in a sunlit red-rock desert canyon revealing a tailored dark-charcoal self-inflating foam mattress fitting cleanly inside the aluminum frame",
    secondaryKeywords: ["ikamper skycamp mattress upgrade", "rooftop tent replacement mattress thickness", "thule tepui 56x96 pad fit", "hard shell rtt closeable mattress"],
    tentSpec: { name: "Thule Tepui / RTT Platform (56\"×96\")", head: 56, foot: 56, len: 96 },
  },
  // Cluster 10: tent-floor-plan-blueprints-backpack-gear-space
  {
    cluster: "tent-floor-plan-blueprints-backpack-gear-space",
    slug: "best-sleeping-pad-coupling-straps-and-sheets-side-by-side-pads",
    primaryKeyword: "best sleeping pad coupling straps and sheets for two pads",
    title: "Best Sleeping Pad Coupling Straps & Sheets for Side-by-Side Pads",
    metaDescription: "Lock two 20-inch or 25-inch sleeping pads tightly together inside slippery silnylon tents. Compare ultralight coupler straps vs fitted double pad sheets.",
    amazonProductFocus: "Exped Universal Mat Coupler Kit, Zenbivy Double Sheet & Therm-a-Rest Synergy Coupler",
    uniqueVisualBrief: "Two side-by-side inflatable sleeping pads joined securely together with flat minimalist black webbing coupler straps on a clean nylon tent floor illuminated by soft golden morning light",
    secondaryKeywords: ["sleeping pad coupler straps two wide pads", "stop sleeping pads sliding apart tent", "double sleeping pad fitted sheet", "adult plus kid pad coupling straps"],
    tentSpec: { name: "2P Silnylon Floor (52\"×88\")", head: 52, foot: 50, len: 88 },
  },
  {
    cluster: "tent-floor-plan-blueprints-backpack-gear-space",
    slug: "best-non-slip-tent-floor-liners-and-pad-protection-mats",
    primaryKeyword: "best non slip tent floor liners and sleeping pad mats",
    title: "Best Non-Slip Tent Floor Liners & Under-Pad Protection Mats",
    metaDescription: "Stop midnight pad sliding on sloped 15D–30D tent floors while protecting air mattresses from pine needles and dog claws with thin 1/8-inch EVA mats.",
    amazonProductFocus: "Gossamer Gear Thinlight 1/8\" EVA Pad, Ultralight Non-Slip Tent Liner & Seam Grip Dots",
    uniqueVisualBrief: "Thin charcoal closed-cell EVA protective liner laid flat beneath two inflatable sleeping pads inside a modern backcountry tent floor keeping everything anchored smoothly on slight terrain",
    secondaryKeywords: ["stop sleeping pad sliding in tent", "1/8 inch eva foam tent floor liner", "ultralight pad protection mat", "silnylon tent floor grip liner"],
    tentSpec: { name: "Ultralight 2P Floor (50\"×86\")", head: 50, foot: 44, len: 86 },
  },
];

// =========================================================================
// CLUSTER MATRICES (Guarantees 100% unique 1-to-1 Tent × Pad/Floor-Plan Intent)
// =========================================================================
const CLUSTER_CONFIGS = [
  {
    id: "two-person-backpacking-tent-pad-fit",
    transTarget: 115,
    infoTarget: 170,
    tents: [
      { slug: "rei-half-dome-sl-2-plus", name: "REI Half Dome SL 2+", head: 56, foot: 56, len: 92 },
      { slug: "msr-hubba-hubba-nx-2", name: "MSR Hubba Hubba NX 2", head: 50, foot: 50, len: 84 },
      { slug: "nemo-dagger-osmo-2p", name: "NEMO Dagger OSMO 2P", head: 50, foot: 50, len: 90 },
      { slug: "marmot-tungsten-2p", name: "Marmot Tungsten 2P", head: 54, foot: 46, len: 88 },
      { slug: "naturehike-mongar-2", name: "Naturehike Mongar 2", head: 53.1, foot: 53.1, len: 82.7 },
      { slug: "big-agnes-blacktail-2", name: "Big Agnes Blacktail 2", head: 52, foot: 52, len: 90 },
      { slug: "kelty-late-start-2", name: "Kelty Late Start 2", head: 54, foot: 44.5, len: 85.5 },
      { slug: "msr-elixir-2", name: "MSR Elixir 2", head: 50, foot: 50, len: 84 },
      { slug: "alps-mountaineering-lynx-2", name: "ALPS Mountaineering Lynx 2", head: 60, foot: 60, len: 90 },
      { slug: "north-face-stormbreak-2", name: "North Face Stormbreak 2", head: 50, foot: 50, len: 87 },
      { slug: "rei-trailmade-2", name: "REI Trailmade 2", head: 52, foot: 52, len: 88 },
      { slug: "marmot-limelight-2p", name: "Marmot Limelight 2P", head: 54, foot: 54, len: 88 },
      { slug: "nemo-aurora-2p", name: "NEMO Aurora 2P", head: 54, foot: 54, len: 88 },
      { slug: "sea-to-summit-telos-tr2", name: "Sea to Summit Telos TR2", head: 53, foot: 43, len: 84.5 },
      { slug: "big-agnes-salt-creek-sl2", name: "Big Agnes Salt Creek SL2", head: 52, foot: 52, len: 84 },
      { slug: "mountain-hardwear-mineral-king-2", name: "Mountain Hardwear Mineral King 2", head: 54, foot: 54, len: 88 },
      { slug: "kelty-dirt-motel-2", name: "Kelty Dirt Motel 2", head: 52, foot: 47, len: 86 },
      { slug: "sierra-designs-meteor-2", name: "Sierra Designs Meteor 2", head: 51, foot: 51, len: 84 },
      { slug: "vango-banshee-pro-200", name: "Vango Banshee Pro 200", head: 49, foot: 39, len: 86 },
      { slug: "decathlon-forclaz-mt900-2p", name: "Forclaz MT900 2P", head: 49.2, foot: 43.3, len: 82.7 },
    ],
    transAngles: [
      { slug: "two-25-inch-wide-pads", kw: "two 25 inch wide sleeping pads", label: "Two 25\" Wide Pads", focus: "Dual 25\"×72\" Wide Rectangular Backpacking Pads" },
      { slug: "two-20-inch-regular-pads", kw: "two 20 inch regular sleeping pads", label: "Two 20\" Regular Pads", focus: "Dual 20\"×72\" Regular Backpacking Pads" },
      { slug: "budget-insulated-pads-under-120", kw: "budget insulated sleeping pads under 120", label: "Budget Insulated Pads Under $120", focus: "Budget R-3.5 to R-4.5 Insulated Backpacking Pads" },
      { slug: "nemo-tensor-vs-thermarest-xlite-fit", kw: "nemo tensor vs thermarest xlite fit", label: "NEMO Tensor vs NeoAir XLite NXT Fit", focus: "NEMO Tensor All-Season vs Therm-a-Rest NeoAir XLite NXT" },
      { slug: "side-sleeper-thick-3-5-inch-pads", kw: "thick 3.5 inch side sleeper pads", label: "3.5\"–4\" Thick Side-Sleeper Pads", focus: "Big Agnes Rapide SL & Sea to Summit Ether Light XT" },
      { slug: "long-wide-77-inch-sleeping-pads", kw: "long wide 77 inch sleeping pads", label: "Long-Wide 77\" Pads", focus: "25\"×77\" Long-Wide Backpacking Sleeping Pads" },
    ],
    infoAngles: [
      { slug: "do-two-25-wide-pads-fit-floor", kw: "do two 25 wide pads fit inside", label: "Do Two 25\" Wide Pads Fit Inside" },
      { slug: "remaining-foot-end-backpack-space", kw: "how much backpack space remains inside", label: "Interior Backpack Space Left Inside" },
      { slug: "floor-plan-head-foot-width-breakdown", kw: "floor plan head vs foot width breakdown", label: "Floor Plan Head vs Foot Width Breakdown:" },
      { slug: "bathtub-wall-slope-width-loss", kw: "bathtub wall slope width loss on 4 inch pads", label: "Bathtub Wall Slope Loss on 4\" Pads:" },
      { slug: "two-20-regular-pads-side-gear-corridor", kw: "two 20 inch regular pads side gear room", label: "Side Gear Corridor With Two 20\" Pads:" },
      { slug: "77-inch-long-pad-footbox-clearance", kw: "77 inch long pad footbox wall clearance", label: "77\" Long Pad Wall Rub Clearance:" },
      { slug: "40-inch-double-pad-vs-two-singles-fit", kw: "40 inch double pad vs two singles floor fit", label: "40\" Double Pad vs Two Singles Fit:" },
      { slug: "vestibule-vs-interior-55l-pack-layout", kw: "vestibule vs interior 55l backpack storage", label: "55L Backpack Inside vs Vestibule:" },
      { slug: "prevent-pad-sliding-on-floor-fabric", kw: "how to stop sleeping pads sliding inside", label: "Stopping Sleeping Pad Drift Inside" },
    ],
  },
  {
    id: "ultralight-tapered-trekking-pole-tent-pads",
    transTarget: 105,
    infoTarget: 155,
    tents: [
      { slug: "big-agnes-copper-spur-hv-ul2", name: "Big Agnes Copper Spur HV UL2", head: 52, foot: 42, len: 88 },
      { slug: "big-agnes-tiger-wall-ul2", name: "Big Agnes Tiger Wall UL2", head: 52, foot: 42, len: 86 },
      { slug: "nemo-hornet-osmo-2p", name: "NEMO Hornet OSMO 2P", head: 51, foot: 43, len: 85 },
      { slug: "nemo-dragonfly-osmo-2p", name: "NEMO Dragonfly OSMO 2P", head: 50, foot: 45, len: 88 },
      { slug: "durston-x-mid-2", name: "Durston X-Mid 2", head: 52, foot: 52, len: 92 },
      { slug: "durston-x-mid-pro-2", name: "Durston X-Mid Pro 2", head: 48, foot: 48, len: 90 },
      { slug: "zpacks-duplex-classic", name: "Zpacks Duplex Classic", head: 45, foot: 45, len: 90 },
      { slug: "zpacks-duplex-zip", name: "Zpacks Duplex Zip", head: 45, foot: 45, len: 90 },
      { slug: "tarptent-double-rainbow", name: "Tarptent Double Rainbow", head: 50, foot: 50, len: 88 },
      { slug: "tarptent-stratospire-2", name: "Tarptent StratoSpire 2", head: 52, foot: 52, len: 86 },
      { slug: "gossamer-gear-the-two", name: "Gossamer Gear The Two", head: 48, foot: 42, len: 84 },
      { slug: "naturehike-cloud-up-2", name: "Naturehike Cloud Up 2", head: 49.2, foot: 43.3, len: 82.7 },
      { slug: "3f-ul-lanshan-2-pro", name: "3F UL Gear Lanshan 2 Pro", head: 47.2, foot: 47.2, len: 86.6 },
      { slug: "msr-freelite-2", name: "MSR FreeLite 2", head: 50, foot: 50, len: 84 },
      { slug: "big-agnes-fly-creek-hv-ul2", name: "Big Agnes Fly Creek HV UL2", head: 52, foot: 42, len: 86 },
      { slug: "six-moon-designs-lunar-duo", name: "Six Moon Designs Lunar Duo", head: 54, foot: 54, len: 90 },
      { slug: "hyperlite-unbound-2p", name: "Hyperlite Mountain Gear Unbound 2P", head: 48, foot: 48, len: 90 },
      { slug: "rei-flash-air-2", name: "REI Flash Air 2", head: 52, foot: 42, len: 88 },
    ],
    transAngles: [
      { slug: "mummy-tapered-ultralight-pads", kw: "tapered mummy ultralight sleeping pads", label: "Tapered Mummy UL Pads", focus: "Therm-a-Rest XLite NXT Mummy & Exped Ultra 3R Mummy" },
      { slug: "sub-16oz-wide-sleeping-pads", kw: "sub 16oz wide ultralight sleeping pads", label: "Sub-16 oz Wide UL Pads", focus: "Ultralight 25\" Wide Mummy & Rectangular Air Pads" },
      { slug: "wide-plus-regular-mixed-pad-pair", kw: "25 wide plus 20 regular pad combo", label: "25\" Wide + 20\" Regular Pair", focus: "Asymmetric 25\" + 20\" = 45\" Ultralight Pad Combos" },
      { slug: "closed-cell-foam-ultralight-pads", kw: "closed cell foam ultralight pads", label: "Closed-Cell Foam Pads", focus: "Therm-a-Rest Z Lite Sol & NEMO Switchback CCF" },
      { slug: "xlite-nxt-vs-exped-ultra-3r-mummy", kw: "xlite nxt vs exped ultra 3r mummy", label: "XLite NXT vs Exped Ultra 3R Fit", focus: "Therm-a-Rest XLite NXT vs Exped Ultra 3R Tapered" },
      { slug: "two-person-ultralight-double-pad", kw: "ultralight double pad fit", label: "Ultralight 40\" Double Pads", focus: "Exped Ultra 3R Duo & Big Agnes Rapide SL Double" },
    ],
    infoAngles: [
      { slug: "head-to-foot-taper-overlap-check", kw: "head to foot taper pad overlap math", label: "Head-to-Foot Taper Overlap Check:" },
      { slug: "can-two-25-wide-mummies-fit", kw: "can two 25 wide mummy pads fit", label: "Can Two 25\" Wide Mummy Pads Fit" },
      { slug: "head-to-toe-staggered-sleeping-hack", kw: "head to toe staggered pad orientation", label: "Head-to-Toe Staggered Pad Layout:" },
      { slug: "trekking-pole-end-wall-slope-clearance", kw: "end wall slope clearance on 3.5 inch pads", label: "End-Wall Slope Clearance Inside" },
      { slug: "25-wide-plus-20-regular-fit-math", kw: "25 inch wide plus 20 regular pad math", label: "25\" Wide + 20\" Regular Fit Math:" },
      { slug: "ultralight-40l-pack-interior-storage", kw: "40l frameless pack interior floor space", label: "40L Backpack Interior Floor Space:" },
      { slug: "condensation-clearance-thick-ul-pads", kw: "single wall condensation pad height gap", label: "Pad Height & Wall Condensation Margin:" },
      { slug: "reading-trapezoid-floor-plan-specs", kw: "how to read trapezoid floor plan specs", label: "Reading the Trapezoid Floor Plan:" },
      { slug: "dcf-and-15d-floor-pad-slip-prevention", kw: "stopping pad slide on 15d silnylon dcf floor", label: "Anti-Slip Pad Geometry on" },
    ],
  },
  {
    id: "double-sleeping-pads-for-couples-tents",
    transTarget: 105,
    infoTarget: 150,
    tents: [
      { slug: "exped-megamat-duo-10-medium-41", name: "Exped MegaMat Duo 10 M (40.9\"×72\")", head: 41, foot: 41, len: 72 },
      { slug: "exped-megamat-duo-10-lw-plus-52", name: "Exped MegaMat Duo 10 LW+ (52\"×77.6\")", head: 52, foot: 52, len: 77.6 },
      { slug: "big-agnes-rapide-sl-double-40", name: "Big Agnes Rapide SL Double (40\"×72\")", head: 40, foot: 40, len: 72 },
      { slug: "big-agnes-rapide-sl-double-50", name: "Big Agnes Rapide SL Tent Floor (50\"×78\")", head: 50, foot: 40, len: 78 },
      { slug: "nemo-quasar-3d-double-52", name: "NEMO Quasar 3D Double (52\"×76\")", head: 52, foot: 52, len: 76 },
      { slug: "nemo-roamer-xl-double-52", name: "NEMO Roamer Double (52\"×78\")", head: 52, foot: 52, len: 78 },
      { slug: "klymit-double-v-47", name: "Klymit Double V (47\"×74\")", head: 47, foot: 47, len: 74 },
      { slug: "klymit-insulated-double-v-47", name: "Klymit Insulated Double V (47\"×74\")", head: 47, foot: 47, len: 74 },
      { slug: "exped-ultra-3r-duo-m-41", name: "Exped Ultra 3R Duo M (41\"×72\")", head: 41, foot: 32, len: 72 },
      { slug: "exped-ultra-3r-duo-lw-51", name: "Exped Ultra 3R Duo LW (51\"×77.6\")", head: 51, foot: 40.5, len: 77.6 },
      { slug: "exped-dura-5r-duo-lw", name: "Exped Dura 5R Duo LW (51\"×77.6\")", head: 51, foot: 40.5, len: 77.6 },
      { slug: "sea-to-summit-comfort-deluxe-double-52", name: "Sea to Summit Comfort Deluxe SI Double (52\"×79\")", head: 52, foot: 52, len: 79 },
      { slug: "rei-camp-dreamer-double-52", name: "REI Camp Dreamer Double (52\"×78\")", head: 52, foot: 52, len: 78 },
      { slug: "thermarest-mondoking-3d-coupled", name: "Dual Therm-a-Rest MondoKing 3D (50\"×77\")", head: 50, foot: 50, len: 77 },
      { slug: "hest-dually-double-50", name: "Hest Dually Double (50\"×78\")", head: 50, foot: 50, len: 78 },
      { slug: "lost-horizon-double-4-5-inch", name: "Lost Horizon Double 4.5\" Foam Pad (52\"×78\")", head: 52, foot: 52, len: 78 },
      { slug: "stoic-double-cloud-camp-bed", name: "Stoic Double Cloud Camp Bed (50\"×78\")", head: 50, foot: 50, len: 78 },
      { slug: "big-agnes-sl-double-tapered-50-40", name: "Big Agnes Tapered 50\"→40\" Double Pad", head: 50, foot: 40, len: 78 },
    ],
    transAngles: [
      { slug: "tapered-2p-backpacking-tent-match", kw: "tapered 2p tent fit review", label: "Tapered 2P Tent Fit Review", focus: "Tapered Double Pads for 52\"/42\" 2P Tents" },
      { slug: "rectangular-2p-plus-tent-fit", kw: "rectangular 2p plus tent fit", label: "2P+ Tent Fit Comparison", focus: "50\"–52\" Double Pads for 56\" 2P+ Tents" },
      { slug: "3p-tent-couples-luxury-fit", kw: "3p tent couples camping review", label: "3P Couples Tent Fit", focus: "Double Pads Inside 62\"–70\" 3P Tents" },
      { slug: "4p-family-dome-tent-fit", kw: "4p family dome tent mattress review", label: "4P Dome Tent Fit", focus: "Double Self-Inflating Mats for 4P Tents" },
      { slug: "vs-two-25-wide-coupled-pads", kw: "vs two 25 wide coupled sleeping pads", label: "vs Two Coupled 25\" Wide Pads", focus: "Double Sleeping Pad vs Dual 25\" Coupled Pads" },
      { slug: "cold-weather-r-value-couples-review", kw: "cold weather couples pad review", label: "3-to-4 Season Warmth & Fit", focus: "High R-Value Insulated Double Sleeping Pads" },
    ],
    infoAngles: [
      { slug: "minimum-tent-floor-width-required", kw: "minimum tent floor width required for", label: "Minimum Tent Floor Width for" },
      { slug: "will-it-fit-copper-spur-hv-ul2", kw: "will it fit big agnes copper spur hv ul2", label: "Copper Spur HV UL2 Fit Check:" },
      { slug: "will-it-fit-rei-half-dome-sl-2-plus", kw: "will it fit rei half dome sl 2 plus", label: "REI Half Dome SL 2+ Fit Check:" },
      { slug: "will-it-fit-msr-hubba-hubba-nx-2", kw: "will it fit msr hubba hubba nx 2", label: "MSR Hubba Hubba NX 2 Fit Check:" },
      { slug: "will-it-fit-nemo-dagger-3p", kw: "will it fit nemo dagger osmo 3p", label: "NEMO Dagger 3P Fit & Pack Space:" },
      { slug: "corner-compression-bathtub-floor-check", kw: "bathtub floor corner compression check", label: "Bathtub Corner Compression on" },
      { slug: "remaining-backpack-floor-space-couples", kw: "remaining backpack space with couples pad", label: "Leftover Backpack Floor Space With" },
      { slug: "splitting-pack-weight-vs-double-pad", kw: "pack volume vs two single pads", label: "Pack Volume & Tent Floor Trade-Offs:" },
      { slug: "dual-chamber-motion-transfer-width", kw: "dual chamber bounce and edge sag math", label: "Edge Sag & Usable Width Check:" },
    ],
  },
  {
    id: "three-person-tents-two-wide-or-trio-pads",
    transTarget: 105,
    infoTarget: 155,
    tents: [
      { slug: "big-agnes-copper-spur-hv-ul3", name: "Big Agnes Copper Spur HV UL3", head: 70, foot: 62, len: 90 },
      { slug: "msr-mutha-hubba-nx-3", name: "MSR Mutha Hubba NX 3", head: 68, foot: 68, len: 87 },
      { slug: "nemo-dagger-osmo-3p", name: "NEMO Dagger OSMO 3P", head: 70, foot: 70, len: 90 },
      { slug: "rei-half-dome-sl-3-plus", name: "REI Half Dome SL 3+", head: 78, foot: 78, len: 90 },
      { slug: "marmot-limelight-3p", name: "Marmot Limelight 3P", head: 68, foot: 68, len: 90 },
      { slug: "marmot-tungsten-3p", name: "Marmot Tungsten 3P", head: 66, foot: 66, len: 90 },
      { slug: "big-agnes-tiger-wall-ul3", name: "Big Agnes Tiger Wall UL3", head: 66, foot: 60, len: 88 },
      { slug: "nemo-hornet-osmo-3p", name: "NEMO Hornet OSMO 3P", head: 68, foot: 62, len: 88 },
      { slug: "nemo-dragonfly-osmo-3p", name: "NEMO Dragonfly OSMO 3P", head: 65, foot: 60, len: 88 },
      { slug: "zpacks-triplex-classic", name: "Zpacks Triplex Classic", head: 60, foot: 60, len: 90 },
      { slug: "tarptent-cloudburst-3", name: "Tarptent Cloudburst 3", head: 62, foot: 62, len: 86 },
      { slug: "kelty-late-start-3", name: "Kelty Late Start 3", head: 68, foot: 62, len: 88 },
      { slug: "msr-elixir-3", name: "MSR Elixir 3", head: 68, foot: 68, len: 84 },
      { slug: "msr-freelite-3", name: "MSR FreeLite 3", head: 66, foot: 66, len: 84 },
      { slug: "big-agnes-blacktail-3", name: "Big Agnes Blacktail 3", head: 70, foot: 70, len: 90 },
      { slug: "north-face-stormbreak-3", name: "North Face Stormbreak 3", head: 64, foot: 64, len: 88 },
      { slug: "sea-to-summit-ikios-tr3", name: "Sea to Summit Ikos TR3", head: 70.9, foot: 63, len: 86.6 },
      { slug: "naturehike-cloud-up-3", name: "Naturehike Cloud Up 3", head: 70.8, foot: 59, len: 84.6 },
    ],
    transAngles: [
      { slug: "two-25-wide-pads-plus-packs", kw: "two 25 wide pads plus gear", label: "Two 25\" Wide Pads + Interior Packs", focus: "Dual 25\" Wide Backpacking Pads Inside 3P Tents" },
      { slug: "three-20-regular-pads-side-by-side", kw: "three 20 inch regular pads", label: "Three 20\" Regular Pads", focus: "Trio of 20\"×72\" Regular Backpacking Pads" },
      { slug: "exped-megamat-duo-lw-plus-fit", kw: "exped megamat duo lw plus 52 inch fit", label: "52\" MegaMat Duo LW+ Fit", focus: "Exped MegaMat Duo 10 LW+ Inside 3P Floor" },
      { slug: "two-long-wide-77-pads-tall-couples", kw: "two long wide 77 inch pads couples", label: "Two 25\"×77\" Long-Wide Pads", focus: "Long-Wide 77\" Pads for Tall Couples in 3P Tents" },
      { slug: "three-wide-pads-compatibility", kw: "three 25 wide sleeping pads fit", label: "Three 25\" Wide Pads Check", focus: "75-Inch Triple-Wide Pad Fit Solutions" },
      { slug: "budget-3p-group-sleeping-pads", kw: "budget 3 person group sleeping pads", label: "Budget 3-Camper Pad Bundles", focus: "Affordable Insulated Pads for 3-Person Tents" },
    ],
    infoAngles: [
      { slug: "two-wide-pads-side-corridor-width", kw: "two 25 wide pads side corridor width", label: "Side Gear Corridor With Two 25\" Pads:" },
      { slug: "can-three-20-regular-pads-fit-foot", kw: "can three 20 regular pads fit foot taper", label: "Can Three 20\" Regular Pads Fit" },
      { slug: "can-three-25-wide-pads-fit-inside", kw: "can three 25 wide pads fit inside", label: "Can Three 25\" Wide Pads Fit Inside" },
      { slug: "two-55l-backpacks-inside-floor-blueprint", kw: "two 55l backpacks inside floor plan", label: "Fitting Two 55L Backpacks Inside" },
      { slug: "52-inch-double-pad-plus-gear-lane", kw: "52 inch double pad plus gear lane", label: "52\" Double Pad + Interior Gear Lane:" },
      { slug: "three-mummy-pads-vs-rectangular-trio", kw: "three mummy vs rectangular pads taper", label: "3 Tapered Mummies vs 3 Rectangles:" },
      { slug: "middle-sleeper-gap-pad-coupling-guide", kw: "middle sleeper gap 3 pad coupling", label: "Preventing Pad Drift for 3 Sleepers in" },
      { slug: "foot-end-taper-math-3-person-floor", kw: "foot end taper geometry 3p floor", label: "Foot-End Taper Geometry Breakdown:" },
      { slug: "dual-vestibule-plus-interior-pack-split", kw: "vestibule vs interior pack layout 3p", label: "3-Camper Pack Storage Strategy for" },
    ],
  },
  {
    id: "family-4p-6p-cabin-tents-cots-airbeds",
    transTarget: 105,
    infoTarget: 155,
    tents: [
      { slug: "coleman-sundome-4p", name: "Coleman Sundome 4P (108\"×84\")", head: 108, foot: 108, len: 84 },
      { slug: "coleman-skydome-4p", name: "Coleman Skydome 4P (96\"×84\")", head: 96, foot: 96, len: 84 },
      { slug: "coleman-sundome-6p", name: "Coleman Sundome 6P (120\"×120\")", head: 120, foot: 120, len: 120 },
      { slug: "coleman-skydome-6p", name: "Coleman Skydome 6P (120\"×102\")", head: 120, foot: 120, len: 102 },
      { slug: "rei-wonderland-4", name: "REI Wonderland 4 (100\"×96\")", head: 100, foot: 100, len: 96 },
      { slug: "rei-wonderland-6", name: "REI Wonderland 6 (120\"×100\")", head: 120, foot: 120, len: 100 },
      { slug: "rei-base-camp-4", name: "REI Base Camp 4 (100\"×86\")", head: 100, foot: 100, len: 86 },
      { slug: "rei-base-camp-6", name: "REI Base Camp 6 (112\"×112\")", head: 112, foot: 112, len: 112 },
      { slug: "gazelle-t4-hub", name: "Gazelle T4 Hub (94\"×94\")", head: 94, foot: 94, len: 94 },
      { slug: "gazelle-t4-plus", name: "Gazelle T4 Plus (94\"×165\")", head: 94, foot: 94, len: 165 },
      { slug: "north-face-wawona-4", name: "North Face Wawona 4 (96\"×87\")", head: 96, foot: 96, len: 87 },
      { slug: "north-face-wawona-6", name: "North Face Wawona 6 (120\"×96\")", head: 120, foot: 120, len: 96 },
      { slug: "core-6-person-instant-cabin", name: "CORE 6-Person Instant Cabin (132\"×108\")", head: 132, foot: 132, len: 108 },
      { slug: "core-9-person-instant-cabin", name: "CORE 9-Person Instant Cabin (168\"×108\")", head: 168, foot: 168, len: 108 },
      { slug: "marmot-limestone-6p", name: "Marmot Limestone 6P (120\"×100\")", head: 120, foot: 120, len: 100 },
      { slug: "nemo-aurora-highrise-4p", name: "NEMO Aurora Highrise 4P (100\"×90\")", head: 100, foot: 100, len: 90 },
      { slug: "nemo-aurora-highrise-6p", name: "NEMO Aurora Highrise 6P (120\"×100\")", head: 120, foot: 120, len: 100 },
      { slug: "big-agnes-bunk-house-4", name: "Big Agnes Bunk House 4 (100\"×90\")", head: 100, foot: 100, len: 90 },
    ],
    transAngles: [
      { slug: "two-exped-megamat-duo-layout", kw: "two exped megamat duo mattresses", label: "Two Exped MegaMat Duo Layout", focus: "Dual Exped MegaMat Duo 10 M / LW+ Family Setup" },
      { slug: "queen-airbed-plus-single-pad", kw: "queen air mattress plus single pad", label: "Queen Airbed + Single Pad", focus: "60\"×80\" Queen Camp Airbed + 25\" Wide Foam Pad" },
      { slug: "camping-cots-plus-foam-pads", kw: "camping cots plus sleeping pads", label: "Camping Cots + Foam Pads", focus: "Low-Profile Folding Cots & 3-Inch Self-Inflating Toppers" },
      { slug: "four-wide-25-inch-foam-pads", kw: "four 25 inch wide foam pads", label: "Four 25\" Wide Foam Pads", focus: "4 × 25\" Wide Self-Inflating Car-Camping Mats" },
      { slug: "best-double-self-inflating-mats", kw: "double self inflating foam mats", label: "Double Self-Inflating Foam Mats", focus: "Exped MegaMat Duo, NEMO Roamer & REI Camp Dreamer" },
      { slug: "budget-family-pad-setup-under-250", kw: "budget family sleeping pads under 250", label: "Budget Family Pad Setup", focus: "Klymit Double V & Self-Inflating Family Camping Pads" },
    ],
    infoAngles: [
      { slug: "queen-airbed-fit-and-aisle-width", kw: "does a queen air mattress fit inside", label: "Queen Air Mattress Fit & Aisle Space:" },
      { slug: "two-queen-mattresses-floor-math", kw: "can two queen airbeds fit inside", label: "Can Two Queen Airbeds Fit Inside" },
      { slug: "two-megamat-duo-lw-plus-clearance", kw: "do two megamat duo lw plus fit", label: "Dual Exped MegaMat Duo LW+ Check:" },
      { slug: "how-many-camping-cots-fit-layout", kw: "how many camping cots fit inside", label: "How Many Camping Cots Fit Inside" },
      { slug: "8-inch-airbed-vs-4-inch-foam-wall-loss", kw: "thick airbed vs foam pad wall loss", label: "8\" Airbed vs 4\" Foam Wall Squeeze:" },
      { slug: "family-duffel-and-pack-aisle-blueprint", kw: "family duffel and gear aisle floor plan", label: "Family Gear Aisle & Duffel Blueprint:" },
      { slug: "cot-leg-floor-protection-and-spacing", kw: "cot leg spacing and floor protection", label: "Cot Leg Clearance & Floor Safety in" },
      { slug: "4-wide-pads-vs-2-double-mats-space", kw: "4 wide pads vs 2 double mats layout", label: "4 Wide Pads vs 2 Doubles Inside" },
      { slug: "door-swing-and-entry-mat-clearance", kw: "door entry clearance with mattresses", label: "Entryway Clearance With Pads Inside" },
    ],
  },
  {
    id: "adult-and-kid-dog-tent-pad-combinations",
    transTarget: 95,
    infoTarget: 140,
    tents: [
      { slug: "2p-tapered-tent-52x42", name: "2P Tapered Tent (52\"→42\"×86\")", head: 52, foot: 42, len: 86 },
      { slug: "2p-rectangular-tent-50x84", name: "2P Rectangular Tent (50\"×84\")", head: 50, foot: 50, len: 84 },
      { slug: "2p-plus-tent-56x92", name: "2P+ Tent (56\"×92\")", head: 56, foot: 56, len: 92 },
      { slug: "3p-tapered-tent-70x62", name: "3P Tapered Tent (70\"→62\"×90\")", head: 70, foot: 62, len: 90 },
      { slug: "3p-rectangular-tent-70x90", name: "3P Rectangular Tent (70\"×90\")", head: 70, foot: 70, len: 90 },
      { slug: "4p-dome-tent-96x84", name: "4P Dome Tent (96\"×84\")", head: 96, foot: 96, len: 84 },
      { slug: "4p-cabin-tent-100x96", name: "4P Cabin Tent (100\"×96\")", head: 100, foot: 100, len: 96 },
      { slug: "6p-family-tent-120x100", name: "6P Family Tent (120\"×100\")", head: 120, foot: 120, len: 100 },
      { slug: "copper-spur-ul3-family", name: "Copper Spur HV UL3 (70\"→62\")", head: 70, foot: 62, len: 90 },
      { slug: "rei-half-dome-sl-3-family", name: "REI Half Dome SL 3+ (78\"×90\")", head: 78, foot: 78, len: 90 },
      { slug: "msr-mutha-hubba-3-family", name: "MSR Mutha Hubba 3 (68\"×87\")", head: 68, foot: 68, len: 87 },
      { slug: "coleman-sundome-4p-family", name: "Coleman Sundome 4P (108\"×84\")", head: 108, foot: 108, len: 84 },
      { slug: "gazelle-t4-family", name: "Gazelle T4 Hub (94\"×94\")", head: 94, foot: 94, len: 94 },
      { slug: "north-face-wawona-6-family", name: "Wawona 6 Cabin (120\"×96\")", head: 120, foot: 120, len: 96 },
      { slug: "marmot-tungsten-3p-family", name: "Marmot Tungsten 3P (66\"×90\")", head: 66, foot: 66, len: 90 },
      { slug: "nemo-dagger-3p-family", name: "NEMO Dagger 3P (70\"×90\")", head: 70, foot: 70, len: 90 },
    ],
    transAngles: [
      { slug: "adult-25-wide-plus-kid-48-short", kw: "adult 25 wide plus kid 48 inch pad", label: "Adult 25\" Wide + Kid 48\" Short Pad", focus: "Adult 25\" Wide + Kids 48\" Short Self-Inflating Pad" },
      { slug: "two-adults-plus-toddler-pad-setup", kw: "two adults plus toddler sleeping pad", label: "2 Adults + Toddler Pad Setup", focus: "Dual Adult Pads + Compact Toddler Camp Mat" },
      { slug: "two-adults-plus-large-dog-pads", kw: "two adults plus large dog tent pads", label: "2 Adults + Large Dog 75D Pads", focus: "75D Puncture-Resistant Pads + Insulated Dog Bed" },
      { slug: "kids-short-54-to-60-inch-pads", kw: "kids 54 to 60 inch sleeping pads", label: "Kids 54\"–60\" Youth Pads", focus: "Youth Short Insulated & Foam Sleeping Pads" },
      { slug: "coupler-kits-mixed-adult-kid-pads", kw: "pad coupler straps adult and child pads", label: "Mixed Adult + Kid Pad Couplers", focus: "Adjustable Pad Coupler Straps for Mismatched Widths" },
      { slug: "double-pad-plus-kid-cot-combo", kw: "double pad plus kids travel cot", label: "Double Pad + Kids Travel Cot", focus: "Double Camp Mattress + Low Kids Cot Combo" },
    ],
    infoAngles: [
      { slug: "adult-wide-plus-kid-short-pack-corner", kw: "backpack space under kid short pad", label: "Open Backpack Corner Below a Kid's Short Pad:" },
      { slug: "two-adults-one-child-width-math", kw: "two adults and one child floor width math", label: "2 Adults + 1 Child Floor Width Math:" },
      { slug: "prevent-toddler-rolling-between-pads", kw: "how to stop toddler rolling between pads", label: "Stopping Toddlers From Rolling Into Pad Gaps:" },
      { slug: "large-dog-foot-end-floor-clearance", kw: "large dog sleeping space at foot end", label: "Foot-End Floor Space for a 70 lb Dog:" },
      { slug: "pack-n-play-travel-crib-plus-pad-fit", kw: "travel crib plus adult sleeping pad fit", label: "Travel Crib + Adult Pad Floor Fit:" },
      { slug: "75d-vs-20d-pad-durability-with-dogs", kw: "75d vs 20d sleeping pad with camp dogs", label: "75D vs 20D Pad Safety With Dogs:" },
      { slug: "sideways-kid-pad-at-foot-of-double-pad", kw: "placing kid pad sideways at foot of tent", label: "Placing a Kid Pad Sideways at the Foot:" },
      { slug: "mixed-thickness-3-5-adult-1-5-kid-step", kw: "matching 3.5 inch adult and 1.5 inch kid pad", label: "Handling Mixed Pad Heights (Adult vs Kid):" },
      { slug: "parent-child-two-backpack-storage-plan", kw: "parent and child interior pack layout", label: "Parent + Child Interior Backpack Layout:" },
    ],
  },
  {
    id: "solo-1p-bivy-tall-camper-long-wide-pads",
    transTarget: 95,
    infoTarget: 145,
    tents: [
      { slug: "big-agnes-copper-spur-hv-ul1", name: "Big Agnes Copper Spur HV UL1 (38\"→28\"×88\")", head: 38, foot: 28, len: 88 },
      { slug: "durston-x-mid-1", name: "Durston X-Mid 1 (32\"×90\")", head: 32, foot: 32, len: 90 },
      { slug: "msr-hubba-nx-1", name: "MSR Hubba NX 1 (30\"×85\")", head: 30, foot: 30, len: 85 },
      { slug: "nemo-hornet-osmo-1p", name: "NEMO Hornet OSMO 1P (40\"→31\"×87\")", head: 40, foot: 31, len: 87 },
      { slug: "big-agnes-tiger-wall-ul1", name: "Big Agnes Tiger Wall UL1 (38\"→28\"×86\")", head: 38, foot: 28, len: 86 },
      { slug: "zpacks-plex-solo", name: "Zpacks Plex Solo (28\"×90\")", head: 28, foot: 28, len: 90 },
      { slug: "zpacks-altaplex-tall", name: "Zpacks Altaplex Tall (30\"×90\")", head: 30, foot: 30, len: 90 },
      { slug: "3f-ul-lanshan-1-pro", name: "3F UL Lanshan 1 Pro (35.4\"→27.5\"×90.5\")", head: 35.4, foot: 27.5, len: 90.5 },
      { slug: "six-moon-lunar-solo", name: "Six Moon Designs Lunar Solo (48\"×84\")", head: 48, foot: 30, len: 84 },
      { slug: "tarptent-rainbow-1p", name: "Tarptent Rainbow 1P (36\"×88\")", head: 36, foot: 36, len: 88 },
      { slug: "tarptent-dipole-1", name: "Tarptent Dipole 1 DW (36\"→28\"×84\")", head: 36, foot: 28, len: 84 },
      { slug: "gossamer-gear-the-one", name: "Gossamer Gear The One (33\"→21\"×84\")", head: 33, foot: 21, len: 84 },
      { slug: "msr-freelite-1", name: "MSR FreeLite 1 (33\"×87\")", head: 33, foot: 33, len: 87 },
      { slug: "nemo-dragonfly-osmo-1p", name: "NEMO Dragonfly OSMO 1P (35\"→29\"×88\")", head: 35, foot: 29, len: 88 },
      { slug: "naturehike-cloud-up-1", name: "Naturehike Cloud Up 1 (43.3\"→33.5\"×82.7\")", head: 43.3, foot: 33.5, len: 82.7 },
      { slug: "rei-quarter-dome-sl-1", name: "REI Quarter Dome SL 1 (36\"→28\"×88\")", head: 36, foot: 28, len: 88 },
      { slug: "outdoor-research-helium-bivy", name: "Outdoor Research Helium Bivy (26\"→19\"×82\")", head: 26, foot: 19, len: 82 },
    ],
    transAngles: [
      { slug: "25x77-long-wide-pads", kw: "25x77 long wide sleeping pads", label: "25\"×77\" Long-Wide Pads", focus: "Therm-a-Rest XLite NXT Large & NEMO Tensor LW" },
      { slug: "25x72-regular-wide-pads", kw: "25x72 regular wide sleeping pads", label: "25\"×72\" Regular-Wide Pads", focus: "25\" Wide Solo Backpacking Pads" },
      { slug: "low-profile-2-5-inch-tall-hiker-pads", kw: "low profile 2.5 inch pads tall campers", label: "Low-Profile 2.5\"–3\" Tall-Hiker Pads", focus: "Low-Profile Pads That Preserve Usable Tent Length" },
      { slug: "tapered-mummy-solo-pads", kw: "tapered mummy solo sleeping pads", label: "Tapered Mummy Solo Pads", focus: "Mummy-Cut Pads for Narrow 28\" Foot Ends" },
      { slug: "torso-length-48-inch-ultralight-pads", kw: "torso length 48 inch sleeping pads", label: "Torso-Length 48\" UL Pads", focus: "Short/Torso Pads + Pack Under Feet Systems" },
      { slug: "budget-solo-wide-insulated-pads", kw: "budget solo wide insulated pads", label: "Budget Solo Wide Pads", focus: "Value 25\" Wide Solo Backpacking Pads" },
    ],
    infoAngles: [
      { slug: "6ft-3-tall-camper-usable-length-math", kw: "6ft 3 tall camper usable length", label: "6'3\" Tall Camper Usable Length:" },
      { slug: "does-25-inch-wide-pad-fit-foot-end", kw: "does a 25 inch wide pad fit foot end", label: "Does a 25\" Wide Pad Fit the Foot End of" },
      { slug: "4-inch-pad-steals-usable-tent-length", kw: "how 4 inch pad height reduces usable length", label: "How 4\" Pad Height Cuts Usable Length in" },
      { slug: "interior-50l-backpack-side-strip-room", kw: "50l backpack side strip interior room", label: "Bringing a 50L Pack Inside" },
      { slug: "sleeping-bag-footbox-condensation-rub", kw: "sleeping bag footbox wall condensation rub", label: "Preventing Footbox Wall Rub in" },
      { slug: "72-vs-77-inch-pad-length-guide", kw: "72 vs 77 inch pad length fit check", label: "72\" vs 77\" Pad Length Fit Check:" },
      { slug: "diagonal-sleeping-hack-tall-campers", kw: "diagonal sleeping clearance tall campers", label: "Diagonal Floor Geometry for Tall Hikers:" },
      { slug: "torso-pad-plus-backpack-under-feet", kw: "torso pad with backpack under feet fit", label: "Torso Pad + Pack Under Feet Setup:" },
      { slug: "bathtub-corner-tie-out-tension-tips", kw: "bathtub corner pitch tension for wide pads", label: "Bathtub Corner Pitch Math for" },
    ],
  },
  {
    id: "winter-4-season-high-r-value-thick-pad-fit",
    transTarget: 95,
    infoTarget: 145,
    tents: [
      { slug: "hilleberg-jannu-2", name: "Hilleberg Jannu 2 (51\"→43\"×92\")", head: 51, foot: 43, len: 92 },
      { slug: "hilleberg-nallo-2", name: "Hilleberg Nallo 2 (51\"→43\"×87\")", head: 51, foot: 43, len: 87 },
      { slug: "hilleberg-allak-2", name: "Hilleberg Allak 2 (51\"×88\")", head: 51, foot: 51, len: 88 },
      { slug: "hilleberg-nammatj-3", name: "Hilleberg Nammatj 3 (63\"×87\")", head: 63, foot: 63, len: 87 },
      { slug: "black-diamond-firstlight-2p", name: "Black Diamond Firstlight 2P (48\"×82\")", head: 48, foot: 48, len: 82 },
      { slug: "black-diamond-eldorado-2p", name: "Black Diamond Eldorado 2P (51\"×87\")", head: 51, foot: 51, len: 87 },
      { slug: "hilleberg-kaitum-2", name: "Hilleberg Kaitum 2 (55\"×87\")", head: 55, foot: 55, len: 87 },
      { slug: "msr-access-2", name: "MSR Access 2 (50\"×84\")", head: 50, foot: 50, len: 84 },
      { slug: "msr-access-3", name: "MSR Access 3 (70\"×84\")", head: 70, foot: 70, len: 84 },
      { slug: "msr-remote-2", name: "MSR Remote 2 (55\"×87\")", head: 55, foot: 55, len: 87 },
      { slug: "north-face-mountain-25", name: "North Face Mountain 25 (54\"×86\")", head: 54, foot: 54, len: 86 },
      { slug: "mountain-hardwear-trango-2", name: "Mountain Hardwear Trango 2 (58\"→47\"×92\")", head: 58, foot: 47, len: 92 },
      { slug: "mountain-hardwear-trango-3", name: "Mountain Hardwear Trango 3 (72\"→59\"×94\")", head: 72, foot: 59, len: 94 },
      { slug: "nemo-kunai-2p", name: "NEMO Kunai 2P (50\"→41\"×85\")", head: 50, foot: 41, len: 85 },
      { slug: "big-agnes-copper-spur-hv2-expedition", name: "Big Agnes Copper Spur HV2 Expedition (52\"→42\"×88\")", head: 52, foot: 42, len: 88 },
      { slug: "samaya-2-5-alpine", name: "Samaya 2.5 Alpine Dome (82\"×79\" Hex)", head: 79, foot: 60, len: 82 },
      { slug: "slingfin-crossbow-2", name: "SlingFin CrossBow 2 Four-Season (52\"→44\"×86\")", head: 52, foot: 44, len: 86 },
    ],
    transAngles: [
      { slug: "r7-plus-expedition-winter-pads", kw: "r7 plus expedition winter sleeping pads", label: "R-7+ Expedition Winter Pads", focus: "Therm-a-Rest NeoAir XTherm NXT & Exped Dura 8R" },
      { slug: "ccf-plus-inflatable-pad-stack", kw: "closed cell foam plus air pad winter stack", label: "CCF + Air Pad Winter Stacks", focus: "Z Lite Sol + NeoAir XTherm / Tensor Extreme Stack" },
      { slug: "xtherm-nxt-vs-tensor-extreme-fit", kw: "neoair xtherm nxt vs nemo tensor extreme", label: "XTherm NXT vs Tensor Extreme Fit", focus: "Therm-a-Rest XTherm NXT vs NEMO Tensor Extreme Conditions" },
      { slug: "thick-4-inch-winter-pads-wall-check", kw: "thick 4 inch winter pads sloped wall fit", label: "4-Inch Thick Winter Pads", focus: "High-R Thick Insulated Pads Checked for Wall Slope" },
      { slug: "wide-25-inch-winter-mummy-pads", kw: "wide 25 inch winter mummy pads", label: "25\" Wide Winter Mummy Pads", focus: "25\" Wide Tapered Winter Pads for Alpine Floors" },
      { slug: "winter-hot-tent-insulated-cots-mats", kw: "winter hot tent pads and foam mats", label: "Winter Basecamp Foam Mats", focus: "Exped MegaMat 10 & R-8+ Cold-Weather Mats" },
    ],
    infoAngles: [
      { slug: "double-pad-stack-height-wall-slope-loss", kw: "double pad stack height sidewall width loss", label: "Double Pad Stack Height & Wall Loss:" },
      { slug: "combined-r-value-ccf-plus-air-pad-math", kw: "combined r value ccf plus air pad math", label: "Combined R-Value & Thickness Math:" },
      { slug: "winter-down-bag-loft-clearance-4-inch-pad", kw: "winter down bag loft wall compression", label: "Winter -20°F Bag Loft Clearance in" },
      { slug: "prevent-stacked-pads-sliding-apart-snow", kw: "stop stacked ccf and air pad sliding", label: "Stopping Stacked Pads From Sliding in" },
      { slug: "bringing-mountaineering-packs-and-boots-inside", kw: "mountaineering pack and boot interior space", label: "Interior Space for 70L Winter Packs & Boots:" },
      { slug: "3-inch-xtherm-vs-3-5-tensor-extreme-height", kw: "3 inch vs 3.5 inch winter pad tent fit", label: "3.0\" vs 3.5\" Winter Pad Clearance in" },
      { slug: "snow-drift-sidewall-sag-pad-width-loss", kw: "snow load sidewall sag usable pad width", label: "Snow-Load Wall Sag & Pad Width:" },
      { slug: "tunnel-tent-foot-slope-clearance-winter", kw: "tunnel tent foot slope winter pad fit", label: "Foot-Slope Clearance Check for" },
      { slug: "two-wide-winter-pads-taper-blueprint", kw: "two 25 wide winter pads floor blueprint", label: "Dual 25\" Wide Winter Pad Blueprint:" },
    ],
  },
  {
    id: "car-camping-rooftop-truck-tent-mattress-fit",
    transTarget: 90,
    infoTarget: 135,
    tents: [
      { slug: "ikamper-skycamp-3", name: "iKamper Skycamp 3.0 (77\"×82.5\")", head: 77, foot: 77, len: 82.5 },
      { slug: "ikamper-skycamp-mini-3", name: "iKamper Skycamp 3.0 Mini (51\"×82.5\")", head: 51, foot: 51, len: 82.5 },
      { slug: "thule-tepui-kukenam-3", name: "Thule Tepui Kukenam 3 (56\"×96\")", head: 56, foot: 56, len: 96 },
      { slug: "thule-tepui-autana-4", name: "Thule Tepui Autana 4 (72\"×96\")", head: 72, foot: 72, len: 96 },
      { slug: "roofnest-condor-2", name: "Roofnest Condor 2 (55\"×83\")", head: 55, foot: 55, len: 83 },
      { slug: "roofnest-falcon-2", name: "Roofnest Falcon 2 (48\"×84\")", head: 48, foot: 48, len: 84 },
      { slug: "yakima-skyrise-hd-medium", name: "Yakima SkyRise HD Medium (56\"×96\")", head: 56, foot: 56, len: 96 },
      { slug: "gfc-platform-camper-50", name: "Go Fast Campers Platform (50\"×90\")", head: 50, foot: 50, len: 90 },
      { slug: "subaru-outback-cargo-bay", name: "Subaru Outback Cargo Bay (52\"→42.5\"×75\")", head: 52, foot: 42.5, len: 75 },
      { slug: "toyota-4runner-cargo-bay", name: "Toyota 4Runner Cargo Bay (54\"→43\"×74\")", head: 54, foot: 43, len: 74 },
      { slug: "toyota-rav4-cargo-bay", name: "Toyota RAV4 Cargo Bay (51\"→40\"×71\")", head: 51, foot: 40, len: 71 },
      { slug: "honda-crv-cargo-bay", name: "Honda CR-V Cargo Bay (52\"→41\"×70\")", head: 52, foot: 41, len: 70 },
      { slug: "jeep-wrangler-4-door-cargo", name: "Jeep Wrangler JLU Cargo (53\"→42\"×72\")", head: 53, foot: 42, len: 72 },
      { slug: "ford-bronco-4-door-cargo", name: "Ford Bronco 4-Door Cargo (54\"→43\"×74\")", head: 54, foot: 43, len: 74 },
      { slug: "rightline-midsize-5ft-truck-tent", name: "Midsize 5-Ft Truck Bed Tent (55\"→42\"×60\"+18\")", head: 55, foot: 42, len: 78 },
      { slug: "napier-fullsize-6-5ft-truck-tent", name: "Full-Size 6.5-Ft Truck Bed Tent (63\"→50\"×78\")", head: 63, foot: 50, len: 78 },
    ],
    transAngles: [
      { slug: "exped-megamat-duo-auto-fit", kw: "exped megamat duo or auto fit", label: "Exped MegaMat Duo / Auto Fit", focus: "Exped MegaMat Duo 10 & MegaMat Auto Foam Mats" },
      { slug: "contoured-wheel-well-mattresses", kw: "contoured wheel well camping mattresses", label: "Wheel-Well Contoured Mattresses", focus: "Wheel-Well Cutout SUV & Truck Bed Mattresses" },
      { slug: "low-profile-closeable-rtt-pads", kw: "low profile closeable foam air pads", label: "Low-Profile Closeable Pads", focus: "2.5\"–3.5\" Self-Inflating Pads That Close Inside Shells" },
      { slug: "solo-half-width-pad-plus-gear", kw: "solo 25 inch car camping pad plus gear", label: "Solo 25\" Pad + Cooler/Gear Lane", focus: "Single 25\"–30\" Self-Inflating Car Camping Pads" },
      { slug: "hest-vs-exped-vehicle-mattress", kw: "hest foamy vs exped megamat vehicle fit", label: "Hest vs Exped MegaMat Fit", focus: "Hest Dually / Foamy vs Exped MegaMat Auto / Duo" },
      { slug: "budget-car-camping-foam-pads", kw: "budget self inflating car camping pads", label: "Budget Vehicle Foam Mats", focus: "Affordable 3\"–4\" Self-Inflating Car & RTT Mats" },
    ],
    infoAngles: [
      { slug: "wheel-well-cutout-width-blueprint", kw: "wheel well cutout width measurements", label: "Wheel-Well Cutout Blueprint:" },
      { slug: "exped-megamat-duo-fit-check", kw: "will exped megamat duo fit inside", label: "Will an Exped MegaMat Duo Fit" },
      { slug: "hard-shell-closing-height-clearance", kw: "closing height clearance with bedding", label: "Shell Closing Thickness Limit:" },
      { slug: "solo-sleeper-plus-cooler-storage-layout", kw: "solo sleeper plus cooler gear layout", label: "Solo Pad + Cooler/Duffel Layout:" },
      { slug: "tailgate-gap-extender-for-tall-campers", kw: "tall camper length extension math", label: "Tall Camper Length Clearance:" },
      { slug: "condensation-anti-mat-under-mattress", kw: "anti condensation mat thickness check", label: "Anti-Condensation Underlay Thickness:" },
      { slug: "two-25-wide-pads-vs-single-double-mat", kw: "two 25 wide pads vs double mat fit", label: "Two 25\" Pads vs Single Double Mat:" },
      { slug: "leveling-folded-seat-slope-under-pads", kw: "leveling folded rear seat slope pad fit", label: "Handling Folded Seat Slope in" },
      { slug: "interior-duffel-and-boot-storage-zones", kw: "remaining duffel and boot space inside", label: "Remaining Duffel & Boot Space in" },
    ],
  },
  {
    id: "tent-floor-plan-blueprints-backpack-gear-space",
    transTarget: 90,
    infoTarget: 150,
    tents: [
      { slug: "52-to-42-tapered-2p-floor", name: "52\"→42\" Tapered 2P Floor", head: 52, foot: 42, len: 86 },
      { slug: "50x84-rectangular-2p-floor", name: "50\"×84\" Rectangular 2P Floor", head: 50, foot: 50, len: 84 },
      { slug: "56x92-2p-plus-floor", name: "56\"×92\" 2P+ Floor", head: 56, foot: 56, len: 92 },
      { slug: "45x90-narrow-ul-2p-floor", name: "45\"×90\" Narrow UL 2P Floor", head: 45, foot: 45, len: 90 },
      { slug: "70-to-62-tapered-3p-floor", name: "70\"→62\" Tapered 3P Floor", head: 70, foot: 62, len: 90 },
      { slug: "70x90-rectangular-3p-floor", name: "70\"×90\" Rectangular 3P Floor", head: 70, foot: 70, len: 90 },
      { slug: "38-to-28-solo-1p-floor", name: "38\"→28\" Solo 1P Floor", head: 38, foot: 28, len: 88 },
      { slug: "94x94-square-hub-4p-floor", name: "94\"×94\" Square Hub 4P Floor", head: 94, foot: 94, len: 94 },
      { slug: "108x84-family-dome-4p-floor", name: "108\"×84\" Family Dome 4P Floor", head: 108, foot: 108, len: 84 },
      { slug: "120x96-cabin-6p-floor", name: "120\"×96\" Cabin 6P Floor", head: 120, foot: 120, len: 96 },
      { slug: "a-frame-trekking-pole-floor", name: "A-Frame Trekking-Pole Floor (48\"×86\")", head: 48, foot: 48, len: 86 },
      { slug: "pyramid-mid-tent-floor", name: "Pyramid Mid Tent Floor (96\"×96\")", head: 96, foot: 96, len: 96 },
      { slug: "tunnel-tent-sloped-foot-floor", name: "Tunnel Tent Sloped Foot (51\"→43\"×87\")", head: 51, foot: 43, len: 87 },
      { slug: "geodesic-4-season-dome-floor", name: "Geodesic 4-Season Floor (54\"×88\")", head: 54, foot: 54, len: 88 },
      { slug: "semi-freestanding-y-pole-floor", name: "Semi-Freestanding Y-Pole Floor (52\"→42\")", head: 52, foot: 42, len: 86 },
      { slug: "asymmetrical-offset-2p-floor", name: "Offset Parallelogram 2P Floor (52\"×92\")", head: 52, foot: 52, len: 92 },
    ],
    transAngles: [
      { slug: "pad-coupler-straps-and-clips", kw: "sleeping pad coupler straps for", label: "Pad Coupler Straps", focus: "Exped & Universal Sleeping Pad Coupler Straps" },
      { slug: "non-slip-eva-floor-liners", kw: "non slip tent floor liners for", label: "Non-Slip EVA Floor Liners", focus: "1/8\" EVA Closed-Cell Anti-Slip Tent Floor Mats" },
      { slug: "fitted-double-pad-sheets", kw: "fitted double sleeping pad sheets for", label: "Fitted Double Pad Sheets", focus: "Ultralight Brushed-Nylon Double Pad Coupler Sheets" },
      { slug: "compact-50l-pack-dry-liners", kw: "waterproof pack liners for gear storage in", label: "Vestibule & Foot Pack Dry Liners", focus: "Ultralight 50L–65L Dry Pack Covers & Groundsheets" },
      { slug: "tapered-vs-rectangular-pad-picks", kw: "tapered vs rectangular sleeping pads for", label: "Tapered vs Rectangular Pad Picks", focus: "Matched Mummy & Rectangular Sleeping Pads" },
      { slug: "ultralight-camp-pillows-tethered", kw: "tethered camp pillows that stay on pads in", label: "Tethered Camp Pillows", focus: "Strap-Lock & PillowLock Ultralight Camp Pillows" },
    ],
    infoAngles: [
      { slug: "how-to-read-floor-plan-dimensions", kw: "how to read tent floor plan dimensions", label: "How to Read Floor-Plan Dimensions:" },
      { slug: "how-much-space-left-for-55l-backpacks", kw: "how much space left for 55l backpacks", label: "How Much Space Is Left for 55L Backpacks:" },
      { slug: "calculating-trapezoid-pad-clearance", kw: "calculating trapezoid floor taper clearance", label: "Calculating Trapezoid Floor Taper:" },
      { slug: "bathtub-wall-angle-deduction-formula", kw: "bathtub wall angle deduction formula", label: "Bathtub Wall-Angle Width Deduction:" },
      { slug: "45l-vs-65l-pack-footprint-comparison", kw: "45l vs 65l backpack floor footprint", label: "45L vs 65L Backpack Floor Footprint:" },
      { slug: "metric-cm-to-inches-pad-conversion-chart", kw: "cm to inches sleeping pad fit chart", label: "Inches-to-cm Pad Fit Chart:" },
      { slug: "head-to-head-vs-head-to-toe-pad-layout", kw: "head to head vs head to toe sleeping layout", label: "Head-to-Head vs Head-to-Toe Layout:" },
      { slug: "vestibule-sq-ft-gear-capacity-guide", kw: "vestibule square footage backpack capacity", label: "Vestibule vs Interior Pack Capacity:" },
      { slug: "measuring-inflated-pad-width-vs-spec", kw: "real inflated pad width vs spec sheet", label: "Real Inflated Pad Width vs Spec Sheet:" },
      { slug: "three-pad-squeeze-rule-explained", kw: "three pad side by side squeeze rule", label: "The Side-by-Side Pad Squeeze Rule:" },
    ],
  },
];

function cleanSlug(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/--+/g, "-");
}

function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or"].includes(w))
    .sort()
    .join("|");
}

const usedSlugs = new Set();
const usedKeywords = new Set();
const usedBags = new Set();
const usedTitles = new Set();
const usedDescs = new Set();

const plan = [];
let nextId = 1;

function registerItem(item) {
  const slug = cleanSlug(item.slug);
  const kw = item.primaryKeyword.toLowerCase().trim();
  const bag = `${item.type}::${normalizeBag(kw)}`;

  if (
    usedSlugs.has(slug) ||
    usedKeywords.has(kw) ||
    usedBags.has(bag) ||
    usedTitles.has(item.title) ||
    usedDescs.has(item.metaDescription)
  ) {
    return false;
  }

  usedSlugs.add(slug);
  usedKeywords.add(kw);
  usedBags.add(bag);
  usedTitles.add(item.title);
  usedDescs.add(item.metaDescription);

  plan.push({
    id: nextId++,
    ...item,
    slug,
    status: "pending",
  });
  return true;
}

// 1. Seed the EXACT 20 Flagship Image Transactional Items first
const flagshipByCluster = new Map();
for (const item of FLAGSHIP_IMAGE_ITEMS) {
  const ok = registerItem({
    type: "transactional",
    cluster: item.cluster,
    slug: item.slug,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: `Commercial sleeping pad comparison and verified floor-fit buying guide for ${item.tentSpec.name}.`,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: [],
    amazonProductFocus: item.amazonProductFocus,
    minWords: 1100,
    targetWords: "1200-1800",
    requiresImage: true,
    uniqueVisualBrief: item.uniqueVisualBrief,
    tentSpec: item.tentSpec,
  });
  if (!ok) {
    throw new Error(`Collision on flagship image item: ${item.slug}`);
  }
  flagshipByCluster.set(item.cluster, (flagshipByCluster.get(item.cluster) || 0) + 1);
}

// 2. Fill each cluster to exact transactionalTarget and informationalTarget
for (const cfg of CLUSTER_CONFIGS) {
  const existingTrans = flagshipByCluster.get(cfg.id) || 0;
  let transNeeded = cfg.transTarget - existingTrans;
  let infoNeeded = cfg.infoTarget;

  // Transactional combinations (requiresImage: false, uniqueVisualBrief: null)
  outerTrans: for (let aIdx = 0; aIdx < cfg.transAngles.length; aIdx++) {
    const angle = cfg.transAngles[aIdx];
    for (let tIdx = 0; tIdx < cfg.tents.length; tIdx++) {
      if (transNeeded <= 0) break outerTrans;
      const tent = cfg.tents[tIdx];
      const slug = `${angle.slug}-${tent.slug}`;
      const primaryKeyword = `best ${angle.kw} ${tent.name.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim()}`;
      const title = `${angle.label} for ${tent.name} — Verified Fit Guide`;
      const metaDescription = `Compare ${angle.label.toLowerCase()} inside the ${tent.head}"/${tent.foot}" × ${tent.len}" ${tent.name} floor plan. Check taper clearance, wall loss, and backpack room.`;

      const added = registerItem({
        type: "transactional",
        cluster: cfg.id,
        slug,
        primaryKeyword,
        secondaryKeywords: [
          `${tent.name.toLowerCase()} sleeping pad dimensions`,
          `${angle.label.toLowerCase()} tent floor fit`,
          `${tent.head}x${tent.len} tent pad comparison`,
          `${tent.name.toLowerCase()} backpack space`,
        ],
        searchIntentSummary: `Commercial buyer comparison of ${angle.label} sized specifically for ${tent.name}.`,
        title,
        metaDescription,
        relatedClusterSlugs: [],
        amazonProductFocus: `${angle.focus} for ${tent.name}`,
        minWords: 1100,
        targetWords: "1200-1800",
        requiresImage: false,
        uniqueVisualBrief: null,
        tentSpec: { name: tent.name, head: tent.head, foot: tent.foot, len: tent.len },
      });
      if (added) transNeeded--;
    }
  }

  // Informational combinations (0 images, requiresImage: false, uniqueVisualBrief: null, NO commercial 'Best')
  outerInfo: for (let aIdx = 0; aIdx < cfg.infoAngles.length; aIdx++) {
    const angle = cfg.infoAngles[aIdx];
    for (let tIdx = 0; tIdx < cfg.tents.length; tIdx++) {
      if (infoNeeded <= 0) break outerInfo;
      const tent = cfg.tents[tIdx];
      const slug = `${tent.slug}-${angle.slug}`;
      const primaryKeyword = `${tent.name.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim()} ${angle.kw}`;
      const title = `${angle.label} ${tent.name} (${tent.head}"/${tent.foot}" Floor)`;
      const metaDescription = `Scale top-down breakdown of ${angle.kw} for ${tent.name} (${tent.head}" head, ${tent.foot}" foot, ${tent.len}" length), including wall slope loss and pack room.`;

      const added = registerItem({
        type: "informational",
        cluster: cfg.id,
        slug,
        primaryKeyword,
        secondaryKeywords: [
          `${tent.name.toLowerCase()} floor plan reading`,
          `${tent.head} to ${tent.foot} inch taper math`,
          `${tent.name.toLowerCase()} gear storage room`,
          `${tent.len} inch floor length pad clearance`,
        ],
        searchIntentSummary: `Educational floor-plan geometry and backpack space guide for ${tent.name}.`,
        title,
        metaDescription,
        relatedClusterSlugs: [],
        amazonProductFocus: `Matched Sleeping Pads & Couplers for ${tent.name}`,
        minWords: 850,
        targetWords: "900-1300",
        requiresImage: false,
        uniqueVisualBrief: null,
        tentSpec: { name: tent.name, head: tent.head, foot: tent.foot, len: tent.len },
      });
      if (added) infoNeeded--;
    }
  }

  if (transNeeded !== 0 || infoNeeded !== 0) {
    throw new Error(
      `Cluster ${cfg.id} shortfall: transNeeded=${transNeeded}, infoNeeded=${infoNeeded}`
    );
  }
}

// 3. Deterministic Zero-Orphan Interlinking Ring per Cluster
// Every informational article links to 2 transactional + 2 sibling informational pages in the same cluster;
// Every transactional article links to 2 sibling transactional + 2 informational pages in the same cluster.
const byCluster = new Map();
for (const item of plan) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, { trans: [], info: [] });
  byCluster.get(item.cluster)[item.type === "transactional" ? "trans" : "info"].push(item);
}

for (const [, bucket] of byCluster.entries()) {
  const T = bucket.trans;
  const I = bucket.info;

  for (let i = 0; i < T.length; i++) {
    const t = T[i];
    const rel = [
      T[(i + 1) % T.length].slug,
      T[(i + 2) % T.length].slug,
      I[i % I.length].slug,
      I[(i + 1) % I.length].slug,
    ];
    t.relatedClusterSlugs = [...new Set(rel)].filter((s) => s !== t.slug);
  }

  for (let j = 0; j < I.length; j++) {
    const inf = I[j];
    const rel = [
      T[j % T.length].slug,
      T[(j + 1) % T.length].slug,
      I[(j + 1) % I.length].slug,
      I[(j + 2) % I.length].slug,
    ];
    inf.relatedClusterSlugs = [...new Set(rel)].filter((s) => s !== inf.slug);
  }
}

// Save compact 1-line-per-object JSON array
const lines = [
  "[",
  ...plan.map((it, idx) => `  ${JSON.stringify(it)}${idx < plan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

const transCount = plan.filter((i) => i.type === "transactional").length;
const infoCount = plan.filter((i) => i.type === "informational").length;
const imgCount = plan.filter((i) => i.requiresImage === true).length;

console.log(
  `Built data/seo-plan.json: ${plan.length} URLs (${transCount} transactional, ${infoCount} informational, ${imgCount} requiresImage:true).`
);
