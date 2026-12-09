export type ProductCategory =
  | "Disposable Vapes"
  | "Pod Systems"
  | "Starter Kits"
  | "Premium E-Liquids"
  | "Coils & Pods";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  capacityLabel: string;
  badge?: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  specs: ProductSpec[];
  featured?: boolean;
}

export const productCategories: Array<{ label: ProductCategory | "All"; count?: number }> = [
  { label: "All" },
  { label: "Disposable Vapes" },
  { label: "Pod Systems" },
  { label: "Starter Kits" },
  { label: "Premium E-Liquids" },
  { label: "Coils & Pods" },
];

export const catalogProducts: ProductItem[] = [
  {
    slug: "elfbar-bc5000-disposable-vape-grape-energy",
    name: "Elfbar BC5000 Disposable Vape (Grape Energy)",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    capacityLabel: "5,000 Puffs",
    badge: "BESTSELLER",
    image: "/images/product-disposable-orange.jpg",
    imageAlt: "Elfbar BC5000 Disposable Vape Grape Energy available at Vape Shop Jaipur",
    shortDescription:
      "Pre-filled 13ml authentic e-liquid with rechargeable 650mAh Type-C battery and dual mesh coil.",
    overview:
      "The Elfbar BC5000 Grape Energy disposable vape delivers crisp sweet grape layered with refreshing energy notes. Built with an ergonomic flagon form factor, Type-C rechargeable 650mAh cell, and dual mesh heating architecture for consistent flavor output.",
    highlights: [
      "Authentic Scratch & Scan QR Code",
      "Dual Mesh Coil technology for consistent rich flavor",
      "Ergonomic flagon pocket-friendly design",
      "Type-C fast rechargeable 650mAh battery",
      "Up to 5,000 smooth puffs",
    ],
    specs: [
      { label: "E-liquid Capacity", value: "13.0 ml" },
      { label: "Battery Capacity", value: "650 mAh Rechargeable" },
      { label: "Nicotine Strength", value: "5% (50mg)" },
      { label: "Puff Count", value: "Up to 5,000 Puffs" },
      { label: "Charging Port", value: "Type-C USB" },
    ],
    featured: true,
  },
  {
    slug: "nasty-bolt-50k-hyper-puff-disposable",
    name: "Nasty Bolt 50K Hyper Puff Disposable Vape",
    brand: "NASTY",
    category: "Disposable Vapes",
    capacityLabel: "50,000 Puffs",
    badge: "HIGH PUFF",
    image: "/images/product-disposable-orange.jpg",
    imageAlt: "Nasty Bolt 50K Hyper Puff Disposable Vape in Jaipur",
    shortDescription:
      "High-capacity dual-mode disposable device with digital display and adjustable airflow control.",
    overview:
      "Engineered for longevity and bold fruit-ice blends, the Nasty Bolt 50K features a clear OLED e-liquid & battery indicator, dual mesh coils, and rapid Type-C rechargeability.",
    highlights: [
      "Original Nasty QR security seal",
      "Smart screen for e-liquid and battery status",
      "Dual output modes (Normal & Boost)",
      "Precision adjustable airflow slider",
    ],
    specs: [
      { label: "Puff Rating", value: "Up to 50,000 Puffs" },
      { label: "Coil Type", value: "Dual Mesh Architecture" },
      { label: "Display", value: "Digital E-Liquid & Battery Screen" },
      { label: "Charging Port", value: "Type-C Fast Charge" },
    ],
    featured: true,
  },
  {
    slug: "lost-mary-mt35000-turbo-pineapple-lime",
    name: "Lost Mary MT35000 Turbo (Pineapple Lime)",
    brand: "LOST MARY",
    category: "Disposable Vapes",
    capacityLabel: "35,000 Puffs",
    badge: "TURBO MODE",
    image: "/images/product-disposable-orange.jpg",
    imageAlt: "Lost Mary MT35000 Turbo Pineapple Lime disposable vape at Vape Shop Jaipur",
    shortDescription:
      "Smooth & Turbo dual power modes with Blend-In display and intense tropical citrus balance.",
    overview:
      "Lost Mary MT35000 Turbo pairs a sleek tactile chassis with a discreet blend-in screen and Turbo Mode for denser vapor production across thousands of puffs.",
    highlights: [
      "Verifiable Lost Mary authenticity code",
      "Smooth Mode (35K) & Turbo Mode",
      "Blend-in digital level indicator",
      "Type-C rechargeable battery",
    ],
    specs: [
      { label: "Puff Count", value: "Up to 35,000 Puffs" },
      { label: "Power Modes", value: "Smooth / Turbo" },
      { label: "Coil System", value: "Dual Mesh Coil" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
    featured: true,
  },
  {
    slug: "iget-bar-plus-10000-puffs-pod-kit",
    name: "iGET 10000 Puffs Disposable Pod Device",
    brand: "IGET",
    category: "Disposable Vapes",
    capacityLabel: "10,000 Puffs",
    badge: "POPULAR",
    image: "/images/product-disposable-orange.jpg",
    imageAlt: "iGET 10000 Puffs Disposable Pod Device in Jaipur",
    shortDescription:
      "Long-lasting flavor performance with sleek metallic finish and smooth draw-activated firing.",
    overview:
      "Built for dependable everyday convenience, the iGET 10000 Puffs series offers clean flavor separation, leak-resistant internal cotton, and a balanced MTL draw.",
    highlights: [
      "Official iGET anti-counterfeit hologram",
      "Smooth draw-activated airflow",
      "Compact metallic finish",
      "USB Type-C rechargeable",
    ],
    specs: [
      { label: "Puff Count", value: "Up to 10,000 Puffs" },
      { label: "Activation", value: "Auto-Draw" },
      { label: "Coil Type", value: "Mesh Coil" },
      { label: "Charging", value: "Type-C" },
    ],
    featured: true,
  },
  {
    slug: "lost-mary-bm6000-rechargeable-disposable",
    name: "Lost Mary BM6000 Rechargeable Disposable",
    brand: "LOST MARY",
    category: "Disposable Vapes",
    capacityLabel: "6,000 Puffs",
    image: "/images/product-disposable-orange.jpg",
    imageAlt: "Lost Mary BM6000 Rechargeable Disposable Vape Jaipur",
    shortDescription:
      "Compact pocket box design with visible e-liquid window and QUAQ mesh flavor consistency.",
    overview:
      "The Lost Mary BM6000 combines a compact palm-friendly silhouette with a detachable rechargeable battery and QUAQ mesh atomization.",
    highlights: [
      "Official QR verification sticker",
      "Visible e-liquid reservoir",
      "QUAQ mesh coil clarity",
      "Type-C rechargeable power unit",
    ],
    specs: [
      { label: "Puff Count", value: "Up to 6,000 Puffs" },
      { label: "Coil Tech", value: "QUAQ Mesh" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    slug: "uwell-caliburn-g3-pro-pod-system",
    name: "Uwell Caliburn G3 Pro Refillable Pod Kit",
    brand: "UWELL",
    category: "Pod Systems",
    capacityLabel: "35W Max • 1000mAh",
    badge: "PRO PICK",
    image: "/images/product-pod-system.jpg",
    imageAlt: "Uwell Caliburn G3 Pro Pod System available in Jaipur",
    shortDescription:
      "Full-screen dynamic UI pod kit with fine airflow control and Pro-FOCS G3 leak-resistant cartridges.",
    overview:
      "Uwell Caliburn G3 Pro elevates refillable pod systems with a full-face LCD screen, up to 35W output, stepless airflow adjustment, and full compatibility with G3 integrated-coil cartridges.",
    highlights: [
      "100% genuine Uwell scratch verification",
      "Full-screen dynamic wattage & puff UI",
      "1000mAh high-density battery with 2A Type-C",
      "Compatible with 0.4Ω, 0.6Ω & 0.9Ω G3 pods",
    ],
    specs: [
      { label: "Battery Capacity", value: "1000 mAh" },
      { label: "Output Power", value: "Max 35W Adjustable" },
      { label: "Pod Capacity", value: "2.5 ml / 3.0 ml" },
      { label: "Charging", value: "5V/2A USB Type-C" },
    ],
    featured: true,
  },
  {
    slug: "vaporesso-xros-4-mini-pod-kit",
    name: "Vaporesso XROS 4 Mini Pod System",
    brand: "VAPORESSO",
    category: "Pod Systems",
    capacityLabel: "1000mAh • COREX 2.0",
    badge: "BESTSELLER",
    image: "/images/product-pod-system.jpg",
    imageAlt: "Vaporesso XROS 4 Mini Pod System at Vape Shop Jaipur",
    shortDescription:
      "All-aluminum unibody pod device powered by COREX 2.0 mesh heating and SSS leak-resistant pods.",
    overview:
      "Compact, durable, and built for nicotine salts or 50/50 freebase blends, the Vaporesso XROS 4 Mini works across the entire XROS pod family with crisp top-fill convenience.",
    highlights: [
      "Official Vaporesso verification seal",
      "COREX 2.0 rapid-heating mesh pods",
      "Precise MTL-to-RDL airflow slider",
      "1000mAh battery in slim aluminum body",
    ],
    specs: [
      { label: "Battery Capacity", value: "1000 mAh" },
      { label: "Pod Compatibility", value: "All XROS Series Pods" },
      { label: "Filling System", value: "Clamshell Top-Fill" },
      { label: "Charging", value: "USB Type-C" },
    ],
    featured: true,
  },
  {
    slug: "voopoo-argus-g2-pod-kit",
    name: "VOOPOO Argus G2 Refillable Pod Kit",
    brand: "VOOPOO",
    category: "Pod Systems",
    capacityLabel: "30W • 1000mAh",
    image: "/images/product-pod-system.jpg",
    imageAlt: "VOOPOO Argus G2 Pod Kit Jaipur",
    shortDescription:
      "0.96-inch color display pod system featuring iCOSM flavor code top-fill cartridges.",
    overview:
      "VOOPOO Argus G2 delivers smooth sensory feedback, three power modes (Super, Smart, Eco), and long-lasting 3ml top-fill cartridges designed to prevent condensation leaks.",
    highlights: [
      "Verified VOOPOO security QR tag",
      "0.96-inch TFT interactive display",
      "30W Smart & Super output modes",
      "Argus Top-Fill Cartridge V2 compatible",
    ],
    specs: [
      { label: "Output Range", value: "5–30W" },
      { label: "Battery", value: "1000 mAh Built-In" },
      { label: "Pod Capacity", value: "3.0 ml Top-Fill" },
      { label: "Charging", value: "5V/2A Type-C" },
    ],
  },
  {
    slug: "uwell-caliburn-gk3-koko-pod-kit",
    name: "Uwell Caliburn GK3 (KOKO Series)",
    brand: "UWELL",
    category: "Pod Systems",
    capacityLabel: "25W • 900mAh",
    image: "/images/product-pod-system.jpg",
    imageAlt: "Uwell Caliburn GK3 KOKO Pod Kit in Jaipur",
    shortDescription:
      "Iconic square KOKO silhouette with retro-futuristic LCD display and dual airflow orientation.",
    overview:
      "Designed for lanyard carry and pocket ergonomics, Caliburn GK3 brings Uwell's ultrasonic welded leak-proof G3 pods into the beloved compact KOKO form factor.",
    highlights: [
      "Genuine Uwell hologram verification",
      "Compact square KOKO body with lanyard loop",
      "900mAh battery with Type-C fast charge",
      "2A fast recharge & Pro-FOCS flavor tech",
    ],
    specs: [
      { label: "Battery", value: "900 mAh" },
      { label: "Max Power", value: "25W" },
      { label: "Pod System", value: "Caliburn G3 Pods" },
    ],
  },
  {
    slug: "geekvape-b60-aegis-boost-2-kit",
    name: "Geekvape B60 (Aegis Boost 2) 60W Starter Kit",
    brand: "GEEKVAPE",
    category: "Starter Kits",
    capacityLabel: "60W • 2000mAh",
    badge: "IP68 RUGGED",
    image: "/images/product-starter-kit.jpg",
    imageAlt: "Geekvape B60 Aegis Boost 2 60W Starter Kit Jaipur",
    shortDescription:
      "IP68 water, dust, and shock-resistant tri-proof pod mod with AS-Chip 3.0 and B-Series coils.",
    overview:
      "Built for adult vapers wanting sub-ohm cloud density and rugged durability, Geekvape B60 packs a 2000mAh integrated battery, top-airflow leak-proof pod, and A-Lock safety switch.",
    highlights: [
      "Official Geekvape authentication QR",
      "IP68 tri-proof durability",
      "0.96-inch curved LED display + A-Lock",
      "Supports Geekvape B-Series mesh coils",
    ],
    specs: [
      { label: "Output Power", value: "5–60W" },
      { label: "Battery Capacity", value: "2000 mAh Built-In" },
      { label: "Pod Capacity", value: "5.0 ml Top Airflow" },
      { label: "Protection", value: "IP68 Water & Dust Resistant" },
    ],
    featured: true,
  },
  {
    slug: "vaporesso-armour-g-starter-kit",
    name: "Vaporesso Armour G 80W Pod Mod Kit",
    brand: "VAPORESSO",
    category: "Starter Kits",
    capacityLabel: "80W • 3000mAh",
    image: "/images/product-starter-kit.jpg",
    imageAlt: "Vaporesso Armour G 80W Pod Mod Starter Kit Jaipur",
    shortDescription:
      "Compact 80W DTL & RDL starter kit with 3000mAh Mega Batt and GTX mesh coil compatibility.",
    overview:
      "Vaporesso Armour G delivers all-day power in a surprisingly pocketable grip, using top-airflow GTX cartridges for clean sub-ohm or restricted-lung vaping.",
    highlights: [
      "Verified Vaporesso security code",
      "3000mAh high-density integrated battery",
      "AXON Chip Pulse & Eco modes",
      "Top airflow leak-prevention design",
    ],
    specs: [
      { label: "Output Power", value: "5–80W" },
      { label: "Battery", value: "3000 mAh" },
      { label: "Coils", value: "Vaporesso GTX Mesh" },
    ],
  },
  {
    slug: "pod-salt-uk-nicotine-salts-30ml",
    name: "Pod Salt UK Core Nicotine Salts (30ml)",
    brand: "POD SALT",
    category: "Premium E-Liquids",
    capacityLabel: "30ml • UK Formula",
    badge: "IMPORTED UK",
    image: "/images/product-eliquid.jpg",
    imageAlt: "Pod Salt UK Nicotine Salts 30ml E-Liquid at Vape Shop Jaipur",
    shortDescription:
      "Smooth UK-formulated 50VG/50PG nicotine salt e-liquids crafted specifically for refillable pod systems.",
    overview:
      "Pod Salt UK blends award-winning smooth nicotine salt chemistry with clean, balanced fruit, mint, and tobacco profiles ideal for Caliburn, XROS, and Argus pod kits.",
    highlights: [
      "Authentic UK-bottled Pod Salt seal",
      "Balanced 50VG / 50PG pod ratio",
      "Smooth throat hit with rapid absorption",
      "Compatible with 0.6Ω–1.2Ω pod cartridges",
    ],
    specs: [
      { label: "Bottle Size", value: "30 ml Child-Proof" },
      { label: "VG / PG Ratio", value: "50VG / 50PG" },
      { label: "Origin", value: "United Kingdom" },
      { label: "Best Paired With", value: "Refillable Pod Systems" },
    ],
    featured: true,
  },
  {
    slug: "caliburn-g3-xros-replacement-pods-coils",
    name: "Original Replacement Pods & Mesh Coils (Pack)",
    brand: "UWELL / VAPORESSO",
    category: "Coils & Pods",
    capacityLabel: "0.6Ω / 0.8Ω / 0.9Ω",
    image: "/images/product-coils-pods.jpg",
    imageAlt: "Genuine Uwell Caliburn G3 and Vaporesso XROS Replacement Pods Jaipur",
    shortDescription:
      "Factory-sealed replacement cartridges and mesh coils for Uwell Caliburn G3, Vaporesso XROS, VOOPOO Argus & Geekvape B-Series.",
    overview:
      "Keep your refillable pod kit tasting crisp with genuine OEM replacement pods and GTX / B-Series mesh coils stocked locally for fast Jaipur dispatch.",
    highlights: [
      "100% OEM factory-sealed blister packs",
      "Leak-resistant ultrasonic & SSS seals",
      "Multiple ohm resistances in stock",
      "Available for XROS, G3, Argus & Aegis",
    ],
    specs: [
      { label: "Resistances", value: "0.4Ω / 0.6Ω / 0.8Ω / 0.9Ω / 1.0Ω" },
      { label: "Compatibility", value: "Caliburn G3, XROS, Argus, B-Series" },
      { label: "Authenticity", value: "Factory Sealed QR Pack" },
    ],
    featured: true,
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return catalogProducts.find((item) => item.slug === slug);
}

export function getRelatedProducts(currentSlug: string, limit = 4): ProductItem[] {
  const current = getProductBySlug(currentSlug);
  const others = catalogProducts.filter((item) => item.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  const sameCategory = others.filter((item) => item.category === current.category);
  const differentCategory = others.filter((item) => item.category !== current.category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}
