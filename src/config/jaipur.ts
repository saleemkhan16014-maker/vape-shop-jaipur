export interface JaipurHub {
  name: string;
  slug: string;
  pinCodes: string[];
  dispatchWindow: string;
  landmarks: string;
  zoneDirection: string;
  localGuide: string;
  nearbySlugs: string[];
}

export const jaipurHubs: JaipurHub[] = [
  {
    name: "Malviya Nagar",
    slug: "malviya-nagar",
    pinCodes: ["302017"],
    dispatchWindow: "Same-Day Express (South Jaipur)",
    landmarks: "World Trade Park, Gaurav Tower, JLN Marg & Sector 1–14",
    zoneDirection: "South Jaipur",
    localGuide:
      "Serving Malviya Nagar Sectors 1–14, World Trade Park, Gaurav Tower, and JLN Marg (302017) with same-day courier dispatch of QR-verified disposable vapes, Uwell Caliburn pod kits, and UK nicotine salts in plain tamper-evident boxes.",
    nearbySlugs: ["jagatpura", "tonk-road", "durgapura"],
  },
  {
    name: "Vaishali Nagar",
    slug: "vaishali-nagar",
    pinCodes: ["302021", "302034"],
    dispatchWindow: "Same-Day Express (West Jaipur)",
    landmarks: "Amrapali Circle, Chitrakoot, Gandhi Path, Queens Road & Sirsi Road",
    zoneDirection: "West Jaipur",
    localGuide:
      "Covering Vaishali Nagar, Chitrakoot, Amrapali Circle, Queens Road, Hanuman Nagar, and Sirsi Road (302021 / 302034) with factory-sealed Elf Bar, Lost Mary, Vaporesso XROS, and Geekvape kits dispatched same-day for 18+ adult buyers.",
    nearbySlugs: ["nirman-nagar", "civil-lines", "jhotwara"],
  },
  {
    name: "C-Scheme",
    slug: "c-scheme",
    pinCodes: ["302001"],
    dispatchWindow: "Same-Day Express (Central Jaipur)",
    landmarks: "Ahinsa Circle, Ashok Marg, Panch Batti & Statue Circle",
    zoneDirection: "Central Jaipur",
    localGuide:
      "Central Jaipur's C-Scheme zone covers Ashok Marg, Ahinsa Circle, Bhagwan Das Road, and Statue Circle (302001) with rapid courier dispatch, scannable manufacturer QR verification, and coil/pod compatibility assistance.",
    nearbySlugs: ["mi-road", "civil-lines", "raja-park"],
  },
  {
    name: "Raja Park",
    slug: "raja-park",
    pinCodes: ["302004"],
    dispatchWindow: "Same-Day Express (East-Central Jaipur)",
    landmarks: "Fashion Street, Adarsh Nagar, Tilak Nagar, Jawahar Nagar & Gurudwara Circle",
    zoneDirection: "East-Central Jaipur",
    localGuide:
      "Raja Park, Adarsh Nagar, Tilak Nagar, and Jawahar Nagar (302004) receive same-day discreet delivery on high-puff disposables, refillable pod kits, and genuine replacement cartridges.",
    nearbySlugs: ["c-scheme", "johari-bazar", "malviya-nagar"],
  },
  {
    name: "Mansarovar",
    slug: "mansarovar",
    pinCodes: ["302020", "302024"],
    dispatchWindow: "Same-Day Express (South-West Jaipur)",
    landmarks: "New Sanganer Road, Madhyam Marg, Shipra Path & Patrakar Colony",
    zoneDirection: "South-West Jaipur",
    localGuide:
      "Covering Mansarovar Sectors 1–10, Madhyam Marg, Shipra Path, Patrakar Colony, and Muhana Mandi Road (302020 / 302024) with verified authentic vapes, starter kits, and 30ml nicotine salts delivered discreetly to your doorstep.",
    nearbySlugs: ["nirman-nagar", "durgapura", "tonk-road"],
  },
  {
    name: "Bani Park",
    slug: "bani-park",
    pinCodes: ["302016"],
    dispatchWindow: "Same-Day Express (North-Central Jaipur)",
    landmarks: "Collectorate Circle, Shastri Nagar, Sindhi Camp, Station Road & Subhash Nagar",
    zoneDirection: "North-Central Jaipur",
    localGuide:
      "Bani Park, Shastri Nagar, Sindhi Camp, and Station Road corridors (302016) get quick stock confirmation on WhatsApp and same-day plain-box dispatch on Elf Bar, Uwell, VOOPOO, and Nasty hardware.",
    nearbySlugs: ["civil-lines", "c-scheme", "vidyadhar-nagar"],
  },
  {
    name: "MI Road",
    slug: "mi-road",
    pinCodes: ["302001", "302003"],
    dispatchWindow: "Same-Day Express (Pink City Central)",
    landmarks: "Panch Batti, Ajmeri Gate, New Gate & Sanganeri Gate",
    zoneDirection: "Pink City Central",
    localGuide:
      "Mirza Ismail (MI) Road, Panch Batti, and surrounding central commercial avenues (302001 / 302003) enjoy priority same-day dispatch for authentic disposable vapes, pod systems, and original replacement pods.",
    nearbySlugs: ["c-scheme", "johari-bazar", "bani-park"],
  },
  {
    name: "Civil Lines",
    slug: "civil-lines",
    pinCodes: ["302006"],
    dispatchWindow: "Same-Day Express (Central-West Jaipur)",
    landmarks: "Civil Lines Metro, Sodala, Jacob Road, Hawa Sadak & Ram Nagar",
    zoneDirection: "Central-West Jaipur",
    localGuide:
      "Civil Lines, Sodala, Jacob Road, and Hawa Sadak (302006) receive direct same-day courier fulfillment with tamper-proof plain packaging and mandatory 18+ age verification upon delivery.",
    nearbySlugs: ["c-scheme", "vaishali-nagar", "nirman-nagar"],
  },
  {
    name: "Tonk Road",
    slug: "tonk-road",
    pinCodes: ["302015", "302005"],
    dispatchWindow: "Same-Day Express (South Corridor)",
    landmarks: "Lal Kothi, Bapu Nagar, Gandhi Nagar, Bajaj Nagar & Barkat Nagar",
    zoneDirection: "South Jaipur Corridor",
    localGuide:
      "Tonk Road dispatch covers Lal Kothi, Bapu Nagar, Gandhi Nagar, Bajaj Nagar, and Barkat Nagar (302015 / 302005) with verified QR-authentic devices and same-day doorstep delivery.",
    nearbySlugs: ["durgapura", "malviya-nagar", "c-scheme"],
  },
  {
    name: "Jagatpura",
    slug: "jagatpura",
    pinCodes: ["302017", "302025", "302022"],
    dispatchWindow: "Same-Day Express (South-East Jaipur)",
    landmarks: "Mahal Road, Akshay Patra, NRI Circle, Sitapura & Kho Nagoriyan",
    zoneDirection: "South-East Jaipur",
    localGuide:
      "Jagatpura, Mahal Road, NRI Circle, and Sitapura Industrial Area buyers (302017 / 302025 / 302022) avoid multi-day e-commerce waits with same-day local dispatch from Vape Shop Jaipur.",
    nearbySlugs: ["malviya-nagar", "pratap-nagar", "tonk-road"],
  },
  {
    name: "Pratap Nagar",
    slug: "pratap-nagar",
    pinCodes: ["302033", "302029"],
    dispatchWindow: "Same-Day Express (Sanganer-Airport Corridor)",
    landmarks: "Haldighati Marg, Sector 6–28, Kumbha Marg, Sanganer & Airport Road",
    zoneDirection: "South Jaipur (Pratap Nagar)",
    localGuide:
      "Pratap Nagar Sectors 6–28, Kumbha Marg, Haldighati Marg, and Sanganer Airport corridor (302033 / 302029) enjoy dependable same-day dispatch on genuine pod systems, disposables, and replacement coils.",
    nearbySlugs: ["jagatpura", "malviya-nagar", "durgapura"],
  },
  {
    name: "Vidyadhar Nagar",
    slug: "vidyadhar-nagar",
    pinCodes: ["302039", "302013", "302032"],
    dispatchWindow: "Same-Day Express (North Jaipur)",
    landmarks: "Central Spine, Sikar Road, Murlipura, VKI Industrial Area & Ambabari",
    zoneDirection: "North Jaipur",
    localGuide:
      "Vidyadhar Nagar Central Spine, Sector 1–9, Ambabari, Murlipura, and VKI Sikar Road (302039 / 302013) receive direct Jaipur express delivery with scratch-and-scan QR verification on every sealed unit.",
    nearbySlugs: ["bani-park", "jhotwara", "civil-lines"],
  },
  {
    name: "Nirman Nagar",
    slug: "nirman-nagar",
    pinCodes: ["302019", "302026"],
    dispatchWindow: "Same-Day Express (South-West Corridor)",
    landmarks: "Shyam Nagar, Kings Road, Swej Farm, Ajmer Road & Bhankrota",
    zoneDirection: "South-West Corridor",
    localGuide:
      "Nirman Nagar, Shyam Nagar, Kings Road, Swej Farm, and Ajmer Road corridor (302019 / 302026) receive fast same-day delivery on Elf Bar, Vaporesso XROS, and Pod Salt bottles in discreet unbranded parcels.",
    nearbySlugs: ["mansarovar", "vaishali-nagar", "civil-lines"],
  },
  {
    name: "Durgapura",
    slug: "durgapura",
    pinCodes: ["302018"],
    dispatchWindow: "Same-Day Express (South-Central Jaipur)",
    landmarks: "Maharani Farm, Gopalpura Bypass, Triveni Nagar & Riddhi Siddhi",
    zoneDirection: "South-Central Jaipur",
    localGuide:
      "Durgapura, Gopalpura Bypass, Triveni Nagar, Riddhi Siddhi Circle, and Maharani Farm (302018) buyers get verified same-day courier fulfillment on high-puff disposables, refillable pods, and authentic replacement coils.",
    nearbySlugs: ["tonk-road", "mansarovar", "malviya-nagar"],
  },
  {
    name: "Jhotwara",
    slug: "jhotwara",
    pinCodes: ["302012", "302007"],
    dispatchWindow: "Same-Day Express (North-West Jaipur)",
    landmarks: "Khatipura Road, Kalwar Road, Niwaru Road & Joshi Marg",
    zoneDirection: "North-West Jaipur",
    localGuide:
      "Jhotwara, Khatipura, and Kalwar Road (302012 / 302007) receive direct Jaipur same-day dispatch on QR-verified disposables, pod kits, and OEM coils.",
    nearbySlugs: ["vaishali-nagar", "vidyadhar-nagar", "bani-park"],
  },
  {
    name: "Johari Bazar",
    slug: "johari-bazar",
    pinCodes: ["302002", "302003", "302011", "302031"],
    dispatchWindow: "Same-Day Express (Walled City & East)",
    landmarks: "Hawa Mahal, Badi Chaupar, Tripolia Bazar, Amer Road & Transport Nagar",
    zoneDirection: "Walled City (Pink City)",
    localGuide:
      "Johari Bazar, Badi Chaupar, Tripolia Bazar, Hawa Mahal, Amer Road, and Transport Nagar zones (302002 / 302003 / 302011) are served with fast same-day courier dispatch in plain unbranded packaging.",
    nearbySlugs: ["mi-road", "raja-park", "c-scheme"],
  },
];

