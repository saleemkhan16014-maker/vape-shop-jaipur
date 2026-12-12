import {
  catalogProducts,
  type ProductCategory,
  type ProductItem,
} from "@/config/catalog";

export interface CategoryHub {
  category: ProductCategory;
  slug: string;
  shortLabel: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroSummary: string;
  editorialHeading: string;
  editorialParagraphs: string[];
  buyingChecklist: string[];
  faqs: Array<{ question: string; answer: string }>;
}

export const categoryHubs: CategoryHub[] = [
  {
    category: "Disposable Vapes",
    slug: "disposable-vapes-jaipur",
    shortLabel: "Disposable Vapes",
    seoTitle: "Disposable Vapes in Jaipur — Elf Bar, Lost Mary & iGET",
    seoDescription:
      "Shop 100% QR-verified disposable vapes in Jaipur from Elf Bar, Lost Mary, iGET & Nasty Bolt (5,000 to 50,000 puffs). Same-day discreet delivery across Jaipur. 18+.",
    h1: "Disposable Vapes in Jaipur — QR-Verified 5K to 50K+ Puffs",
    heroSummary:
      "Explore Jaipur's largest curated range of factory-sealed disposable vapes from Elf Bar, Lost Mary, iGET, Nasty, Yuoto, Geek Bar, Bang Box, and Al Fakher with same-day doorstep dispatch.",
    editorialHeading: "Choosing the Right Disposable Vape in Jaipur",
    editorialParagraphs: [
      "Disposable vapes are the most popular choice at Vape Shop Jaipur for adult buyers who want zero refilling, consistent mesh-coil flavor, and pocket-ready convenience. From compact 5,000-puff Elfbar BC5000 units to high-capacity 40,000–50,000 puff smart-screen disposables like ELFBAR Ice King, IGET Move B50000, and Nasty Bolt 50K, every model ships factory-sealed with an intact manufacturer scratch-off QR hologram.",
      "Jaipur's warm, dry climate means proper warehouse storage is critical so e-liquid inside pre-filled cotton wicks stays fresh and leak-free. Vape Shop Jaipur stores all disposable inventory in climate-regulated stock and dispatches directly across Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, Mansarovar, and all 302xxx pin codes in plain, unbranded boxes.",
    ],
    buyingChecklist: [
      "Check puff capacity (5,000–12,000 for slim portability vs 25,000–50,000 for multi-week value)",
      "Verify USB Type-C rechargeability on high-puff devices so battery life matches e-liquid capacity",
      "Look for dual-mesh or QUAQ mesh coils and adjustable airflow / ice control modes",
      "Always scan the outer box QR security code on the official brand portal before unsealing",
    ],
    faqs: [
      {
        question: "Which disposable vape is most popular in Jaipur right now?",
        answer:
          "Elfbar BC5000, ELFBAR Ice King 40K, Lost Mary MT35000 Turbo, IGET Move B50000, and Nasty Bolt 50K are top-requested models across Jaipur for flavor consistency and reliable USB Type-C charging.",
      },
      {
        question: "How do I verify a disposable vape bought from Vape Shop Jaipur?",
        answer:
          "Scratch the holographic sticker on the factory-sealed box and scan the QR code or enter the security digits on the manufacturer's official verification website. You can also check our step-by-step QR Verification Guide.",
      },
      {
        question: "Do you deliver disposable vapes same-day across Jaipur?",
        answer:
          "Yes. Confirmed 18+ orders placed during business hours (10:00 AM – 10:00 PM IST) qualify for same-day discreet dispatch across all 22 Jaipur zones and 302xxx pin codes.",
      },
    ],
  },
  {
    category: "Pod Systems",
    slug: "pod-systems-jaipur",
    shortLabel: "Pod Systems",
    seoTitle: "Pod Systems in Jaipur — Uwell Caliburn, Vaporesso & VOOPOO",
    seoDescription:
      "Buy authentic refillable pod systems in Jaipur including Uwell Caliburn G3 Pro, Vaporesso XROS 5, VOOPOO Argus & SMOK Nord. Same-day Jaipur dispatch. 18+.",
    h1: "Refillable Pod Systems in Jaipur — Uwell, Vaporesso & VOOPOO",
    heroSummary:
      "Upgrade to precision-engineered refillable pod kits in Jaipur with long-life batteries, leak-resistant top-fill cartridges, and full compatibility with 30ml nicotine salts.",
    editorialHeading: "Why Jaipur Adult Vapers Upgrade to Refillable Pod Kits",
    editorialParagraphs: [
      "Refillable pod systems offer dramatically better long-term value, customizable draw tightness (MTL to RDL), and cleaner flavor transitions than single-use devices. At Vape Shop Jaipur, we stock flagship refillable platforms including Uwell Caliburn (G3 Pro, G5 KOKO, GK3, AZ3), Vaporesso XROS (XROS 5, XROS 4 Mini, XROS 3 Mini), VOOPOO Argus & Vmate, and SMOK Nord series.",
      "Every pod kit includes genuine OEM cartridges inside sealed factory packaging, and we actively stock matching replacement pods and coils in Jaipur so you are never stuck waiting for out-of-state couriers when it is time to swap a cartridge.",
    ],
    buyingChecklist: [
      "Match coil resistance to your e-liquid: 0.8Ω–1.2Ω for 30ml nicotine salts, 0.4Ω–0.6Ω for airy RDL draws",
      "Prefer 1000mAh–1600mAh USB-C fast-charging batteries for full-day Jaipur commuting",
      "Choose top-fill or side-fill anti-leak cartridges with clear e-liquid windows",
      "Keep spare genuine pods on hand so you swap cartridges every 10–14 days for crisp flavor",
    ],
    faqs: [
      {
        question: "Which pod system is best for beginners in Jaipur?",
        answer:
          "Uwell Caliburn G3 Pro, Vaporesso XROS 4 Mini, and VOOPOO Argus G2 Mini are top beginner choices because they offer auto-draw activation, simple top-fill pods, and leak-resistant coil design.",
      },
      {
        question: "Are replacement pods available locally in Jaipur?",
        answer:
          "Yes! Vape Shop Jaipur stocks genuine replacement pods and mesh coils for Uwell Caliburn, Vaporesso XROS, VOOPOO Argus/PnP, and Geekvape Q systems for same-day local dispatch.",
      },
    ],
  },
  {
    category: "Starter Kits",
    slug: "starter-kits-jaipur",
    shortLabel: "Starter Kits & Mods",
    seoTitle: "Vape Starter Kits & Pod Mods in Jaipur — Geekvape & Vaporesso",
    seoDescription:
      "Shop original high-wattage vape starter kits and pod mods in Jaipur: Geekvape B60 Aegis Boost 2, Vaporesso Armour G 80W & VOOPOO Drag. Same-day delivery.",
    h1: "Vape Starter Kits & Pod Mods in Jaipur — High-Power Hardware",
    heroSummary:
      "Shop rugged, high-wattage pod mods and starter kits in Jaipur including Geekvape Aegis Boost 2 (B60), Vaporesso Armour G 80W, and VOOPOO Drag series with same-day dispatch.",
    editorialHeading: "Sub-Ohm & Pod Mod Starter Kits Built for Performance",
    editorialParagraphs: [
      "If you prefer denser vapor production, adjustable wattage control (30W–80W), IP68 dust-and-shock durability, and bigger e-liquid capacity, a dedicated pod mod starter kit outperforms slim disposables and mini pods. Vape Shop Jaipur curates proven flagship hardware from Geekvape, Vaporesso, and VOOPOO with matching GTX, PnP, and B-Series coils ready for dispatch.",
      "Our Jaipur team verifies every box's manufacturer security code and helps confirm battery specs, wattage ranges, and suitable e-liquid VG/PG ratios on WhatsApp before your parcel leaves our local hub.",
    ],
    buyingChecklist: [
      "Choose internal 2000mAh–3000mAh batteries (like Geekvape B60 / Armour G) for hassle-free Type-C charging",
      "Use 0.2Ω–0.4Ω mesh coils for 70VG/30PG freebase clouds or 0.6Ω–0.8Ω for balanced RDL/nic-salt use",
      "Look for top-airflow designs that minimize condensation and pocket leaks in warm weather",
    ],
    faqs: [
      {
        question: "What is the difference between a pod system and a starter mod kit?",
        answer:
          "Pod systems are ultra-compact (15W–35W) ideal for tight cigarette-like draws and nicotine salts, while starter mod kits (40W–80W) feature larger batteries, adjustable wattage screens, and sub-ohm mesh coils for bigger clouds.",
      },
      {
        question: "Can I get same-day delivery on Geekvape and Vaporesso kits in Jaipur?",
        answer:
          "Yes, all in-stock starter kits and pod mods qualify for same-day discreet Jaipur courier delivery across 302xxx pin codes.",
      },
    ],
  },
  {
    category: "Premium E-Liquids",
    slug: "nicotine-salts-e-liquids-jaipur",
    shortLabel: "Nicotine Salts & E-Liquids",
    seoTitle: "Nicotine Salts & E-Liquids in Jaipur — Pod Salt, Nasty & Elfliq",
    seoDescription:
      "Buy 100% authentic UK & imported 30ml nicotine salts and e-liquids in Jaipur: Pod Salt, Elfliq, Nasty Juice & Riot Squad. Same-day Jaipur dispatch. 18+.",
    h1: "Premium Nicotine Salts & E-Liquids in Jaipur — 30ml Bottles",
    heroSummary:
      "Discover factory-sealed 30ml nicotine salt e-liquids in Jaipur from Pod Salt, Elfliq by Elf Bar, and Nasty Juice — formulated for smooth throat hit and clean pod coil longevity.",
    editorialHeading: "Authentic Imported E-Liquids & Nicotine Salts in Jaipur",
    editorialParagraphs: [
      "Finding genuine, fresh-batch imported e-liquids in Jaipur without risking expired or counterfeit bottles is one of the biggest challenges for pod system users. Vape Shop Jaipur carries authentic 30ml nicotine salt blends from UK-formulated Pod Salt, official Elf Bar Elfliq salts, and Nasty Juice, stored away from heat and sunlight.",
      "Most 30ml nicotine salts feature a balanced 50VG/50PG ratio engineered specifically for low-wattage refillable pods (0.8Ω–1.2Ω), delivering crisp flavor without clogging cotton wicks.",
    ],
    buyingChecklist: [
      "Use 50VG/50PG nicotine salts only in 0.8Ω–1.2Ω pod systems (never high-wattage sub-ohm tanks)",
      "Pick 20mg/25mg for smooth everyday draws or 35mg/50mg only if you prefer a stronger hit",
      "Check batch seal and cap tamper ring before first refill",
    ],
    faqs: [
      {
        question: "Which pod devices work best with Pod Salt and Elfliq 30ml bottles?",
        answer:
          "Any 0.8Ω to 1.2Ω refillable pod kit — including Uwell Caliburn G3/G5/GK3, Vaporesso XROS 3/4/5, and VOOPOO Argus G2 Mini — works seamlessly with 50VG/50PG nicotine salts.",
      },
      {
        question: "How fast are e-liquids delivered within Jaipur?",
        answer:
          "Confirmed orders are dispatched same-day in plain, leak-protected discreet packaging across Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, and all Jaipur zones.",
      },
    ],
  },
  {
    category: "Coils & Pods",
    slug: "coils-and-pods-jaipur",
    shortLabel: "Coils & Pods",
    seoTitle: "Replacement Vape Coils & Pods in Jaipur — Caliburn, XROS & PnP",
    seoDescription:
      "Order original replacement vape coils & pods in Jaipur: Uwell Caliburn G3/A2 pods, Vaporesso XROS/GTX coils, VOOPOO PnP & Geekvape Q. Same-day delivery.",
    h1: "Original Replacement Vape Coils & Pods in Jaipur",
    heroSummary:
      "Keep your pod system tasting crisp with 100% genuine OEM replacement cartridges and mesh coils in Jaipur for Uwell Caliburn, Vaporesso XROS, VOOPOO Argus/PnP, and Geekvape.",
    editorialHeading: "Never Run Out of Genuine Replacement Pods & Coils in Jaipur",
    editorialParagraphs: [
      "Nothing ruins a great pod device faster than a burnt coil or cheap knockoff cartridge that leaks e-liquid onto battery contacts. Vape Shop Jaipur stocks factory-sealed multipacks of original replacement pods and mesh coils across the most popular platforms used in Jaipur — including Uwell Caliburn G3/A2/G2, Vaporesso XROS Corex & GTX, VOOPOO Argus Top-Fill & PnP, and Geekvape Q cartridges.",
      "Unsure which ohm rating or pod generation fits your device? Message our Jaipur WhatsApp desk with a quick photo of your device and we will verify exact compatibility before same-day dispatch.",
    ],
    buyingChecklist: [
      "Always prime a new pod or coil with e-liquid and wait 5–10 minutes before your first puff",
      "Match pod generation carefully (e.g., Caliburn G3 vs G2 vs A2 cartridges are not cross-compatible)",
      "Replace pods when flavor mutes or tastes slightly dry to protect your battery pins",
    ],
    faqs: [
      {
        question: "How can I check if a coil or pod fits my vape before ordering?",
        answer:
          "Send your device model name (or a photo) to our Jaipur WhatsApp desk (+91 74045 63603) and our team will confirm the exact compatible cartridge and ohm rating before dispatch.",
      },
      {
        question: "How long does a typical replacement pod last?",
        answer:
          "With authentic 50VG/50PG nicotine salts and proper priming, most genuine mesh pods last 10 to 14 days (roughly 20–30ml of e-liquid) before flavor begins to fade.",
      },
    ],
  },
];

