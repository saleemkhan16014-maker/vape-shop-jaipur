export interface JaipurHub {
  name: string;
  slug: string;
  pinCodes: string[];
  dispatchWindow: string;
  landmarks: string;
}

export const jaipurHubs: JaipurHub[] = [
  {
    name: "Malviya Nagar",
    slug: "malviya-nagar",
    pinCodes: ["302017"],
    dispatchWindow: "Same-Day Express",
    landmarks: "World Trade Park, Gaurav Tower & Sector 1–14",
  },
  {
    name: "Vaishali Nagar",
    slug: "vaishali-nagar",
    pinCodes: ["302021"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Amrapali Circle, Gandhi Path & Queens Road",
  },
  {
    name: "C-Scheme",
    slug: "c-scheme",
    pinCodes: ["302001"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Ahinsa Circle, Ashok Marg & Panch Batti",
  },
  {
    name: "Raja Park",
    slug: "raja-park",
    pinCodes: ["302004"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Fashion Street, Gurudwara Circle & Adarsh Nagar",
  },
  {
    name: "Mansarovar",
    slug: "mansarovar",
    pinCodes: ["302020"],
    dispatchWindow: "Same-Day Express",
    landmarks: "New Sanganer Road, Madhyam Marg & Shipra Path",
  },
  {
    name: "Bani Park",
    slug: "bani-park",
    pinCodes: ["302016"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Collectorate Circle, Sindhi Camp & Station Road",
  },
  {
    name: "MI Road",
    slug: "mi-road",
    pinCodes: ["302001", "302003"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Panch Batti, Ajmeri Gate & Paanch Batti",
  },
  {
    name: "Civil Lines",
    slug: "civil-lines",
    pinCodes: ["302006"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Civil Lines Metro, Sodala & Jacob Road",
  },
  {
    name: "Tonk Road",
    slug: "tonk-road",
    pinCodes: ["302015", "302018"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Lal Kothi, Gopalpura Bypass & Durgapura",
  },
  {
    name: "Jagatpura",
    slug: "jagatpura",
    pinCodes: ["302017", "302025"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Mahal Road, Akshay Patra & Sitapura Link",
  },
  {
    name: "Pratap Nagar",
    slug: "pratap-nagar",
    pinCodes: ["302033"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Haldighati Marg, Sector 6–28 & Sanganer Airport Rd",
  },
  {
    name: "Vidyadhar Nagar",
    slug: "vidyadhar-nagar",
    pinCodes: ["302039"],
    dispatchWindow: "Same-Day Express",
    landmarks: "Central Spine, Sikar Road & Ambabari",
  },
];

export const jaipurPinCodeMap: Record<string, string> = {
  "302001": "C-Scheme, MI Road & Pink City Central",
  "302002": "Hawa Mahal, Johari Bazar & Badi Chaupar",
  "302003": "MI Road, Tripolia Bazar & Johari Bazar",
  "302004": "Raja Park, Adarsh Nagar & Jawahar Nagar",
  "302005": "Bajaj Nagar & Gandhi Nagar",
  "302006": "Civil Lines, Sodala & Hawa Sadak",
  "302007": "Jhotwara & Ambabari",
  "302012": "Jhotwara, Khatipura & Vaishali Extension",
  "302015": "Tonk Road, Lal Kothi, Bapu Nagar & Barkat Nagar",
  "302016": "Bani Park, Shastri Nagar & Sindhi Camp",
  "302017": "Malviya Nagar & Jagatpura",
  "302018": "Durgapura, Gopalpura & Maharani Farm",
  "302019": "Shyam Nagar, Nirman Nagar & Ajmer Road",
  "302020": "Mansarovar & Patrakar Colony",
  "302021": "Vaishali Nagar, Chitrakoot & Hanuman Nagar",
  "302022": "Sitapura Industrial Area",
  "302025": "Jagatpura & Kho Nagoriyan",
  "302029": "Sanganer & Airport Corridor",
  "302033": "Pratap Nagar & Haldighati Marg",
  "302039": "Vidyadhar Nagar & Sikar Road",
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
      "We dispatch across major Jaipur zones including Malviya Nagar, Vaishali Nagar, C-Scheme, Raja Park, Mansarovar, Bani Park, MI Road, Civil Lines, Tonk Road, Jagatpura, Pratap Nagar, and Vidyadhar Nagar. Pin code availability can be checked directly using the Pin Code checker above.",
  },
  {
    question: "How can I check live stock and place an inquiry in Jaipur?",
    answer:
      "Browse the verified catalog by category, brand, or puff count, then use the inquiry form or direct concierge contact button to confirm live Jaipur stock availability, compatible pods or coils, and dispatch timing.",
  },
  {
    question: "Are orders packed in discreet packaging?",
    answer:
      "Yes. All orders are dispatched in plain, unbranded, tamper-evident outer packaging without external product descriptions to protect customer privacy across Jaipur.",
  },
  {
    question: "What is the minimum age requirement to order in Jaipur?",
    answer:
      "Strictly 18+ only (and compliant with applicable Indian regulations). Products containing nicotine are strictly intended only for existing adult consumers aged 18 years or older, and age verification is mandatory prior to fulfillment and delivery.",
  },
];
