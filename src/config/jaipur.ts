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
      "Our Malviya Nagar express dispatch serves Sector 1–14, Gaurav Tower, World Trade Park, and JLN Marg with QR-verified disposable vapes, Uwell Caliburn pod kits, and UK nicotine salts packed in plain tamper-evident boxes.",
    nearbySlugs: ["jagatpura", "tonk-road", "bapu-nagar"],
  },
  {
    name: "Vaishali Nagar",
    slug: "vaishali-nagar",
    pinCodes: ["302021"],
    dispatchWindow: "Same-Day Express (West Jaipur)",
    landmarks: "Amrapali Circle, Gandhi Path, Queens Road & Chitrakoot",
    zoneDirection: "West Jaipur",
    localGuide:
      "Serving Vaishali Nagar, Amrapali Circle, Chitrakoot, and Queens Road with factory-sealed Elfbar, Lost Mary, Vaporesso XROS, and Geekvape kits dispatched same-day for 18+ verified adult buyers.",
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
      "Central Jaipur's C-Scheme hub covers Ashok Marg, Ahinsa Circle, Bhagwan Das Road, and Statue Circle with rapid courier dispatch, scannable manufacturer QR verification, and full coil/pod compatibility help.",
    nearbySlugs: ["mi-road", "civil-lines", "bapu-nagar"],
  },
  {
    name: "Raja Park",
    slug: "raja-park",
    pinCodes: ["302004"],
    dispatchWindow: "Same-Day Express (East-Central Jaipur)",
    landmarks: "Fashion Street, Gurudwara Circle, Tilak Nagar & Jawahar Nagar",
    zoneDirection: "East-Central Jaipur",
    localGuide:
      "Raja Park, Tilak Nagar, and Jawahar Nagar receive same-day discreet delivery on high-puff disposables (up to 50K–80K puffs), refillable pod kits, and genuine replacement cartridges.",
    nearbySlugs: ["adarsh-nagar", "c-scheme", "malviya-nagar"],
  },
  {
    name: "Mansarovar",
    slug: "mansarovar",
    pinCodes: ["302020"],
    dispatchWindow: "Same-Day Express (South-West Jaipur)",
    landmarks: "New Sanganer Road, Madhyam Marg, Shipra Path & Patrakar Colony",
    zoneDirection: "South-West Jaipur",
    localGuide:
      "Covering Mansarovar Sectors 1–10, Madhyam Marg, Shipra Path, and Patrakar Colony with verified authentic vapes, starter kits, and 30ml nicotine salts delivered discreetly to your doorstep.",
    nearbySlugs: ["nirman-nagar", "durgapura", "tonk-road"],
  },
  {
    name: "Bani Park",
    slug: "bani-park",
    pinCodes: ["302016"],
    dispatchWindow: "Same-Day Express (North-Central Jaipur)",
    landmarks: "Collectorate Circle, Sindhi Camp, Station Road & Madho Singh Circle",
    zoneDirection: "North-Central Jaipur",
    localGuide:
      "Bani Park, Station Road, and Sindhi Camp corridor customers get quick stock confirmation on WhatsApp and same-day plain-box dispatch on Elf Bar, Uwell, VOOPOO, and Nasty hardware.",
    nearbySlugs: ["shastri-nagar", "civil-lines", "c-scheme"],
  },
  {
    name: "MI Road",
    slug: "mi-road",
    pinCodes: ["302001", "302003"],
    dispatchWindow: "Same-Day Express (Pink City Central)",
    landmarks: "Panch Batti, Ajmeri Gate, New Gate & Sanganeri Gate",
    zoneDirection: "Pink City Central",
    localGuide:
      "Mirza Ismail (MI) Road, Panch Batti, and surrounding central commercial avenues enjoy priority same-day dispatch for authentic disposable vapes, pod systems, and original replacement pods.",
    nearbySlugs: ["c-scheme", "johari-bazar", "bani-park"],
  },
  {
    name: "Civil Lines",
    slug: "civil-lines",
    pinCodes: ["302006"],
    dispatchWindow: "Same-Day Express (Central-West Jaipur)",
    landmarks: "Civil Lines Metro, Jacob Road, Hawa Sadak & Madrampura",
    zoneDirection: "Central-West Jaipur",
    localGuide:
      "Civil Lines, Jacob Road, and Hawa Sadak receive direct same-day courier fulfillment with tamper-proof plain packaging and mandatory 18+ age verification upon delivery.",
    nearbySlugs: ["sodala", "c-scheme", "vaishali-nagar"],
  },
  {
    name: "Tonk Road",
    slug: "tonk-road",
    pinCodes: ["302015", "302018"],
    dispatchWindow: "Same-Day Express (South Corridor)",
    landmarks: "Lal Kothi, Gopalpura Bypass, Barkat Nagar & Tonk Phatak",
    zoneDirection: "South Jaipur Corridor",
    localGuide:
      "Tonk Road dispatch covers Lal Kothi, Barkat Nagar, Gopalpura Bypass, and Tonk Phatak with verified QR-authentic devices and same-day doorstep delivery.",
    nearbySlugs: ["bapu-nagar", "durgapura", "malviya-nagar"],
  },
  {
    name: "Jagatpura",
    slug: "jagatpura",
    pinCodes: ["302017", "302025"],
    dispatchWindow: "Same-Day Express (South-East Jaipur)",
    landmarks: "Mahal Road, Akshay Patra, NRI Circle & Kho Nagoriyan",
    zoneDirection: "South-East Jaipur",
    localGuide:
      "Jagatpura, Mahal Road, and NRI Circle buyers avoid multi-day e-commerce waits with same-day local dispatch from Vape Shop Jaipur.",
    nearbySlugs: ["malviya-nagar", "sitapura", "pratap-nagar"],
  },
  {
    name: "Pratap Nagar",
    slug: "pratap-nagar",
    pinCodes: ["302033"],
    dispatchWindow: "Same-Day Express (Sanganer-Airport Corridor)",
    landmarks: "Haldighati Marg, Sector 6–28, Kumbha Marg & Coaching Hub",
    zoneDirection: "South Jaipur (Pratap Nagar)",
    localGuide:
      "Pratap Nagar Sectors 6–28, Kumbha Marg, and Haldighati Marg enjoy dependable same-day dispatch on genuine pod systems, disposables, and replacement coils.",
    nearbySlugs: ["sanganer", "sitapura", "jagatpura"],
  },
  {
    name: "Vidyadhar Nagar",
    slug: "vidyadhar-nagar",
    pinCodes: ["302039"],
    dispatchWindow: "Same-Day Express (North Jaipur)",
    landmarks: "Central Spine, Sikar Road, Ambabari & Sector 1–9",
    zoneDirection: "North Jaipur",
    localGuide:
      "Vidyadhar Nagar Central Spine, Sector 1–9, Ambabari, and Sikar Road receive direct Jaipur express delivery with scratch-and-scan QR verification on every sealed unit.",
    nearbySlugs: ["shastri-nagar", "bani-park", "jhotwara"],
  },
  {
    name: "Adarsh Nagar",
    slug: "adarsh-nagar",
    pinCodes: ["302004"],
    dispatchWindow: "Same-Day Express (East Jaipur)",
    landmarks: "Mental Hospital Road, Moti Dungri Circle, Janata Colony & Teen Murti",
    zoneDirection: "East Jaipur",
    localGuide:
      "Adarsh Nagar, Moti Dungri Road, and Janata Colony customers receive same-day plain-box delivery on Elf Bar, Lost Mary, iGET disposables, and genuine Caliburn pods.",
    nearbySlugs: ["raja-park", "johari-bazar", "c-scheme"],
  },
  {
    name: "Bapu Nagar",
    slug: "bapu-nagar",
    pinCodes: ["302015"],
    dispatchWindow: "Same-Day Express (Central-South Jaipur)",
    landmarks: "University Marg, Gandhi Nagar, Bajaj Nagar & JLN Corridor",
    zoneDirection: "Central-South Jaipur",
    localGuide:
      "Bapu Nagar, Gandhi Nagar, and Bajaj Nagar (302015) buyers get quick WhatsApp stock confirmation and same-day discreet delivery for original pod systems, salts, and disposables.",
    nearbySlugs: ["tonk-road", "malviya-nagar", "c-scheme"],
  },
  {
    name: "Shastri Nagar",
    slug: "shastri-nagar",
    pinCodes: ["302016"],
    dispatchWindow: "Same-Day Express (North-West Central)",
    landmarks: "Subhash Nagar, Science Park, Kanwatia Circle & Nahargarh Road",
    zoneDirection: "North-West Central",
    localGuide:
      "Shastri Nagar, Subhash Nagar, and Science Park residents enjoy rapid same-day dispatch from Vape Shop Jaipur with factory-sealed hologram verification on all devices.",
    nearbySlugs: ["bani-park", "vidyadhar-nagar", "jhotwara"],
  },
  {
    name: "Sodala",
    slug: "sodala",
    pinCodes: ["302006", "302019"],
    dispatchWindow: "Same-Day Express (West-Central Jaipur)",
    landmarks: "Ram Nagar Metro, Swej Farm, Vivek Vihar & Ajmer Road Flyover",
    zoneDirection: "West-Central Jaipur",
    localGuide:
      "Sodala, Swej Farm, and Vivek Vihar metro corridors are covered for same-day courier dispatch across all 60 curated disposables, pod kits, coils, and 30ml e-liquids.",
    nearbySlugs: ["civil-lines", "nirman-nagar", "vaishali-nagar"],
  },
  {
    name: "Nirman Nagar",
    slug: "nirman-nagar",
    pinCodes: ["302019"],
    dispatchWindow: "Same-Day Express (South-West Corridor)",
    landmarks: "Shyam Nagar, Kings Road, Ajmer Road & Metro Pillar Corridor",
    zoneDirection: "South-West Corridor",
    localGuide:
      "Nirman Nagar, Shyam Nagar, and Kings Road (302019) receive fast same-day delivery on Elfbar BC5000, Vaporesso XROS, and Pod Salt bottles in discreet unbranded parcels.",
    nearbySlugs: ["mansarovar", "vaishali-nagar", "sodala"],
  },
  {
    name: "Durgapura",
    slug: "durgapura",
    pinCodes: ["302018"],
    dispatchWindow: "Same-Day Express (South-Central Jaipur)",
    landmarks: "Maharani Farm, Durgapura Railway Station, Triveni Nagar & Gopalpura",
    zoneDirection: "South-Central Jaipur",
    localGuide:
      "Durgapura, Maharani Farm, and Triveni Nagar buyers get verified same-day courier fulfillment on high-puff disposables, refillable pods, and authentic replacement coils.",
    nearbySlugs: ["tonk-road", "mansarovar", "malviya-nagar"],
  },
  {
    name: "Sitapura",
    slug: "sitapura",
    pinCodes: ["302022"],
    dispatchWindow: "Same-Day Express (South-East Industrial)",
    landmarks: "RIICO Industrial Area, JECC, Mahatma Gandhi Road & Tonk Rd Extn",
    zoneDirection: "South-East Industrial",
    localGuide:
      "Sitapura Industrial Area and JECC corridor (302022) orders are dispatched same-day with verified manufacturer QR codes and plain, tamper-sealed packaging.",
    nearbySlugs: ["pratap-nagar", "jagatpura", "sanganer"],
  },
  {
    name: "Sanganer",
    slug: "sanganer",
    pinCodes: ["302029"],
    dispatchWindow: "Same-Day Express (Airport & South Zone)",
    landmarks: "Jaipur International Airport, Sanganer Stadium, Muhana Mandi Rd",
    zoneDirection: "South Jaipur (Airport Zone)",
    localGuide:
      "Sanganer and Jaipur Airport corridor (302029) customers enjoy reliable same-day discreet delivery across our full range of original vapes and nicotine salts.",
    nearbySlugs: ["pratap-nagar", "durgapura", "sitapura"],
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
    nearbySlugs: ["vaishali-nagar", "vidyadhar-nagar", "shastri-nagar"],
  },
  {
    name: "Johari Bazar",
    slug: "johari-bazar",
    pinCodes: ["302002", "302003"],
    dispatchWindow: "Same-Day Express (Walled City)",
    landmarks: "Hawa Mahal, Badi Chaupar, Tripolia Bazar & Bapu Bazar",
    zoneDirection: "Walled City (Pink City)",
    localGuide:
      "Johari Bazar, Badi Chaupar, Tripolia Bazar, and Hawa Mahal heritage zones (302002 / 302003) are served with fast same-day courier dispatch in plain unbranded packaging.",
    nearbySlugs: ["mi-road", "adarsh-nagar", "raja-park"],
  },
  {
    name: "Gopalpura Bypass",
    slug: "gopalpura-bypass",
    pinCodes: ["302018", "302015"],
    dispatchWindow: "Same-Day Express (South-Central Jaipur)",
    landmarks: "Triveni Nagar, Riddhi Siddhi Circle, Mahesh Nagar & Gurjar Ki Thadi",
    zoneDirection: "South-Central Jaipur",
    localGuide:
      "Gopalpura Bypass, Riddhi Siddhi Circle, Triveni Nagar, and Mahesh Nagar (302018 / 302015) get fast same-day discreet delivery on Elf Bar, Lost Mary, iGET, Uwell Caliburn, and 30ml nicotine salts.",
    nearbySlugs: ["durgapura", "tonk-road", "mansarovar"],
  },
  {
    name: "Shyam Nagar",
    slug: "shyam-nagar",
    pinCodes: ["302019"],
    dispatchWindow: "Same-Day Express (West-Central Jaipur)",
    landmarks: "Shyam Nagar Metro, Swej Farm, New Sanganer Road & Devi Nagar",
    zoneDirection: "West-Central Jaipur",
    localGuide:
      "Shyam Nagar and Shyam Nagar Metro corridor (302019) receive same-day plain-box dispatch across our full catalog of QR-verified disposables, refillable pod kits, and replacement pods.",
    nearbySlugs: ["nirman-nagar", "sodala", "civil-lines"],
  },
  {
    name: "Lal Kothi",
    slug: "lal-kothi",
    pinCodes: ["302015"],
    dispatchWindow: "Same-Day Express (Central-South Jaipur)",
    landmarks: "SMS Stadium, Rambagh Circle, Sahakar Marg & Tonk Phatak",
    zoneDirection: "Central-South Jaipur",
    localGuide:
      "Lal Kothi, Sahakar Marg, and Rambagh Circle (302015) enjoy priority same-day courier fulfillment with factory-sealed hologram verification and 18+ doorstep age verification.",
    nearbySlugs: ["bapu-nagar", "tonk-road", "c-scheme"],
  },
  {
    name: "Jawahar Nagar",
    slug: "jawahar-nagar",
    pinCodes: ["302004"],
    dispatchWindow: "Same-Day Express (East Jaipur)",
    landmarks: "Sector 1–7, Mama Ka Hotel, Birla Mandir Corridor & Tilak Nagar",
    zoneDirection: "East Jaipur",
    localGuide:
      "Jawahar Nagar Sectors 1–7 and Tilak Nagar (302004) are served with same-day local dispatch on high-puff disposables, Vaporesso XROS pods, and genuine UK salt nic e-liquids.",
    nearbySlugs: ["raja-park", "adarsh-nagar", "malviya-nagar"],
  },
  {
    name: "Murlipura & VKI",
    slug: "murlipura-vki",
    pinCodes: ["302013", "302032"],
    dispatchWindow: "Same-Day Express (North-West Jaipur)",
    landmarks: "Vishwakarma Industrial Area (VKI), Road No. 1–17, Sikar Road & Harmada",
    zoneDirection: "North-West Jaipur",
    localGuide:
      "Murlipura, VKI Industrial Area, and Sikar Road North (302013 / 302032) receive direct same-day courier dispatch in unbranded tamper-evident boxes for 18+ verified adult buyers.",
    nearbySlugs: ["vidyadhar-nagar", "jhotwara", "shastri-nagar"],
  },
  {
    name: "Amer Road & Jal Mahal",
    slug: "amer-road",
    pinCodes: ["302002", "302011", "302028"],
    dispatchWindow: "Same-Day Express (North Heritage Zone)",
    landmarks: "Jal Mahal, Subhash Chowk, Brahmapuri, Zorawar Singh Gate & Amer",
    zoneDirection: "North-East Jaipur",
    localGuide:
      "Amer Road, Jal Mahal, Subhash Chowk, and Brahmapuri (302002 / 302011 / 302028) are covered by Vape Shop Jaipur's same-day discreet delivery network.",
    nearbySlugs: ["johari-bazar", "shastri-nagar", "adarsh-nagar"],
  },
  {
    name: "Sirsi Road & Panchyawala",
    slug: "sirsi-road",
    pinCodes: ["302034", "302021"],
    dispatchWindow: "Same-Day Express (West Jaipur Extension)",
    landmarks: "Panchyawala, Bindayaka, Kanakpura & Vaishali West",
    zoneDirection: "West Jaipur Extension",
    localGuide:
      "Sirsi Road, Panchyawala, and Vaishali West (302034 / 302021) receive same-day local dispatch on QR-verified Elfbar, iGET, Lost Mary, and Uwell Caliburn devices.",
    nearbySlugs: ["vaishali-nagar", "chitrakoot", "jhotwara"],
  },
  {
    name: "Ajmer Road & Bhankrota",
    slug: "ajmer-road",
    pinCodes: ["302026", "302019"],
    dispatchWindow: "Same-Day Express (South-West Highway)",
    landmarks: "Bhankrota, Heerapura, DCM Ajmer Road & Mahindra SEZ Corridor",
    zoneDirection: "South-West Jaipur",
    localGuide:
      "Ajmer Road, DCM, Heerapura, and Bhankrota (302026 / 302019) qualify for same-day discreet courier delivery after quick WhatsApp stock confirmation.",
    nearbySlugs: ["nirman-nagar", "vaishali-nagar", "mansarovar"],
  },
  {
    name: "Transport Nagar & Agra Road",
    slug: "transport-nagar",
    pinCodes: ["302003", "302031"],
    dispatchWindow: "Same-Day Express (East Corridor)",
    landmarks: "Transport Nagar, Ghat Gate, Galta Gate, Sethi Colony & Jamdoli",
    zoneDirection: "East Jaipur Corridor",
    localGuide:
      "Transport Nagar, Sethi Colony, Ghat Gate, and Agra Road (302003 / 302031) enjoy same-day plain-box dispatch across all 60 original vape products.",
    nearbySlugs: ["adarsh-nagar", "raja-park", "johari-bazar"],
  },
  {
    name: "Gandhi Nagar & Bajaj Nagar",
    slug: "gandhi-nagar",
    pinCodes: ["302005", "302015"],
    dispatchWindow: "Same-Day Express (Central-South Jaipur)",
    landmarks: "Gandhi Nagar Railway Station, Bajaj Nagar Enclave, JLN Marg & Barkat Nagar",
    zoneDirection: "Central-South Jaipur",
    localGuide:
      "Gandhi Nagar and Bajaj Nagar (302005 / 302015) buyers get fast same-day delivery for original pod systems, nicotine salts, and factory-sealed disposables.",
    nearbySlugs: ["bapu-nagar", "lal-kothi", "malviya-nagar"],
  },
  {
    name: "Sindhi Camp & Station Road",
    slug: "sindhi-camp",
    pinCodes: ["302001", "302016"],
    dispatchWindow: "Same-Day Express (Central Transit Hub)",
    landmarks: "Jaipur Junction, Sindhi Camp Metro, Sansar Chandra Road & Polovictory",
    zoneDirection: "Central Jaipur",
    localGuide:
      "Sindhi Camp, Jaipur Junction, and Sansar Chandra Road (302001 / 302016) are served with rapid same-day discreet delivery and official brand QR verification.",
    nearbySlugs: ["bani-park", "mi-road", "c-scheme"],
  },
  {
    name: "Chitrakoot",
    slug: "chitrakoot",
    pinCodes: ["302021"],
    dispatchWindow: "Same-Day Express (West Jaipur)",
    landmarks: "Chitrakoot Stadium, Sector 1–9, Gandhi Path West & Akshardham",
    zoneDirection: "West Jaipur",
    localGuide:
      "Chitrakoot Sectors 1–9 and Akshardham (302021) receive same-day discreet doorstep delivery on Elf Bar, Lost Mary, iGET, Vaporesso, and Geekvape kits.",
    nearbySlugs: ["vaishali-nagar", "sirsi-road", "nirman-nagar"],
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
      "We dispatch across 34 Jaipur zones including Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, Mansarovar, Gopalpura Bypass, Shyam Nagar, Lal Kothi, Jawahar Nagar, Bani Park, MI Road, Civil Lines, Tonk Road, Jagatpura, Pratap Nagar, Vidyadhar Nagar, Adarsh Nagar, Bapu Nagar, Shastri Nagar, Sodala, Nirman Nagar, Durgapura, Sitapura, Sanganer, Jhotwara, Johari Bazar, Murlipura & VKI, Amer Road, Sirsi Road, Ajmer Road, Transport Nagar, Gandhi Nagar, Sindhi Camp, and Chitrakoot (all 302001–302039 Jaipur pin codes).",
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