export function getCategorySlug(category: ProductCategory): string {
  return (
    categoryHubs.find((hub) => hub.category === category)?.slug ??
    category.toLowerCase().replace(/[^a-z0-9]+/g, "-")
  );
}

export function getCategoryHubBySlug(slug: string): CategoryHub | undefined {
  return categoryHubs.find((hub) => hub.slug === slug);
}

export function getProductsByCategory(category: ProductCategory): ProductItem[] {
  return catalogProducts.filter((product) => product.category === category);
}

export interface BrandHub {
  brand: string;
  slug: string;
  displayName: string;
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  overview: string;
  verifyTip: string;
  products: ProductItem[];
}

interface BrandMetaOverride {
  displayName?: string;
  tagline: string;
  overview: string;
  verifyTip: string;
}

const brandMetaOverrides: Record<string, BrandMetaOverride> = {
  ELFBAR: {
    displayName: "Elf Bar (ELFBAR)",
    tagline: "BC5000, Ice King 40K, Raya D3 Pro & QUAQ Mesh Disposables",
    overview:
      "Elf Bar is Jaipur's #1 most requested disposable vape brand, known for ultra-consistent QUAQ mesh heating, balanced fruit-ice formulations, and reliable Type-C rechargeability across compact BC5000/BC10000 and high-capacity Ice King 40K / Raya D3 Pro models.",
    verifyTip:
      "Scratch the holographic QR label on your Elf Bar box and scan directly on elfbar.com/verify to confirm factory authenticity.",
  },
  IGET: {
    displayName: "iGET",
    tagline: "iGET 10000 Puffs & Move B50000 High-Capacity Disposables",
    overview:
      "iGET delivers dependable draw-activated disposables built for smooth all-day nicotine satisfaction and clean iced fruit profiles. Vape Shop Jaipur stocks both classic iGET 10000 bars and the newer 50,000-puff Move B50000 smart series.",
    verifyTip:
      "Verify every sealed iGET unit by scanning the anti-counterfeit sticker at igetvape.com authentication.",
  },
  UWELL: {
    displayName: "Uwell Caliburn",
    tagline: "Caliburn G3 Pro, G5 KOKO, GK3 & Pro-FOCS Pod Systems",
    overview:
      "Uwell's Caliburn lineup sets the benchmark for crisp MTL flavor using Pro-FOCS flavor technology and leak-resistant cartridges. We stock complete kits alongside genuine Caliburn G3, G2, and A2 replacement pods and coils in Jaipur.",
    verifyTip:
      "Scratch the security strip on the Uwell package and validate the serial number on myuwell.com.",
  },
  VAPORESSO: {
    displayName: "Vaporesso",
    tagline: "XROS 5, XROS 4 Mini, XROS 3 Mini & Armour G 80W Kits",
    overview:
      "Vaporesso combines SSS leak-resistant architecture with COREX heating technology for extended pod longevity and smooth vapor output across both compact XROS pod systems and powerful Armour G pod mods.",
    verifyTip:
      "Scan the green/silver security hologram QR code on Vaporesso boxes to confirm authenticity via vaporesso.com.",
  },
  VOOPOO: {
    displayName: "VOOPOO",
    tagline: "Argus G2, Argus G2 Mini, Vmate Pro & Drag H40 Kits",
    overview:
      "Powered by fast-firing GENE chips and iCOSM flavor interpretation, VOOPOO's Argus and Drag platforms give Jaipur vapers effortless adjustable wattage, top-fill convenience, and wide PnP coil flexibility.",
    verifyTip:
      "Verify the scratch security code on voopoo.com/check before unsealing your device or pod pack.",
  },
  NASTY: {
    displayName: "Nasty Juice & Bolt",
    tagline: "Bolt 50K Hyper Puff Disposables & 30ml Salt Nic E-Liquids",
    overview:
      "Famous worldwide for bold tropical mango, berry, and mint formulations, Nasty brings both 50,000-puff Bolt Hyper Puff disposables and 30ml Salt Nic bottles to Jaipur with same-day dispatch.",
    verifyTip:
      "Scan the Nasty Verify security seal on the carton to confirm official batch authenticity.",
  },
  "LOST MARY": {
    displayName: "Lost Mary",
    tagline: "MT35000 Turbo, BM6000 & MO20000 Pro Disposables",
    overview:
      "Designed by the creators of Elf Bar, Lost Mary blends ergonomic tactile shells with Turbo/Smooth power switching and clear digital e-liquid displays for consistent flavor until the final puff.",
    verifyTip:
      "Scan the official Lost Mary security QR code on lostmary.com/verify to ensure genuine stock.",
  },
  GEEKVAPE: {
    displayName: "Geekvape",
    tagline: "Aegis B60 Boost 2 60W Pod Mod & Genuine Q Pods",
    overview:
      "Engineered with IP68 shock, water, and dust resistance, Geekvape Aegis hardware is built to endure heavy daily use while delivering dense sub-ohm and RDL flavor.",
    verifyTip:
      "Confirm the 12-digit scratch code at geekvape.com/verify on every sealed Geekvape kit or pod pack.",
  },
  "POD SALT": {
    displayName: "Pod Salt (UK)",
    tagline: "UK-Formulated 30ml Nicotine Salt E-Liquids",
    overview:
      "Manufactured in the UK using pharmaceutical-grade nicotine salts, Pod Salt delivers ultra-smooth throat hit and refined tobacco, menthol, and fruit profiles built for refillable pod systems.",
    verifyTip:
      "Check the tamper-evident seal and batch code on every sealed 30ml Pod Salt carton.",
  },
};

