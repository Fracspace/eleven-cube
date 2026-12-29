export type Client = {
  name: string;
  url: string;
  industry: string;
  summary: string;
  services?: string[];
  challenge: string;
  solution: string;
  highlights?: [string, string][];
  stats?: [string, string][];
  result?: string;
};

export const clients: Client[] = [
  {
    name: "Fracspace",
    url: "fracspace.com",
    industry: "PropTech / Fractional Real Estate",
    summary: "Digital solutions and growth support tailored for modern fractional real estate ownership.",
    services: ["Web Development", "Investor Mobile App Development", "Content & Blog Strategy", "Performance Marketing (Meta Ads)"],
    challenge:
      "Fractional real estate was a new concept for many buyers, making market education essential before anyone would commit to an investment. Beyond generating demand, Fracspace needed a seamless, transparent way for investors to track their ownership after purchasing.",
    solution: "We delivered a full-stack web, app, and marketing ecosystem.",
    highlights: [
      ["Education & Web", "Built the website and published educational blogs explaining how fractional ownership works to build trust and organic credibility."],
      ["Lead Generation", "Launched targeted Meta ad campaigns to capture qualified buyer leads and drive sales."],
      ["Custom Investor App", "Developed a dedicated mobile app allowing buyers to track their property portfolio, payouts, and asset performance in real time."],
    ],
    stats: [
      ["200+", "fractions sold"],
      ["200+", "customers"],
    ],
    result: "Featured in Forbes DGEMS Select 200 and other leading publications.",
  },
  {
    name: "Atithis Academy",
    url: "atithis.academy",
    industry: "Hotel Management & Hospitality Education",
    summary: "Helping a premier hospitality academy attract, engage, and convert aspiring industry leaders.",
    services: ["Web Development", "Graphic Design", "Social Media Management"],
    challenge:
      "Prospective students and parents need clear, accessible information on courses, curriculum, and academy credentials, alongside a consistent visual presence to stay top-of-mind.",
    solution:
      "We developed the academy website to clearly present its programs and offerings, supported by ongoing graphic design and social media management to build authority and engagement.",
    result: "Courses, curriculum, and credentials now live in one clear website, with design and social media handled by the same team.",
  },
  {
    name: "Altaira",
    url: "altaira.lk",
    industry: "Fractional Real Estate & Resort Hospitality",
    summary: "Elevating digital brand presence and investor acquisition for a standout resort destination.",
    services: ["Web Development", "Digital Marketing", "Go-To-Market Lead Generation"],
    challenge:
      "Investors evaluating fractional resort ownership need a clear, immersive view of the property’s features and amenities, alongside a structured go-to-market engine to generate qualified buyer leads.",
    solution:
      "We built a website designed to showcase the property’s features and amenities so prospective investors can evaluate the opportunity and buy fractions with confidence, backed by digital marketing solutions to drive leads and launch the offering into the market.",
    result: "Investors can explore the property’s features and amenities in one place, with lead generation supporting the market launch.",
  },
  {
    name: "Journeys of Life",
    url: "journeysoflife.co",
    industry: "Video Editing & Creative Production",
    summary: "Collaborating with creative storytellers to present their craft and scale digital reach.",
    services: ["Web Development", "Social Media Management"],
    challenge:
      "A video editing firm needs a clean digital home to present its capabilities and an active social presence that keeps its brand visible to creators and clients.",
    solution:
      "We built their website and handle their social media management to highlight their editing craft, strengthen brand recall, and support inbound inquiries.",
    result: "The firm has a dedicated home for its editing work and an actively managed social presence behind it.",
  },
  {
    name: "Dhobhighaat",
    url: "dhobhighaat.com",
    industry: "On-Demand Laundry & Local Services",
    summary: "Modernizing local service operations with streamlined tech and targeted customer acquisition.",
    services: ["Web Development", "WhatsApp-Based Order Management", "Social Media Management"],
    challenge:
      "Local laundry customers expect fast, low-friction booking and updates without navigating complex portals, while the business needs steady local awareness.",
    solution:
      "We delivered a website paired with WhatsApp-based order management for laundry services, streamlining how orders are placed and coordinated, backed by social media management.",
    result: "Orders are placed and coordinated on WhatsApp, so customers have no separate portal to learn.",
  },
  {
    name: "XportScore",
    url: "xportscore.com",
    industry: "Import & Export / Global Trade Services",
    summary: "Strengthening digital infrastructure and B2B visibility for global trade operations.",
    challenge:
      "B2B trade and logistics platforms need rock-solid credibility, clear data presentation, and streamlined digital processes to serve international clients.",
    solution: "A stronger digital foundation built to attract and convert global trade partners.",
  },
  {
    name: "Iva Essentials",
    url: "ivaessentials.com",
    industry: "D2C E-Commerce / Pooja Kits & Spiritual Essentials",
    summary: "Building a seamless online shopping experience and digital growth engine for curated spiritual and pooja essentials.",
    services: ["Custom E-Commerce Development", "Digital Marketing Solutions"],
    challenge:
      "Selling curated pooja kits and essentials online calls for a tailored storefront that honors tradition while making browsing and checkout effortless, paired with campaigns that capture seasonal demand.",
    solution:
      "We built a custom e-commerce website specifically for their catalog and paired it with targeted marketing solutions to drive discovery, conversions, and repeat orders.",
    result: "A custom storefront shaped around the pooja kit catalog, with marketing in place for seasonal demand and repeat orders.",
  },
];
