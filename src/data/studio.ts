export type PortfolioCategory =
  | "All"
  | "Indian Bridal"
  | "Bridal Couture"
  | "Hair & Styling"
  | "Soft Glam";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  image: string;
  imagePosition?: string;
  location: string;
  year: string;
  client: string;
  skinFinish: string;
  palette: string[];
  notes: string;
  aspect?: "tall" | "standard";
}

export interface ServiceLocation {
  id: string;
  name: string;
  region: string;
  badge: string;
  description: string;
}

export type ServiceTab = "Bridal" | "Events & Editorial" | "Masterclasses";

export interface ServicePackage {
  id: string;
  tab: ServiceTab;
  name: string;
  tagline: string;
  price: string;
  duration: string;
  featured?: boolean;
  includes: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  look: string;
}

export const STUDIO_INFO = {
  brand: "Komal Kaur",
  artist: "Komal Kaur",
  title: "Luxury Bridal & Editorial Makeup Artistry",
  tagline: "Sculpted radiance. Effortless skin. Timeless editorial beauty.",
  location: "Alberta · British Columbia · Available Worldwide",
  email: "glambykomalkaur13@gmail.com",
  phone: "+14373131400",
  whatsappNumber: "14373131400",
  instagram: "@glambykomalkaur",
  instagramUrl: "https://www.instagram.com/glambykomalkaur?jplx=MWdkNWU4bWNxMXY5cw==",
  tiktok: "@_kaurkomal_",
  tiktokUrl: "https://www.tiktok.com/@_kaurkomal_?_r=1&_t=ZS-9Byr46VxI3i",
  pinterest: "Pinterest",
  pinterestUrl: "https://pin.it/yTyb7OCPt",
  hours: "Tue – Sun · By Private Appointment",
  stats: [
    {
      id: "years",
      from: 1,
      to: 6,
      suffix: "+",
      label: "Years of Experience",
    },
    {
      id: "countries",
      title: "India & Canada",
      label: "Beauty Expertise",
    },
  ],
};

export const PRESS_MARQUEE = [
  "VOGUE BEAUTY",
  "HARPER'S BAZAAR",
  "ELLE EDITORIAL",
  "THE KNOT COUTURE",
  "MILAN FASHION WEEK",
  "CHARLOTTE TILBURY PRO",
  "DIOR BACKSTAGE",
  "PAT McGRATH LABS",
];

