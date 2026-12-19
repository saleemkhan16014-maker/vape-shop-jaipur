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
  rank: number;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  comparePrice?: number;
  capacityLabel: string;
  badge?: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  specs: ProductSpec[];
}

interface RawCatalogSeed {
  rank?: number;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  comparePrice?: number;
  capacityLabel: string;
  badge?: string;
  imageFile: string;
  shortDescription: string;
  specs: ProductSpec[];
}

export const productCategories: Array<{ label: ProductCategory | "All" }> = [
  { label: "All" },
  { label: "Disposable Vapes" },
  { label: "Pod Systems" },
  { label: "Starter Kits" },
  { label: "Premium E-Liquids" },
  { label: "Coils & Pods" },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getSavingsAmount(product: Pick<ProductItem, "price" | "comparePrice">): number {
  if (!product.comparePrice || product.comparePrice <= product.price) return 0;
  return product.comparePrice - product.price;
}

export function getDiscountPercent(product: Pick<ProductItem, "price" | "comparePrice">): number {
  if (!product.comparePrice || product.comparePrice <= product.price) return 0;
  return Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100);
}

const rawCatalogSeeds: RawCatalogSeed[] = [
  // New Top 8 Products (1 to 8)
  {
    slug: "iget-move-b50000-blueberry-raspberry-ice",
    name: "IGET Move B50000 Blueberry Raspberry Ice",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 2700,
    capacityLabel: "50,000 Puffs",
    badge: "NEW ARRIVAL",
    imageFile: "iget-move-b50000-blueberry-raspberry-ice-jaipur.webp",
    shortDescription:
      "50,000-puff IGET Move B50000 in Blueberry Raspberry Ice with smart display and dual mesh coils.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Flavor", value: "Blueberry Raspberry Ice" },
      { label: "Coil System", value: "Dual Mesh Coil" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },
  {
    slug: "elfbar-ice-king-40k-puffs-blue-razz-miami-mint",
    name: "ELFBAR Ice King 40K Puffs (Blue Razz / Miami Mint)",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 2500,
    capacityLabel: "40,000 Puffs",
    badge: "NEW ARRIVAL",
    imageFile: "elfbar-ice-king-40k-puffs-blue-razz-miami-mint-jaipur.webp",
    shortDescription:
      "Adjustable cooling-level Elfbar Ice King 40K Puffs available in Blue Razz Ice and Miami Mint.",
    specs: [
      { label: "Puff Count", value: "Up to 40,000 Puffs" },
      { label: "Flavors", value: "Blue Razz / Miami Mint" },
      { label: "Cooling Control", value: "5-Level Ice Adjustment" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },
  {
    slug: "iget-move-b50000-cherry-berry-ice",
    name: "IGET Move B50000 Cherry Berry Ice",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 2700,
    capacityLabel: "50,000 Puffs",
    badge: "NEW ARRIVAL",
    imageFile: "iget-move-b50000-cherry-berry-ice-jaipur.webp",
    shortDescription:
      "Sweet cherry and mixed berry cooling blend rated up to 50,000 smooth puffs with Type-C recharge.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Flavor", value: "Cherry Berry Ice" },
      { label: "Coil System", value: "Dual Mesh" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },
  {
    slug: "iget-b5000-blueberry-ice-40k-digital-display",
    name: "IGET B5000 Blueberry Ice (40K Digital Display)",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 2500,
    capacityLabel: "40,000 Puffs",
    badge: "NEW ARRIVAL",
    imageFile: "iget-b5000-blueberry-ice-40k-digital-display-jaipur.webp",
    shortDescription:
      "40K digital display IGET B5000 Blueberry Ice featuring crisp juice/battery readout and Type-C charge.",
    specs: [
      { label: "Puff Count", value: "Up to 40,000 Puffs" },
      { label: "Flavor", value: "Blueberry Ice" },
      { label: "Display", value: "40K Digital Screen" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },
  {
    slug: "iget-move-b50000-2-in-1-strawberry-kiwi-watermelon",
    name: "IGET Move B50000 2-in-1 (Strawberry Kiwi & Watermelon)",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 2700,
    capacityLabel: "50,000 Puffs • 2-in-1",
    badge: "2-IN-1 NEW",
    imageFile: "iget-move-b50000-2-in-1-strawberry-kiwi-watermelon-jaipur.webp",
    shortDescription:
      "Dual-flavor IGET Move B50000 switching seamlessly between Strawberry Kiwi and Watermelon.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Flavors", value: "Strawberry Kiwi & Watermelon" },
      { label: "Mode", value: "2-in-1 Dual Flavor" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },
  {
    slug: "elfbar-raya-d1-blue-razz-ice",
    name: "ELFBAR Raya D1 Blue Razz Ice",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 2000,
    capacityLabel: "13,000 Puffs",
    badge: "NEW ARRIVAL",
    imageFile: "elfbar-raya-d1-blue-razz-ice-jaipur.webp",
    shortDescription:
      "Vibrant Blue Razz Ice Elfbar Raya D1 featuring side digital status screen and Sunit mesh heating.",
    specs: [
      { label: "Puff Count", value: "Up to 13,000 Puffs" },
      { label: "Flavor", value: "Blue Razz Ice" },
      { label: "Display", value: "Side Digital Indicator" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },
  {
    slug: "iget-move-b50000-2-in-1-original-blue-monster",
    name: "IGET Move B50000 2-in-1 (Original & Blue Monster)",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 2700,
    capacityLabel: "50,000 Puffs • 2-in-1",
    badge: "2-IN-1 NEW",
    imageFile: "iget-move-b50000-2-in-1-original-blue-monster-jaipur.webp",
    shortDescription:
      "Dual-tank IGET Move B50000 pairing classic Original and refreshing Blue Monster energy profiles.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Flavors", value: "Original & Blue Monster" },
      { label: "Mode", value: "2-in-1 Dual Flavor" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },
  {
    slug: "iget-b5000-strawberry-raspberry",
    name: "IGET B5000 Strawberry Raspberry",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 2500,
    capacityLabel: "40,000 Puffs",
    badge: "NEW ARRIVAL",
    imageFile: "iget-b5000-strawberry-raspberry-jaipur.webp",
    shortDescription:
      "Balanced sweet strawberry and tart raspberry blend with digital screen and USB-C fast charging.",
    specs: [
      { label: "Puff Count", value: "Up to 40,000 Puffs" },
      { label: "Flavor", value: "Strawberry Raspberry" },
      { label: "Coil System", value: "Mesh Coil" },
      { label: "Charging Port", value: "USB Type-C" },
    ],
  },

  // Previous Top 1 to 25 (kept strictly in exact order)
  {
    rank: 1,
    slug: "elfbar-bc5000-disposable-vape-grape-energy",
    name: "Elfbar BC5000 Disposable Vape (Grape Energy)",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 1399,
    comparePrice: 1800,
    capacityLabel: "5,000 Puffs",
    badge: "BESTSELLER",
    imageFile: "elfbar-bc5000-disposable-vape-grape-energy-jaipur.jpg",
    shortDescription:
      "Pre-filled 13ml authentic e-liquid with rechargeable 650mAh Type-C battery and dual mesh coil.",
    specs: [
      { label: "E-liquid Capacity", value: "13.0 ml" },
      { label: "Battery Capacity", value: "650 mAh Rechargeable" },
      { label: "Nicotine Strength", value: "5% (50mg)" },
      { label: "Puff Count", value: "Up to 5,000 Puffs" },
      { label: "Charging Port", value: "Type-C USB" },
    ],
  },
  {
    rank: 2,
    slug: "nasty-bolt-50k-hyper-puff-disposable-vape",
    name: "Nasty Bolt 50K Hyper Puff Disposable Vape",
    brand: "NASTY",
    category: "Disposable Vapes",
    price: 2599,
    comparePrice: 3400,
    capacityLabel: "50,000 Puffs",
    badge: "HIGH PUFF",
    imageFile: "nasty-bolt-50k-hyper-puff-disposable-vape-jaipur.jpg",
    shortDescription:
      "High-capacity dual-mode disposable device with smart digital display and adjustable airflow.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Coil System", value: "Dual Mesh Coil" },
      { label: "Display", value: "Digital E-Liquid & Battery" },
      { label: "Charging Port", value: "Type-C Fast Charge" },
    ],
  },
  {
    rank: 3,
    slug: "lost-mary-mt35000-turbo-disposable-vape-pineapple-lime",
    name: "Lost Mary MT35000 Turbo Disposable Vape (Pineapple Lime)",
    brand: "LOST MARY",
    category: "Disposable Vapes",
    price: 2399,
    comparePrice: 3000,
    capacityLabel: "35,000 Puffs",
    badge: "TURBO MODE",
    imageFile: "lost-mary-mt35000-turbo-pineapple-lime-jaipur.jpg",
    shortDescription:
      "Smooth & Turbo dual output modes with blend-in digital screen and crisp tropical citrus flavor.",
    specs: [
      { label: "Puff Count", value: "Up to 35,000 Puffs" },
      { label: "Output Modes", value: "Smooth / Turbo" },
      { label: "Coil Tech", value: "Dual Mesh" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 4,
    slug: "iget-10000-puffs-disposable-pod-device",
    name: "iGET 10000 Puffs Disposable Pod Device",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 1699,
    comparePrice: 2200,
    capacityLabel: "10,000 Puffs",
    badge: "POPULAR",
    imageFile: "iget-10000-puffs-disposable-pod-jaipur.jpg",
    shortDescription:
      "Long-lasting flavor delivery with sleek metallic finish and smooth draw-activated firing.",
    specs: [
      { label: "Puff Count", value: "Up to 10,000 Puffs" },
      { label: "Activation", value: "Auto-Draw" },
      { label: "Coil Type", value: "Mesh Coil" },
      { label: "Charging", value: "Type-C USB" },
    ],
  },
  {
    rank: 5,
    slug: "geekvape-b60-aegis-boost-2-60w-pod-mod-kit",
    name: "Geekvape B60 (Aegis Boost 2) 60W Pod Mod Kit",
    brand: "GEEKVAPE",
    category: "Starter Kits",
    price: 4499,
    comparePrice: 5500,
    capacityLabel: "60W • 2000mAh",
    badge: "IP68 RUGGED",
    imageFile: "geekvape-b60-aegis-boost-2-60w-kit-jaipur.jpg",
    shortDescription:
      "IP68 water, dust & shock-resistant tri-proof pod mod with 2000mAh battery and B-Series coils.",
    specs: [
      { label: "Output Power", value: "5–60W" },
      { label: "Battery Capacity", value: "2000 mAh Built-In" },
      { label: "Pod Capacity", value: "5.0 ml Top Airflow" },
      { label: "Durability", value: "IP68 Tri-Proof" },
    ],
  },
  {
    rank: 6,
    slug: "lost-mary-bm6000-disposable-vape-power-display-screen",
    name: "Lost Mary BM6000 Disposable Vape (Power Display Screen)",
    brand: "LOST MARY",
    category: "Disposable Vapes",
    price: 1399,
    comparePrice: 1950,
    capacityLabel: "6,000 Puffs",
    imageFile: "lost-mary-bm6000-disposable-vape-jaipur.jpg",
    shortDescription:
      "Compact box design featuring power display screen, QUAQ mesh atomization, and Type-C battery.",
    specs: [
      { label: "Puff Count", value: "Up to 6,000 Puffs" },
      { label: "Display", value: "Power Display Screen" },
      { label: "Coil Tech", value: "QUAQ Mesh" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 7,
    slug: "elfbar-af5000-rechargeable-disposable-vape",
    name: "Elfbar AF5000 Rechargeable Disposable Vape",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 1299,
    comparePrice: 1800,
    capacityLabel: "5,000 Puffs",
    imageFile: "elfbar-af5000-rechargeable-disposable-vape-jaipur.jpg",
    shortDescription:
      "Sleek QUAQ mesh rechargeable disposable engineered for crisp flavor consistency across 5,000 puffs.",
    specs: [
      { label: "Puff Count", value: "Up to 5,000 Puffs" },
      { label: "Coil Tech", value: "QUAQ Mesh" },
      { label: "Battery", value: "650 mAh Type-C" },
    ],
  },
  {
    rank: 8,
    slug: "voopoo-drag-vmate-pod-limited-edition-dual-device-gift-set",
    name: "VOOPOO Drag & VMATE Pod Limited Edition Dual Device Gift Set",
    brand: "VOOPOO",
    category: "Starter Kits",
    price: 4400,
    comparePrice: 5500,
    capacityLabel: "Dual Device Set",
    badge: "GIFT SET",
    imageFile: "voopoo-drag-vmate-pod-gift-set-jaipur.jpg",
    shortDescription:
      "Collector dual-device bundle combining VOOPOO Drag performance and VMATE sleek pod portability.",
    specs: [
      { label: "Included Devices", value: "Drag + VMATE Pod" },
      { label: "Chipset", value: "GENE Smart Chip" },
      { label: "Edition", value: "Limited Gift Box" },
    ],
  },
  {
    rank: 9,
    slug: "voopoo-argus-top-fill-pod-cartridge-v2-3ml-07-pack-of-3",
    name: "VOOPOO Argus Top Fill Pod Cartridge V2 (3ml, 0.7Ω - Pack of 3)",
    brand: "VOOPOO",
    category: "Coils & Pods",
    price: 1500,
    comparePrice: 1999,
    capacityLabel: "3ml • 0.7Ω (Pack of 3)",
    imageFile: "voopoo-argus-top-fill-pod-v2-3pack-jaipur.jpg",
    shortDescription:
      "Genuine factory-sealed pack of 3 VOOPOO Argus V2 top-fill cartridges with leak-resistant iCOSM code.",
    specs: [
      { label: "Pack Size", value: "3 Cartridges" },
      { label: "Capacity", value: "3.0 ml Top-Fill" },
      { label: "Resistance", value: "0.7Ω Mesh" },
      { label: "Compatibility", value: "Argus G2, P2, Z, G2 Mini" },
    ],
  },
  {
    rank: 10,
    slug: "voopoo-argus-g2-mini-pod-kit-special-value-double-pack",
    name: "VOOPOO Argus G2 Mini Pod Kit (Special Value Double Pack)",
    brand: "VOOPOO",
    category: "Pod Systems",
    price: 2499,
    comparePrice: 3400,
    capacityLabel: "1200mAh • 30W",
    badge: "VALUE PACK",
    imageFile: "voopoo-argus-g2-mini-double-pack-jaipur.jpg",
    shortDescription:
      "Lightweight 1200mAh aluminum pod kit with stepless airflow control and top-fill Argus cartridges.",
    specs: [
      { label: "Battery", value: "1200 mAh" },
      { label: "Max Output", value: "30W Auto-Adjust" },
      { label: "Cartridge", value: "Argus Top-Fill 3ml" },
    ],
  },
  {
    rank: 11,
    slug: "uwell-caliburn-g4-mini-pod-system-kit",
    name: "Uwell Caliburn G4 Mini Pod System Kit",
    brand: "UWELL",
    category: "Pod Systems",
    price: 2600,
    comparePrice: 3300,
    capacityLabel: "35W • 1100mAh",
    imageFile: "uwell-caliburn-g4-mini-pod-kit-jaipur.jpg",
    shortDescription:
      "Ultra-compact next-gen Caliburn G4 Mini with PRO-FOCS 4.0 flavor tech and G-Pod compatibility.",
    specs: [
      { label: "Battery", value: "1100 mAh" },
      { label: "Max Power", value: "35W" },
      { label: "Flavor Tech", value: "PRO-FOCS 4.0" },
    ],
  },
  {
    rank: 12,
    slug: "uwell-caliburn-g5-koko-pod-system-1600mah-led-full-screen",
    name: "Uwell Caliburn G5 KOKO Pod System (1600mAh, LED Full Screen)",
    brand: "UWELL",
    category: "Pod Systems",
    price: 3099,
    comparePrice: 3900,
    capacityLabel: "1600mAh • LED Screen",
    badge: "NEW KOKO",
    imageFile: "uwell-caliburn-g5-koko-pod-system-jaipur.jpg",
    shortDescription:
      "High-capacity 1600mAh KOKO pod system with vibrant full-face LED screen and leak-proof G-Series pods.",
    specs: [
      { label: "Battery Capacity", value: "1600 mAh" },
      { label: "Display", value: "LED Full Screen" },
      { label: "Charging", value: "Type-C Fast Charge" },
    ],
  },
  {
    rank: 13,
    slug: "uwell-caliburn-g3-pro-35w-pod-system-full-screen-dynamic-ui",
    name: "Uwell Caliburn G3 Pro 35W Pod System (Full Screen Dynamic UI)",
    brand: "UWELL",
    category: "Pod Systems",
    price: 3199,
    comparePrice: 4000,
    capacityLabel: "35W • 1000mAh",
    badge: "PRO PICK",
    imageFile: "uwell-caliburn-g3-pro-35w-pod-system-jaipur.jpg",
    shortDescription:
      "Full-screen dynamic UI pod kit with fine airflow control and Pro-FOCS G3 leak-resistant cartridges.",
    specs: [
      { label: "Battery Capacity", value: "1000 mAh" },
      { label: "Output Power", value: "Max 35W Adjustable" },
      { label: "Compatible Pods", value: "Caliburn G3 0.4Ω / 0.6Ω / 0.9Ω" },
      { label: "Charging", value: "5V/2A USB Type-C" },
    ],
  },
  {
    rank: 14,
    slug: "uwell-caliburn-g3-pod-kit-25w-oled-screen-900mah",
    name: "Uwell Caliburn G3 Pod Kit (25W OLED Screen, 900mAh)",
    brand: "UWELL",
    category: "Pod Systems",
    price: 2699,
    comparePrice: 3400,
    capacityLabel: "25W • 900mAh",
    imageFile: "uwell-caliburn-g3-25w-oled-pod-kit-jaipur.jpg",
    shortDescription:
      "Sleek 25W OLED display pod kit with ultrasonic welded leak-free G3 pods and dual airflow orientation.",
    specs: [
      { label: "Output Power", value: "5–25W" },
      { label: "Battery", value: "900 mAh" },
      { label: "Display", value: "Crisp OLED Screen" },
    ],
  },
  {
    rank: 15,
    slug: "bang-box-30000-puffs-disposable-vape-led-smart-display",
    name: "Bang Box 30000 Puffs Disposable Vape (LED Smart Display & Boost Mode)",
    brand: "BANG BOX",
    category: "Disposable Vapes",
    price: 2499,
    comparePrice: 3200,
    capacityLabel: "30,000 Puffs",
    imageFile: "bang-box-30000-puffs-led-disposable-jaipur.jpg",
    shortDescription:
      "High-puff disposable featuring LED battery/juice smart display, Boost Mode, and dual mesh coil.",
    specs: [
      { label: "Puff Count", value: "Up to 30,000 Puffs" },
      { label: "Modes", value: "Regular & Boost" },
      { label: "Display", value: "LED Smart Screen" },
    ],
  },
  {
    rank: 16,
    slug: "uwell-caliburn-classic-pod-system-kit-original-edition",
    name: "Uwell Caliburn Classic Pod System Kit (Original Edition)",
    brand: "UWELL",
    category: "Pod Systems",
    price: 2699,
    comparePrice: 3400,
    capacityLabel: "Original Edition",
    imageFile: "uwell-caliburn-classic-pod-kit-jaipur.jpg",
    shortDescription:
      "Timeless slim aluminum alloy Caliburn Classic pod kit with dual button & auto-draw firing.",
    specs: [
      { label: "Chassis", value: "Slim Aluminum Alloy" },
      { label: "Activation", value: "Dual Firing Mechanism" },
      { label: "Pods", value: "Top-Fill Refillable" },
    ],
  },
  {
    rank: 17,
    slug: "vaporesso-gtx-one-pro-40w-starter-kit-with-gtx-tank",
    name: "Vaporesso GTX ONE Pro 40W Starter Kit with GTX Tank",
    brand: "VAPORESSO",
    category: "Starter Kits",
    price: 3299,
    comparePrice: 4200,
    capacityLabel: "40W • GTX Tank",
    imageFile: "vaporesso-gtx-one-pro-40w-kit-jaipur.jpg",
    shortDescription:
      "Refined 40W starter mod paired with the GTX Tank for smooth MTL and restricted DTL vaping.",
    specs: [
      { label: "Output Range", value: "5–40W" },
      { label: "Tank", value: "Vaporesso GTX Tank" },
      { label: "Coils", value: "GTX Mesh Series" },
    ],
  },
  {
    rank: 18,
    slug: "bang-box-30k-puffs-double-flavour-disposable-vape-dual-switch",
    name: "Bang Box 30K Puffs Double Flavour Disposable Vape (Dual Switch)",
    brand: "BANG BOX",
    category: "Disposable Vapes",
    price: 2499,
    comparePrice: 3200,
    capacityLabel: "30,000 Puffs • Dual",
    badge: "2-IN-1 FLAVOR",
    imageFile: "bang-box-30k-double-flavour-disposable-jaipur.jpg",
    shortDescription:
      "Switch effortlessly between two built-in flavors in one 30,000-puff rechargeable disposable device.",
    specs: [
      { label: "Puff Count", value: "Up to 30,000 Puffs" },
      { label: "Flavors", value: "Dual Switch 2-in-1" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 19,
    slug: "vaporesso-armour-g-80w-pod-mod-kit-built-in-battery",
    name: "Vaporesso Armour G 80W Pod Mod Kit (Built-in Battery)",
    brand: "VAPORESSO",
    category: "Starter Kits",
    price: 4499,
    comparePrice: 5500,
    capacityLabel: "80W • 3000mAh",
    badge: "80W POWER",
    imageFile: "vaporesso-armour-g-80w-pod-mod-kit-jaipur.jpg",
    shortDescription:
      "Compact 80W DTL & RDL pod mod with 3000mAh Mega Batt, AXON chip, and top-airflow GTX cartridges.",
    specs: [
      { label: "Output Power", value: "5–80W" },
      { label: "Battery", value: "3000 mAh Built-In" },
      { label: "Coils", value: "Vaporesso GTX Mesh" },
    ],
  },
  {
    rank: 20,
    slug: "smok-priv-n19-30w-starter-kit-1200mah-nord-dual-coil",
    name: "SMOK Priv N19 30W Starter Kit (1200mAh, Nord Dual Coil)",
    brand: "SMOK",
    category: "Starter Kits",
    price: 3399,
    comparePrice: 4200,
    capacityLabel: "30W • 1200mAh",
    imageFile: "smok-priv-n19-30w-starter-kit-jaipur.jpg",
    shortDescription:
      "Ergonomic 30W pocket starter kit with 4 wattage levels, 1200mAh cell, and Nord Vape Pen 19 tank.",
    specs: [
      { label: "Battery", value: "1200 mAh" },
      { label: "Power Modes", value: "M / S / N / H (up to 30W)" },
      { label: "Coils", value: "SMOK Nord Coils" },
    ],
  },
  {
    rank: 21,
    slug: "vaporesso-xros-3-mini-pod-system-kit-1000mah",
    name: "Vaporesso XROS 3 Mini Pod System Kit (1000mAh)",
    brand: "VAPORESSO",
    category: "Pod Systems",
    price: 3199,
    comparePrice: 3999,
    capacityLabel: "1000mAh • COREX",
    imageFile: "vaporesso-xros-3-mini-pod-kit-jaipur.jpg",
    shortDescription:
      "Ultra-reliable 1000mAh pocket pod system powered by COREX heating tech and SSS leak-resistant pods.",
    specs: [
      { label: "Battery", value: "1000 mAh" },
      { label: "Pod Compatibility", value: "All XROS Series Pods" },
      { label: "Filling", value: "Clamshell Top-Fill" },
    ],
  },
  {
    rank: 22,
    slug: "pod-salt-hit-the-spot-classic-tobacco-nic-salt-30ml",
    name: "Pod Salt Hit The Spot Classic Tobacco Nic Salt E-Liquid (30ml)",
    brand: "POD SALT",
    category: "Premium E-Liquids",
    price: 1499,
    comparePrice: 1900,
    capacityLabel: "30ml • UK Nic Salt",
    badge: "IMPORTED UK",
    imageFile: "pod-salt-classic-tobacco-30ml-jaipur.jpg",
    shortDescription:
      "Smooth UK-formulated 50VG/50PG classic tobacco nicotine salt crafted for refillable pod systems.",
    specs: [
      { label: "Bottle Size", value: "30 ml Child-Proof" },
      { label: "VG / PG Ratio", value: "50VG / 50PG" },
      { label: "Origin", value: "United Kingdom" },
    ],
  },
  {
    rank: 23,
    slug: "vaporesso-gtx-one-40w-starter-kit-full-colour-edition",
    name: "Vaporesso GTX ONE 40W Starter Kit (Full Colour Edition)",
    brand: "VAPORESSO",
    category: "Starter Kits",
    price: 3299,
    comparePrice: 4200,
    capacityLabel: "40W • 2000mAh",
    imageFile: "vaporesso-gtx-one-40w-full-colour-jaipur.jpg",
    shortDescription:
      "User-friendly 40W MTL starter kit with 2000mAh battery, anti-skid grip, and GTX 18 tank.",
    specs: [
      { label: "Battery", value: "2000 mAh" },
      { label: "Output", value: "5–40W Adjustable" },
      { label: "Tank", value: "GTX Tank 18" },
    ],
  },
  {
    rank: 24,
    slug: "uwell-caliburn-g3-pro-colors-edition",
    name: "Uwell Caliburn G3 Pro Colors Edition (Emerald, Gold, Rose Pink)",
    brand: "UWELL",
    category: "Pod Systems",
    price: 3199,
    comparePrice: 4000,
    capacityLabel: "35W • Colors Edition",
    imageFile: "uwell-caliburn-g3-pro-colors-jaipur.jpg",
    shortDescription:
      "Limited metallic finishes of the 35W Caliburn G3 Pro with full-screen UI and stepless airflow.",
    specs: [
      { label: "Finishes", value: "Emerald, Gold, Rose Pink" },
      { label: "Output", value: "Max 35W" },
      { label: "Battery", value: "1000 mAh Type-C" },
    ],
  },
  {
    rank: 25,
    slug: "nasty-bolt-50k-hyper-puff-twin-flavors-edition",
    name: "Nasty Bolt 50K Hyper Puff Twin Flavors Edition (Watermelon & Blueberry Ice)",
    brand: "NASTY",
    category: "Disposable Vapes",
    price: 2599,
    comparePrice: 3400,
    capacityLabel: "50,000 Puffs • Twin",
    badge: "TWIN EDITION",
    imageFile: "nasty-bolt-50k-twin-flavors-jaipur.jpg",
    shortDescription:
      "Special twin-flavor Nasty Bolt 50K pairing refreshing Watermelon Ice and Blueberry Ice.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Flavors", value: "Watermelon & Blueberry Ice" },
      { label: "Charging", value: "Type-C Fast Charge" },
    ],
  },

  // Rest 26 to 52
  {
    rank: 26,
    slug: "ebcreate-bc5000-disposable-pod-device-us-edition",
    name: "EBCREATE BC5000 Disposable Pod Device (US Edition)",
    brand: "EBCREATE",
    category: "Disposable Vapes",
    price: 1350,
    comparePrice: 1800,
    capacityLabel: "5,000 Puffs",
    imageFile: "ebcreate-bc5000-us-edition-jaipur.webp",
    shortDescription:
      "Authentic US-Edition EBCREATE BC5000 with dual coil flavor clarity and Type-C rechargeable cell.",
    specs: [
      { label: "Puff Count", value: "Up to 5,000 Puffs" },
      { label: "Battery", value: "650 mAh Type-C" },
      { label: "Edition", value: "US Edition" },
    ],
  },
  {
    rank: 27,
    slug: "geek-bar-burj-80000-disposable-vape",
    name: "Geek Bar Burj 80000 Disposable Vape",
    brand: "GEEK BAR",
    category: "Disposable Vapes",
    price: 4000,
    comparePrice: 5200,
    capacityLabel: "80,000 Puffs",
    badge: "80K ULTRA",
    imageFile: "geek-bar-burj-80000-disposable-jaipur.webp",
    shortDescription:
      "Ultra-high 80,000-puff luxury Geek Bar disposable with smart screen and dual power control.",
    specs: [
      { label: "Puff Count", value: "Up to 80,000 Puffs" },
      { label: "Coil", value: "Dual Mesh Architecture" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 28,
    slug: "yuoto-digi-15000-disposable-vape",
    name: "Yuoto Digi 15000 Disposable Vape",
    brand: "YUOTO",
    category: "Disposable Vapes",
    price: 1900,
    comparePrice: 2500,
    capacityLabel: "15,000 Puffs",
    imageFile: "yuoto-digi-15000-disposable-jaipur.webp",
    shortDescription:
      "Digital screen 15,000-puff Yuoto disposable offering smooth fruit-ice draws and USB-C charging.",
    specs: [
      { label: "Puff Count", value: "Up to 15,000 Puffs" },
      { label: "Display", value: "Digital Indicator" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 29,
    slug: "geekvape-q-replacement-pod-cartridges-pack-of-3",
    name: "Geekvape Q Replacement Pod Cartridges (Pack of 3)",
    brand: "GEEKVAPE",
    category: "Coils & Pods",
    price: 1550,
    comparePrice: 1999,
    capacityLabel: "Pack of 3 Pods",
    imageFile: "geekvape-q-replacement-pods-3pack-jaipur.webp",
    shortDescription:
      "Original factory-sealed pack of 3 Geekvape Q top-fill cartridges for Sonder Q, Wenax Q & Aegis Q.",
    specs: [
      { label: "Pack Size", value: "3 Replacement Pods" },
      { label: "Filling", value: "Top-Fill Snap Cap" },
      { label: "Compatibility", value: "Geekvape Q Series" },
    ],
  },
  {
    rank: 30,
    slug: "elfliq-ice-king-nic-salts-premium-e-liquid",
    name: "Elfliq Ice King Nic Salts Premium E-Liquid",
    brand: "ELFLIQ",
    category: "Premium E-Liquids",
    price: 1550,
    comparePrice: 1999,
    capacityLabel: "30ml • Nic Salt",
    imageFile: "elfliq-ice-king-nic-salts-jaipur.webp",
    shortDescription:
      "Official Elf Bar Elfliq Ice King nicotine salt formulation bringing crisp cooling disposable flavors to pods.",
    specs: [
      { label: "Type", value: "Nicotine Salt E-Liquid" },
      { label: "Ratio", value: "50VG / 50PG" },
      { label: "Best For", value: "Refillable Pod Systems" },
    ],
  },
  {
    rank: 31,
    slug: "al-fakher-crown-bar-40k-megamax-disposable-vape",
    name: "Al Fakher Crown Bar 40K MegaMax Disposable Vape",
    brand: "AL FAKHER",
    category: "Disposable Vapes",
    price: 3150,
    comparePrice: 4200,
    capacityLabel: "40,000 Puffs",
    imageFile: "al-fakher-crown-bar-40k-megamax-jaipur.webp",
    shortDescription:
      "Rich shisha-inspired DTL 40,000-puff Crown Bar MegaMax with digital readout and leather-touch grip.",
    specs: [
      { label: "Puff Count", value: "Up to 40,000 Puffs" },
      { label: "Style", value: "Shisha DTL / RDL" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 32,
    slug: "geek-bar-clr-25k-50k-disposable-pod-device",
    name: "Geek Bar CLR 25K / 50K Disposable Pod Device",
    brand: "GEEK BAR",
    category: "Disposable Vapes",
    price: 3200,
    comparePrice: 4200,
    capacityLabel: "25K / 50K Puffs",
    imageFile: "geek-bar-clr-25k-50k-disposable-jaipur.webp",
    shortDescription:
      "Clear-tank dual-mode Geek Bar CLR switching between 25K Pulse and 50K Regular puff longevity.",
    specs: [
      { label: "Puff Modes", value: "25K Pulse / 50K Regular" },
      { label: "Tank", value: "Clear Visible E-Liquid" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 33,
    slug: "lost-mary-nera-fullview-70000-disposable-kit",
    name: "Lost Mary Nera FullView 70000 Disposable Kit",
    brand: "LOST MARY",
    category: "Disposable Vapes",
    price: 3300,
    comparePrice: 4600,
    capacityLabel: "70,000 Puffs",
    badge: "70K FULLVIEW",
    imageFile: "lost-mary-nera-fullview-70000-jaipur.webp",
    shortDescription:
      "Panoramic curved FullView display disposable engineered for up to 70,000 smooth puffs.",
    specs: [
      { label: "Puff Count", value: "Up to 70,000 Puffs" },
      { label: "Screen", value: "Curved FullView Display" },
      { label: "Charging", value: "Type-C Fast Charge" },
    ],
  },
  {
    rank: 34,
    slug: "voopoo-drag-h40-pro-pod-mod-kit",
    name: "VOOPOO Drag H40 Pro Pod Mod Kit",
    brand: "VOOPOO",
    category: "Starter Kits",
    price: 4500,
    comparePrice: 6200,
    capacityLabel: "40W • 1500mAh",
    imageFile: "voopoo-drag-h40-pro-pod-mod-jaipur.webp",
    shortDescription:
      "Compact 40W leather-wrapped Drag H40 Pro pod mod featuring PnP platform coils and 360° airflow.",
    specs: [
      { label: "Output Power", value: "5–40W" },
      { label: "Battery", value: "1500 mAh" },
      { label: "Coils", value: "VOOPOO PnP Platform" },
    ],
  },
  {
    rank: 35,
    slug: "nasty-juice-premium-salt-nic-30ml",
    name: "Nasty Juice Premium Salt Nic 30ML",
    brand: "NASTY",
    category: "Premium E-Liquids",
    price: 1550,
    comparePrice: 1999,
    capacityLabel: "30ml • Nic Salt",
    imageFile: "nasty-juice-premium-salt-nic-30ml-jaipur.webp",
    shortDescription:
      "Original Nasty Juice 30ml nicotine salt blends delivering bold fruit and cooling menthol profiles.",
    specs: [
      { label: "Bottle Size", value: "30 ml" },
      { label: "Ratio", value: "50VG / 50PG" },
      { label: "Compatibility", value: "Low-Wattage Pod Kits" },
    ],
  },
  {
    rank: 36,
    slug: "juul-starter-kit-device-4-pods",
    name: "JUUL Starter Kit (Device + 4 Pods)",
    brand: "JUUL",
    category: "Pod Systems",
    price: 2500,
    comparePrice: 3200,
    capacityLabel: "Device + 4 Pods",
    imageFile: "juul-starter-kit-4-pods-jaipur.webp",
    shortDescription:
      "Compact closed-pod JUUL Starter Kit complete with rechargeable device, USB dock, and 4 sealed pods.",
    specs: [
      { label: "Included", value: "JUUL Device + 4 Pods" },
      { label: "Activation", value: "Draw-Activated" },
      { label: "Form Factor", value: "Ultra-Slim Pocket Pod" },
    ],
  },
  {
    rank: 37,
    slug: "uoto-50000-puffs-disposable-vape",
    name: "Uoto 50000 Puffs Disposable Vape",
    brand: "YUOTO",
    category: "Disposable Vapes",
    price: 3300,
    comparePrice: 4200,
    capacityLabel: "50,000 Puffs",
    imageFile: "uoto-50000-puffs-disposable-jaipur.webp",
    shortDescription:
      "High-endurance 50,000-puff Yuoto disposable with dual mesh flavor delivery and Type-C port.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Coil", value: "Mesh Coil" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 38,
    slug: "vaporesso-xros-5-pod-system-kit",
    name: "Vaporesso XROS 5 Pod System Kit",
    brand: "VAPORESSO",
    category: "Pod Systems",
    price: 4500,
    comparePrice: 5400,
    capacityLabel: "1500mAh • COREX 3.0",
    badge: "LATEST XROS",
    imageFile: "vaporesso-xros-5-pod-kit-jaipur.webp",
    shortDescription:
      "Flagship XROS 5 pod system with 1500mAh fast-charge battery, HD display, and COREX 3.0 pods.",
    specs: [
      { label: "Battery", value: "1500 mAh" },
      { label: "Flavor Tech", value: "COREX 3.0" },
      { label: "Pod Compatibility", value: "Full XROS Family" },
    ],
  },
  {
    rank: 39,
    slug: "elfbar-nic-king-30000-disposable-pod-device",
    name: "Elfbar Nic King 30000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 2800,
    comparePrice: 3600,
    capacityLabel: "30,000 Puffs",
    imageFile: "elfbar-nic-king-30000-disposable-jaipur.webp",
    shortDescription:
      "Customizable cooling & nicotine-intensity Elfbar Nic King 30000 with vibrant digital screen.",
    specs: [
      { label: "Puff Count", value: "Up to 30,000 Puffs" },
      { label: "Control", value: "Adjustable Intensity Levels" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 40,
    slug: "uwell-caliburn-a2-pod-system",
    name: "Uwell Caliburn A2 Pod System",
    brand: "UWELL",
    category: "Pod Systems",
    price: 4000,
    comparePrice: 4800,
    capacityLabel: "15W • A2 Pods",
    imageFile: "uwell-caliburn-a2-pod-system-jaipur.webp",
    shortDescription:
      "Classic lightweight Uwell Caliburn A2 with e-liquid check window and Pro-FOCS 0.9Ω mesh pods.",
    specs: [
      { label: "Output", value: "15W Constant" },
      { label: "Pods", value: "Caliburn A2 0.9Ω Meshed-H" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 41,
    slug: "iget-move-b50000-disposable-pod-device",
    name: "iGET Move B50000 Disposable Pod Device",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 3300,
    comparePrice: 4400,
    capacityLabel: "50,000 Puffs",
    imageFile: "iget-move-b50000-disposable-jaipur.webp",
    shortDescription:
      "50,000-puff flagship iGET Move B50000 with interactive display and balanced dual-mesh airflow.",
    specs: [
      { label: "Puff Count", value: "Up to 50,000 Puffs" },
      { label: "Coil", value: "Dual Mesh" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 42,
    slug: "iget-astro-b18000-disposable-pod-device",
    name: "iGET Astro B18000 Disposable Pod Device",
    brand: "IGET",
    category: "Disposable Vapes",
    price: 2000,
    comparePrice: 2999,
    capacityLabel: "18,000 Puffs",
    imageFile: "iget-astro-b18000-disposable-jaipur.webp",
    shortDescription:
      "Sleek iGET Astro B18000 offering up to 18,000 smooth puffs with battery & e-liquid indicators.",
    specs: [
      { label: "Puff Count", value: "Up to 18,000 Puffs" },
      { label: "Activation", value: "Auto-Draw" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 43,
    slug: "elfbar-raya-d3-pro-30000-disposable-pod-device",
    name: "Elfbar Raya D3 Pro 30000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 2900,
    comparePrice: 3500,
    capacityLabel: "30,000 Puffs",
    imageFile: "elfbar-raya-d3-pro-30000-jaipur.webp",
    shortDescription:
      "3-mode Elfbar Raya D3 Pro (Lite, Smooth, Turbo) with large side screen and dual mesh flavor.",
    specs: [
      { label: "Puff Count", value: "Up to 30,000 Puffs" },
      { label: "Modes", value: "Lite / Smooth / Turbo" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 44,
    slug: "elfbar-raya-d3-25000-disposable-pod-device",
    name: "Elfbar Raya D3 25000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 2300,
    comparePrice: 3200,
    capacityLabel: "25,000 Puffs",
    imageFile: "elfbar-raya-d3-25000-disposable-jaipur.webp",
    shortDescription:
      "Tri-mode Elfbar Raya D3 25000 featuring digital readout, adjustable airflow, and 850mAh battery.",
    specs: [
      { label: "Puff Count", value: "Up to 25,000 Puffs" },
      { label: "Battery", value: "850 mAh Type-C" },
      { label: "Screen", value: "Full Side Digital Display" },
    ],
  },
  {
    rank: 45,
    slug: "elfbar-raya-d2-20000-disposable-pod-device",
    name: "Elfbar Raya D2 20000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 1800,
    comparePrice: 2800,
    capacityLabel: "20,000 Puffs",
    imageFile: "elfbar-raya-d2-20000-disposable-jaipur.webp",
    shortDescription:
      "Slim ergonomic Elfbar Raya D2 delivering up to 20,000 puffs with dual mesh coil performance.",
    specs: [
      { label: "Puff Count", value: "Up to 20,000 Puffs" },
      { label: "Coil", value: "Dual Mesh" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 46,
    slug: "elfbar-moonnight-40000-disposable-pod-device",
    name: "Elfbar Moonnight 40000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 3200,
    comparePrice: 3999,
    capacityLabel: "40,000 Puffs",
    imageFile: "elfbar-moonnight-40000-disposable-jaipur.webp",
    shortDescription:
      "Curved illuminated screen Elfbar Moonnight 40000 built for long-lasting flavor endurance.",
    specs: [
      { label: "Puff Count", value: "Up to 40,000 Puffs" },
      { label: "Display", value: "Curved Smart Screen" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 47,
    slug: "smok-nord-pod-kit-1100mah",
    name: "SMOK Nord Pod Kit 1100mAh",
    brand: "SMOK",
    category: "Pod Systems",
    price: 3500,
    comparePrice: 4200,
    capacityLabel: "1100mAh • Nord Coils",
    imageFile: "smok-nord-pod-kit-1100mah-jaipur.webp",
    shortDescription:
      "Iconic 1100mAh SMOK Nord button-triggered pod kit supporting both MTL and sub-ohm Nord coils.",
    specs: [
      { label: "Battery", value: "1100 mAh" },
      { label: "Capacity", value: "3.0 ml Refillable Pod" },
      { label: "Coils", value: "SMOK Nord Mesh & Regular" },
    ],
  },
  {
    rank: 48,
    slug: "elfbar-bc10000-disposable-pod-device",
    name: "Elfbar BC10000 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 1650,
    comparePrice: 2200,
    capacityLabel: "10,000 Puffs",
    imageFile: "elfbar-bc10000-disposable-jaipur.webp",
    shortDescription:
      "Shimmering multilayer Elfbar BC10000 with QUAQ mesh coil, dry-hit prevention, and real-time screen.",
    specs: [
      { label: "Puff Count", value: "Up to 10,000 Puffs" },
      { label: "Coil", value: "QUAQ Mesh" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 49,
    slug: "elfbar-raya-d1-disposable-pod-device",
    name: "Elfbar Raya D1 Disposable Pod Device",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 1650,
    comparePrice: 2400,
    capacityLabel: "13,000 Puffs",
    imageFile: "elfbar-raya-d1-disposable-jaipur.webp",
    shortDescription:
      "Compact 13,000-puff Elfbar Raya D1 with Sunit Edition side indicator screen and Type-C battery.",
    specs: [
      { label: "Puff Count", value: "Up to 13,000 Puffs" },
      { label: "Display", value: "Side Status Screen" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 50,
    slug: "elfbar-raya-d1-disposable-pod-device-black-gold",
    name: "Elfbar Raya D1 Disposable Pod Device (Black Gold)",
    brand: "ELFBAR",
    category: "Disposable Vapes",
    price: 1650,
    comparePrice: 2400,
    capacityLabel: "13,000 Puffs • Gold",
    imageFile: "elfbar-raya-d1-black-gold-jaipur.webp",
    shortDescription:
      "Signature Black Gold edition of the 13,000-puff Elfbar Raya D1 with anti-dry-hit protection.",
    specs: [
      { label: "Puff Count", value: "Up to 13,000 Puffs" },
      { label: "Edition", value: "Black Gold" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
  {
    rank: 51,
    slug: "elfworld-12000-puffs-mint-menthol",
    name: "Elfworld 12000 Puffs Mint Menthol",
    brand: "ELFWORLD",
    category: "Disposable Vapes",
    price: 1500,
    comparePrice: 2000,
    capacityLabel: "12,000 Puffs",
    imageFile: "elfworld-12000-puffs-mint-menthol-jaipur.webp",
    shortDescription:
      "Crisp cooling Mint Menthol disposable rated up to 12,000 puffs with USB Type-C rechargeability.",
    specs: [
      { label: "Puff Count", value: "Up to 12,000 Puffs" },
      { label: "Flavor", value: "Mint Menthol" },
      { label: "Charging", value: "Type-C" },
    ],
  },
  {
    rank: 52,
    slug: "arabisk-premium-disposable-vape-40k-puffs",
    name: "Arabisk Premium Disposable Vape 40K Puffs",
    brand: "ARABISK",
    category: "Disposable Vapes",
    price: 3200,
    comparePrice: 6200,
    capacityLabel: "40,000 Puffs",
    badge: "48% OFF",
    imageFile: "arabisk-premium-disposable-40k-jaipur.webp",
    shortDescription:
      "Luxury 40,000-puff Arabisk disposable featuring rich aromatic blends and rechargeable Type-C power.",
    specs: [
      { label: "Puff Count", value: "Up to 40,000 Puffs" },
      { label: "Coil", value: "Dual Mesh" },
      { label: "Charging", value: "USB Type-C" },
    ],
  },
];

export const catalogProducts: ProductItem[] = rawCatalogSeeds.map((seed, index) => ({
  rank: index + 1,
  slug: seed.slug,
  name: seed.name,
  brand: seed.brand,
  category: seed.category,
  price: seed.price,
  comparePrice: seed.comparePrice,
  capacityLabel: seed.capacityLabel,
  badge: seed.badge,
  image: `/images/products/${seed.imageFile}`,
  imageAlt: `${seed.name} available at Vape Shop Jaipur`,
  shortDescription: seed.shortDescription,
  overview: `${seed.name} by ${seed.brand} — ${seed.shortDescription} Supplied factory-sealed with scannable manufacturer QR verification and same-day dispatch across Jaipur neighborhoods.`,
  highlights: [
    "100% Authentic Scratch & Scan QR Code",
    "Same-Day Express Dispatch Across Jaipur",
    "Discreet Plain & Tamper-Evident Packaging",
    `${seed.capacityLabel} • Verified ${seed.brand} Batch`,
  ],
  specs: seed.specs,
}));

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
