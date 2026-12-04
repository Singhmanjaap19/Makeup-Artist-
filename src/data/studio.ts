export type PortfolioCategory =
  | "All"
  | "Bridal Couture"
  | "Editorial & Runway"
  | "Red Carpet"
  | "Soft Glam";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  image: string;
  year: string;
  client: string;
  skinFinish: string;
  palette: string[];
  notes: string;
  aspect?: "tall" | "standard";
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
  brand: "Atelier Vance",
  artist: "Aria Vance",
  title: "Luxury Bridal & Editorial Makeup Artistry",
  tagline: "Sculpted radiance. Effortless skin. Timeless editorial beauty.",
  location: "SoHo, New York · Available Worldwide",
  email: "concierge@ateliervance.com",
  phone: "+91 93066 95594",
  whatsappNumber: "919306695594",
  instagram: "@atelier.vance",
  hours: "Tue – Sun · By Private Appointment",
  stats: [
    { value: "9+", label: "Years Backstage & Bridal" },
    { value: "420+", label: "Bespoke Brides & Campaigns" },
    { value: "18", label: "International Fashion Weeks" },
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

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "rose-champagne-editorial",
    title: "Luminous Rose Champagne",
    category: "Editorial & Runway",
    image: "/images/hero-editorial.jpg",
    year: "2026",
    client: "Vogue Fall Beauty Story",
    skinFinish: "Dewy Glass-Skin Prep",
    palette: ["#E2B9A6", "#C5937A", "#8B4A4A", "#3A221E"],
    notes:
      "Multi-dimensional rose-gold lid wash paired with brushed editorial brows and velvet terracotta lips.",
    aspect: "tall",
  },
  {
    id: "pearl-veil-bridal",
    title: "Pearl & Silk Veil Bride",
    category: "Bridal Couture",
    image: "/images/bridal-couture.jpg",
    year: "2026",
    client: "Lake Como Destination Wedding",
    skinFinish: "Soft Pearl Luminosity",
    palette: ["#F5E4D8", "#D9A996", "#B67C6D", "#6C453E"],
    notes:
      "16-hour waterproof skin preparation with diffused champagne shimmer and petal-rose satin lips.",
    aspect: "standard",
  },
  {
    id: "sculpted-copper-runway",
    title: "Burnished Copper Chiaroscuro",
    category: "Editorial & Runway",
    image: "/images/editorial-runway.jpg",
    year: "2026",
    client: "Paris Couture Presentation",
    skinFinish: "Satin Sculpted Radiance",
    palette: ["#D39A72", "#9A5B40", "#5E2B35", "#241514"],
    notes:
      "Molten metallic bronze foil across the lids balanced by structured cheekbones and glazed plum-berry lips.",
    aspect: "tall",
  },
  {
    id: "obsidian-velvet-gala",
    title: "Velvet Espresso Gala",
    category: "Red Carpet",
    image: "/images/red-carpet-glam.jpg",
    year: "2025",
    client: "Lincoln Center Premiere",
    skinFinish: "Velvet Soft-Matte",
    palette: ["#DFB49D", "#A96E58", "#6C3E34", "#1B1412"],
    notes:
      "Feathered espresso smoke with razor-fine winged liner, sculpted bronze warmth, and cinnamon-rose matte lip.",
    aspect: "standard",
  },
  {
    id: "lit-from-within-glow",
    title: "Alabaster Sunlit Skin",
    category: "Soft Glam",
    image: "/images/soft-glam-skin.jpg",
    year: "2026",
    client: "Summer Resort Campaign",
    skinFinish: "Ultra-Hydrated Second Skin",
    palette: ["#F4DFD0", "#DDA890", "#C5846C", "#7D5042"],
    notes:
      "Zero-powder serum complexion technique with draped apricot-rose blush and glassy caramel-nude gloss.",
    aspect: "tall",
  },
  {
    id: "atelier-bespoke-kit",
    title: "The Botanical & Couture Kit",
    category: "Bridal Couture",
    image: "/images/artist-atelier.jpg",
    year: "2026",
    client: "Atelier Vance Studio",
    skinFinish: "Luxury Prep & Pro Tools",
    palette: ["#FAF6F2", "#E8D5CB", "#C5937A", "#422E29"],
    notes:
      "Every appointment begins with lymphatic facial massage, Japanese cashmere brushes, and custom-blended pigments.",
    aspect: "standard",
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
      "Aria made me look like the most luminous version of myself. Sixteen hours later—after happy tears and dancing in Lake Como—my skin still looked like silk.",
    author: "Camille Laurent",
    role: "Bride · Lake Como",
    look: "Bespoke Bridal Couture",
  },
  {
    id: "t2",
    quote:
      "Few artists understand how editorial lighting interacts with real skin texture the way Aria does. Zero heavy retouching needed on set.",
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