export const SERVICE_LOCATIONS: ServiceLocation[] = [
  {
    id: "british-columbia",
    name: "British Columbia",
    region: "Canada",
    badge: "On-Location & Studio",
    description:
      "Luminous soft-glam, outdoor bridal looks, and bridal party styling across BC.",
  },
  {
    id: "alberta",
    name: "Alberta",
    region: "Canada",
    badge: "On-Location & Studio",
    description:
      "Bridal makeup, reception glam, and timeless hairstyling across Alberta.",
  },
  {
    id: "india",
    name: "India",
    region: "Bridal & Festive",
    badge: "Destination Bookings",
    description:
      "Royal Indian bridal couture, Sangeet glam, and traditional wedding artistry.",
  },
  {
    id: "worldwide",
    name: "Available Worldwide",
    region: "International",
    badge: "Global Travel",
    description:
      "Destination weddings and special occasion travel bookings around the globe.",
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "indian-bridal-crimson",
    title: "Crimson & Gold Bridal Shimmer",
    category: "Indian Bridal",
    image: "/images/indian-bridal-crimson.jpg",
    imagePosition: "object-top",
    location: "India",
    year: "2026",
    client: "Royal Bridal Commission",
    skinFinish: "Luminous Satin & Rose-Gold Foil",
    palette: ["#EBD5C5", "#C5937A", "#9E1B32", "#2D4A3E"],
    notes:
      "Rose-champagne metallic lid wash paired with feathered lashes, glowing complexion, and timeless crimson velvet lips.",
    aspect: "tall",
  },
  {
    id: "cottage-bridal-couple",
    title: "Countryside Veil & Bridal Glow",
    category: "Bridal Couture",
    image: "/images/cottage-bridal-couple.jpg",
    imagePosition: "object-[50%_75%]",
    location: "Alberta, Canada",
    year: "2026",
    client: "Alberta Bridal Wedding",
    skinFinish: "Soft Daylight Radiance",
    palette: ["#FAF6F2", "#E8D5CB", "#C5937A", "#5C6450"],
    notes:
      "Effortless romantic bridal look with sculpted soft-glam skin and classic bridal chignon designed for outdoor portraits.",
    aspect: "tall",
  },
  {
    id: "sangeet-champagne-glam",
    title: "Sangeet Champagne & Bronze",
    category: "Soft Glam",
    image: "/images/sangeet-champagne-glam.jpg",
    imagePosition: "object-top",
    location: "India",
    year: "2026",
    client: "Sangeet & Cocktail Evening",
    skinFinish: "Glass-Skin Shimmer & Soft Matte Lip",
    palette: ["#F3E9E2", "#C5937A", "#8B5E4B", "#4A372D"],
    notes:
      "Gilded champagne eyelids with winged liner, dewy cheekbone highlight, and soft mauve-rose lips paired with glossy waves.",
    aspect: "tall",
  },
  {
    id: "indian-bridal-velvet",
    title: "Emerald & Berry Bridal Glow",
    category: "Indian Bridal",
    image: "/images/indian-bridal-velvet.jpg",
    imagePosition: "object-top",
    location: "India",
    year: "2026",
    client: "Heritage Wedding Ceremony",
    skinFinish: "Dewy Pearl & Berry Velvet",
    palette: ["#F4DFD0", "#D9A996", "#8B3A4A", "#9E1B32"],
    notes:
      "Radiant rosy-blush complexion, defined kohl-rimmed eyes, and rich berry-mauve lip color complementing red velvet embroidery.",
    aspect: "standard",
  },
  {
    id: "lakeside-soft-glam",
    title: "Lakeside Glow & Soft Waves",
    category: "Soft Glam",
    image: "/images/lakeside-soft-glam.jpg",
    imagePosition: "object-top",
    location: "British Columbia, Canada",
    year: "2026",
    client: "British Columbia Lakeside Event",
    skinFinish: "Lit-From-Within Second Skin",
    palette: ["#F5E4D8", "#DDA890", "#B55D4C", "#4A3228"],
    notes:
      "Natural sun-kissed complexion with softly defined brows, terracotta-rose satin lip, and voluminous bouncy waves.",
    aspect: "tall",
  },
  {
    id: "pearl-bridal-hair",
    title: "Pearl-Kissed Bridal Waves",
    category: "Hair & Styling",
    image: "/images/pearl-bridal-hair.jpg",
    imagePosition: "object-center",
    location: "Alberta & BC, Canada",
    year: "2026",
    client: "Reception & Bridal Styling",
    skinFinish: "Glossy Cascade & Pearl Pins",
    palette: ["#F3E9E2", "#D39A72", "#8B5A3C", "#3A221E"],
    notes:
      "Romantic sculpted waves adorned with delicate hand-placed pearl pins crafted for bridal receptions and special occasions.",
    aspect: "tall",
  },
  {
    id: "reception-billiards-bride",
    title: "Reception High Updo & Soft Glam",
    category: "Bridal Couture",
    image: "/images/reception-billiards-bride.jpg",
    imagePosition: "object-bottom",
    location: "British Columbia, Canada",
    year: "2026",
    client: "Evening Reception Editorial",
    skinFinish: "Luminous Evening Satin",
    palette: ["#FAF6F2", "#D9A996", "#8C6B53", "#241B16"],
    notes:
      "Statement face-framing high updo paired with soft bronze sculpting built to last from cocktail hour through late-night celebrations.",
    aspect: "standard",
  },
  {
    id: "bridal-veil-updo",
    title: "Classic Chignon & Cathedral Veil",
    category: "Hair & Styling",
    image: "/images/bridal-veil-updo.jpg",
    imagePosition: "object-top",
    location: "Alberta, Canada",
    year: "2026",
    client: "Bridal Suite Prep",
    skinFinish: "Timeless Bridal Updo & Veil Placement",
    palette: ["#FAF6F2", "#E8D5CB", "#C5937A", "#422E29"],
    notes:
      "Structured romantic bridal updo secured for effortless sheer veil drape and all-day ceremony hold.",
    aspect: "tall",
  },
  {
    id: "bridal-party-forest",
    title: "Woodland Bridal & Suite Glam",
    category: "Bridal Couture",
    image: "/images/bridal-party-forest.jpg",
    imagePosition: "object-center",
    location: "British Columbia, Canada",
    year: "2026",
    client: "Glam & Go by Komal Kaur",
    skinFinish: "Glowing Natural Radiance",
    palette: ["#F5E4D8", "#D9A996", "#C5937A", "#6C453E"],
    notes:
      "Luminous bridal makeup and harmonized soft-glam styling for the bride and bridesmaids in natural daylight.",
    aspect: "tall",
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "bridal-couture",
    tab: "Bridal",
    name: "The Bespoke Bridal Couture",
    tagline: "Full-day luxury artistry from morning prep through first dance.",
    price: "$1,450",
    duration: "Trial + Full Wedding Day",
    featured: true,
    includes: [
      "90-minute private studio bridal consultation & full look trial",
      "Cryo-lymphatic facial prep & glass-skin hydration ritual",
      "16-hour flash-proof luxury complexion & custom individual lashes",
      "Curated touch-up kit (full-size lip shade, blotting silk, mini mist)",
      "On-location stay through ceremony & portrait golden hour",
    ],
  },
  {
    id: "bridal-suite",
    tab: "Bridal",
    name: "Bridal Suite Experience",
    tagline: "Harmonized soft-glam artistry for your bridal party & mothers.",
    price: "$290 / guest",
    duration: "50 mins per person",
    includes: [
      "Tailored skin-tone matched radiance for every guest",
      "Choice of luminous soft glam or timeless satin finish",
      "Faux-mink cluster lash customization included",
      "Coordinated studio timeline & senior assistant team",
    ],
  },
  {
    id: "red-carpet-glam",
    tab: "Events & Editorial",
    name: "Red Carpet & Evening Glam",
    tagline: "Camera-ready sculpted beauty for galas, premieres, and milestones.",
    price: "$360",
    duration: "75 mins",
    featured: true,
    includes: [
      "Barrier-boosting peptide mask & eye de-puffing prep",
      "High-definition airbrush or hand-buffed luminous base",
      "Editorial eye sculpting & custom lash layering",
      "Transfer-resistant lip pairing & mini touch-up pouch",
    ],
  },
  {
    id: "editorial-day-rate",
    tab: "Events & Editorial",
    name: "Editorial & Campaign Day Rate",
    tagline: "On-set beauty direction for lookbooks, magazines, and brand shoots.",
    price: "$1,600",
    duration: "Up to 8 Hours",
    includes: [
      "Moodboard collaboration & shade palette curation pre-shoot",
      "Multiple look transitions & texture transformations on set",
      "Continuous camera-monitor skin & shine refinement",
      "Dedicated kit stocked with luxury clean & pro formulas",
    ],
  },
  {
    id: "private-lesson",
    tab: "Masterclasses",
    name: "1-on-1 Signature Face Lesson",
    tagline: "Master your own features, everyday glow, and 10-minute evening transition.",
    price: "$480",
    duration: "2.5 Hours",
    featured: true,
    includes: [
      "Complete audit of your current makeup & skincare vanity",
      "Half-face live demonstration with guided hands-on practice",
      "Custom shade-matching dossier & personalized product edit",
      "Step-by-step face chart PDF to reference anytime",
    ],
  },
  {
    id: "pro-artistry-mentorship",
    tab: "Masterclasses",
    name: "Pro Artist Editorial Intensive",
    tagline: "Advanced skin-alchemy, lighting awareness, and bridal business mastery.",
    price: "$950",
    duration: "Full Day (5 Hours)",
    includes: [
      "Live model demonstration covering two signature studio looks",
      "Color theory for diverse undertones under flash & daylight",
      "Kit curation strategy & luxury client experience blueprint",
      "Professional portfolio photography of your finished look",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Skin Alchemy & Sculpting",
    description:
      "Every luminous finish starts beneath the pigment. We awaken circulation with chilled cryo-globes, lymphatic massage, and layered botanical hydration.",
  },
  {
    number: "02",
    title: "Chromatic Harmony",
    description:
      "Custom-blended foundations and rose-bronze undertones calibrated precisely to your skin, outfit palette, and venue lighting.",
  },
  {
    number: "03",
    title: "Micro-Layering Technique",
    description:
      "Sheer cream veils built weightlessly so skin looks like radiant skin—never heavy, cakey, or masked—even in 4K macro close-ups.",
  },
  {
    number: "04",
    title: "Weightless Longevity",
    description:
      "Waterproof sealing mists and strategic velvet setting ensure your look endures tears, champagne, and midnight dancing effortlessly.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Komal made me look like the most luminous version of myself. Sixteen hours later—after happy tears and dancing in Lake Como—my skin still looked like silk.",
    author: "Camille Laurent",
    role: "Bride · Lake Como",
    look: "Bespoke Bridal Couture",
  },
  {
    id: "t2",
    quote:
      "Few artists understand how editorial lighting interacts with real skin texture the way Komal does. Zero heavy retouching needed on set.",
    author: "Marcus Chen",
    role: "Fashion Director · Editorial",
    look: "Campaign Art Direction",
  },
  {
    id: "t3",
    quote:
      "The 1-on-1 lesson completely transformed my routine. I finally know which undertones flatter me and can do a polished red-carpet eye in ten minutes.",
    author: "Elena Rostova",
    role: "Private Client · Tribeca",
    look: "Signature Face Lesson",
  },
];