export function getBrandSlug(brand: string): string {
  const normalized = brand.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${normalized}-jaipur`;
}

export function getAllBrandHubs(): BrandHub[] {
  const brandMap = new Map<string, ProductItem[]>();
  for (const product of catalogProducts) {
    const existing = brandMap.get(product.brand) ?? [];
    existing.push(product);
    brandMap.set(product.brand, existing);
  }

  return Array.from(brandMap.entries()).map(([brand, products]) => {
    const slug = getBrandSlug(brand);
    const meta = brandMetaOverrides[brand];
    const displayName = meta?.displayName ?? brand;
    const tagline =
      meta?.tagline ?? `Original ${brand} Vapes, Pods & Accessories in Jaipur`;
    const overview =
      meta?.overview ??
      `Shop 100% authentic factory-sealed ${brand} products at Vape Shop Jaipur. Every ${brand} unit includes intact manufacturer QR security verification and qualifies for same-day discreet delivery across Jaipur 302xxx pin codes.`;
    const verifyTip =
      meta?.verifyTip ??
      `Scratch the original ${brand} hologram sticker on the box and verify the security code on the official manufacturer portal prior to first use.`;

    return {
      brand,
      slug,
      displayName,
      tagline,
      seoTitle: `${displayName} in Jaipur — Original Stock & Delivery`,
      seoDescription: `Buy 100% genuine ${displayName} vapes & pods at Vape Shop Jaipur. ${products.length} verified product(s) with QR authentication & same-day Jaipur delivery. 18+.`,
      overview,
      verifyTip,
      products,
    };
  });
}

export function getBrandHubBySlug(slug: string): BrandHub | undefined {
  return getAllBrandHubs().find((hub) => hub.slug === slug);
}