export function getHubBySlug(slug: string): JaipurHub | undefined {
  return jaipurHubs.find((hub) => hub.slug === slug);
}

export const jaipurPinCodeMap: Record<string, string> = {
  "302001": "C-Scheme, MI Road, Sindhi Camp & Pink City Central",
  "302002": "Hawa Mahal, Johari Bazar, Badi Chaupar & Amer Road South",
  "302003": "MI Road, Tripolia Bazar, Johari Bazar & Ghat Gate",
  "302004": "Raja Park, Adarsh Nagar, Tilak Nagar & Jawahar Nagar",
  "302005": "Bajaj Nagar, Gandhi Nagar & University Marg",
  "302006": "Civil Lines, Sodala & Hawa Sadak",
  "302007": "Jhotwara & Ambabari",
  "302008": "Gangapole, Badanpura & Walled City North",
  "302010": "Nahargarh Road, Ramganj & Chandpole",
  "302011": "Subhash Chowk, Brahmapuri, Jal Mahal & Amer Road",
  "302012": "Jhotwara, Khatipura & Kalwar Road",
  "302013": "Murlipura, VKI Industrial Area & Sikar Road",
  "302015": "Tonk Road, Lal Kothi, Bapu Nagar & Barkat Nagar",
  "302016": "Bani Park, Shastri Nagar & Station Road",
  "302017": "Malviya Nagar, World Trade Park & Jagatpura West",
  "302018": "Durgapura, Gopalpura Bypass, Triveni Nagar & Maharani Farm",
  "302019": "Shyam Nagar, Nirman Nagar, Swej Farm & Kings Road",
  "302020": "Mansarovar, Madhyam Marg & Patrakar Colony",
  "302021": "Vaishali Nagar, Chitrakoot, Amrapali Circle & Hanuman Nagar",
  "302022": "Sitapura Industrial Area, JECC & RIICO",
  "302023": "Bagru & Ajmer Road Industrial Corridor",
  "302024": "Muhana, Muhana Mandi & Mansarovar Extension",
  "302025": "Jagatpura, Mahal Road, NRI Circle & Kho Nagoriyan",
  "302026": "Bhankrota, Ajmer Road, Jaisinghpura & Mahindra SEZ",
  "302028": "Amer, Kukas & Delhi Road",
  "302029": "Sanganer & Jaipur International Airport Corridor",
  "302030": "Vatika, Chokhi Dhani & Tonk Road South",
  "302031": "Agra Road, Transport Nagar & Jamdoli",
  "302032": "Harmada, Benar Road & Sikar Road North",
  "302033": "Pratap Nagar, Haldighati Marg & Kumbha Marg",
  "302034": "Sirsi Road, Panchyawala & Bindayaka",
  "302039": "Vidyadhar Nagar, Central Spine & Ambabari",
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const jaipurFaqs: FaqItem[] = [
  {
    question: "How does Vape Shop Jaipur verify 100% authentic products?",
    answer:
      "Every sealed unit carries the manufacturer's original security hologram and scratch-off QR verification code. You can scan the verification label directly on the official brand portal (such as Elf Bar, Lost Mary, Uwell, Vaporesso, Geekvape, or VOOPOO) before unsealing.",
  },
  {
    question: "Which areas in Jaipur are covered for same-day dispatch?",
    answer:
      "We dispatch across 16 core Jaipur delivery zones (covering all 302001–302039 pin codes) including Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, Mansarovar, Bani Park, MI Road, Civil Lines, Tonk Road, Jagatpura, Pratap Nagar, Vidyadhar Nagar, Nirman Nagar, Durgapura, Jhotwara, and Johari Bazar.",
  },
  {
    question: "How fast is vape delivery in Jaipur?",
    answer:
      "Confirmed 18+ orders placed during operating hours (10:00 AM – 10:00 PM IST) qualify for same-day express dispatch across Jaipur, typically arriving within a few hours depending on your 302xxx neighborhood hub.",
  },
  {
    question: "How can I check live stock and place an order in Jaipur?",
    answer:
      "Browse our verified catalog by category, brand, or puff count, then click Chat on WhatsApp (+91 74045 63603) to confirm live Jaipur stock availability, flavor options, compatible pods or coils, and same-day dispatch timing.",
  },
  {
    question: "Are orders packed in discreet packaging?",
    answer:
      "Yes. All orders are dispatched in plain, unbranded, tamper-evident outer packaging without external product descriptions to protect customer privacy across Jaipur.",
  },
  {
    question: "Do you stock both disposable vapes and refillable pod systems in Jaipur?",
    answer:
      "Yes. Vape Shop Jaipur stocks high-puff disposables (Elf Bar, Lost Mary, iGET, Nasty Bolt, Yuoto, Al Fakher) as well as refillable pod kits (Uwell Caliburn, Vaporesso XROS, VOOPOO Argus, Geekvape), 30ml nicotine salts, and OEM replacement coils.",
  },
  {
    question: "Can you help me choose the right replacement pod or coil for my device?",
    answer:
      "Yes! Share your device model name or a quick photo on WhatsApp (+91 74045 63603) and our Jaipur specialists will confirm exact cartridge generation and ohm compatibility before dispatch.",
  },
  {
    question: "What is the minimum age requirement to order in Jaipur?",
    answer:
      "Strictly 18+ only (and compliant with applicable Indian regulations). Products containing nicotine are strictly intended only for existing adult consumers aged 18 years or older, and age verification is mandatory prior to fulfillment and delivery.",
  },
];
