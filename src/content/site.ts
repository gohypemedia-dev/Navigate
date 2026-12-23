/**
 * ------------------------------------------------------------------
 *  NAVIGATE FOOD MALLS — SITE CONTENT
 * ------------------------------------------------------------------
 *  Every word, number, image and project on the website lives in
 *  this one file so the team can update content without touching
 *  any layout or animation code.
 *
 *  Items marked  // TODO(client)  are placeholders waiting for the
 *  real details from Navigate (project names, photos, contact info,
 *  brand logos, confirmed figures).
 * ------------------------------------------------------------------
 */

export const site = {
  name: "Navigate Food Malls",
  shortName: "Navigate",
  tagline: "We Build the Infrastructure. You Build the Brand.",
  copyrightYear: 2026,
  description:
    "Navigate Food Malls is a Restaurant-as-a-Service platform developing fully equipped, plug-and-play restaurant infrastructure for established restaurant brands.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.navigatefoodmalls.com", // TODO(client): confirm domain
  contact: {
    email: "partners@navigatefoodmalls.com", // TODO(client): confirm email ID
    phone: "+91 00000 00000", // TODO(client): confirm public business phone number
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000", // TODO(client): digits only, with country code
    address: "Navigate Food Malls · Bengaluru, Karnataka",
    officeMapUrl: "https://maps.app.goo.gl/JqWm5Dd4RygTEDG29",
    officeMapEmbedUrl:
      "https://maps.google.com/maps?q=Navigate+Food+Malls,+Mallikarjuna+Complex,+opp.+HMT+ground,+AK+Colony,+RT+Nagar,+Bengaluru,+Karnataka+560032&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  social: [
    { label: "LinkedIn", href: "#" }, // TODO(client)
    { label: "Instagram", href: "#" }, // TODO(client)
  ],
}

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Network", href: "/network" },
  { label: "Insights", href: "/insights" },
  { label: "Partner With Us", href: "/partner" },
] as const

/* ------------------------------------------------------------------ */
/*  HOME                                                               */
/* ------------------------------------------------------------------ */

export const home = {
  hero: {
    eyebrow: "Restaurant-as-a-Service · Est. 2017 · Bengaluru",
    title: ["We Build the", "Infrastructure.", "You Build the Brand."],
    accentWord: "Infrastructure.",
    lead: "A Restaurant-as-a-Service platform developing fully equipped, plug-and-play restaurant infrastructure for established restaurant brands across India.",
    /** Rotating banner — each slide wipes in with a slow zoom. */
    slides: [
      { image: "/images/landmark-night-aerial.jpg", alt: "Aerial night view of an operational Navigate Food Malls highway destination", label: "Landmark highway destinations" },
      { image: "/images/empire-highway-render.jpg", alt: "Architectural view of a flagship highway restaurant destination at dusk", label: "Plug-and-play restaurant spaces" },
      { image: "/images/landmark-render-dusk.jpg", alt: "Architectural render of a sculptural Navigate Food Malls destination", label: "Built for leading brands" },
      { image: "/images/channapatna-complex.jpg", alt: "Multi-brand commercial food complex architectural concept", label: "Channapatna & city developments" },
    ],
    slideDuration: 6, // seconds per slide
  },
  statement:
    "Founded in Bengaluru in 2017, Navigate Food Malls bridges real estate, infrastructure development and restaurant operations. We identify prime locations, invest in world-class spaces and manage the asset — so established brands can focus solely on great food and hospitality.",
  concept: {
    eyebrow: "The Concept",
    title: "Fully loaded.",
    titleAccent: "Plug-and-play.",
    body: "What flexible workspaces did for offices, Navigate does for restaurants. We build and maintain the infrastructure; partner brands step in and operate day-to-day — focusing entirely on delivering exceptional food and guest experiences.",
    points: [
      { title: "Prime locations", body: "Strategic highway and urban sites chosen using location and data intelligence for visibility and footfall." },
      { title: "Turnkey infrastructure", body: "Fully equipped, premium kitchens, interiors and facilities tailored to leading brands." },
      { title: "Ready to operate", body: "Plug-and-play expansion that cuts complexity, time and capital. We maintain the asset end to end." },
    ],
    image: "/images/projects/image10.jpeg",
    imageSecondary: "/images/projects/image6.jpeg",
  },
  highlights: [
    { value: 10, suffix: "", decimals: 0, label: "Operational locations" },
    { value: 16, suffix: "", decimals: 0, label: "Restaurant branches across our network" },
    { value: 6, suffix: "", decimals: 0, label: "Locations under development" },
    { value: 4.2, suffix: "L", decimals: 1, label: "Sq. ft. total portfolio area" },
  ],
  process: {
    eyebrow: "How it works",
    title: "From empty land to a thriving destination.",
    steps: [
      {
        no: "01",
        title: "Identify",
        body: "We source and evaluate strategic highway and city sites with high visibility, access and catchment potential.",
        image: "/images/city-flyover.jpg",
      },
      {
        no: "02",
        title: "Invest",
        body: "Navigate invests in the property and infrastructure — removing heavy upfront capital burdens for restaurant brands.",
        image: "/images/navigate-invest-plan.jpg",
      },
      {
        no: "03",
        title: "Develop",
        body: "Architecture, construction and project execution managed end to end by one accountable team.",
        image: "/images/navigate-develop-site.jpg",
      },
      {
        no: "04",
        title: "Equip",
        body: "Commercial kitchens, interiors, utilities and facilities delivered fully loaded and ready to launch.",
        image: "/images/navigate-equip-kitchen.jpg",
      },
      {
        no: "05",
        title: "Brand Operates, We Maintain",
        body: "Partner brands run day-to-day restaurant operations from the premises while Navigate maintains the property and infrastructure.",
        image: "/images/navigate-travellers-diners.jpg",
      },
    ],
  },
  models: [
    {
      key: "highway",
      eyebrow: "Model 01",
      title: "Highway Projects",
      spec: "Typical plot: ~1 acre (44,000 sq. ft.)",
      body: "Large-scale food destinations developed on long-term leased land along India's busiest national highways and expressways — minimum 200 ft frontage for maximum visibility and access.",
      image: "/images/landmark-night-aerial.jpg",
      video: "/videos/channapatna-tour.mp4",
    },
    {
      key: "city",
      eyebrow: "Model 02",
      title: "City Projects",
      spec: "Typical plot: 6,000 – 10,000 sq. ft.",
      body: "Prime commercial buildings, plots and developments in Bengaluru and India's fast-growing urban markets, engineered to accommodate leading food brands.",
      image: "/images/channapatna-complex.jpg",
      video: "/videos/rr-nagar-tour.mp4",
    },
  ],
  audiences: [
    {
      eyebrow: "For restaurant brands",
      title: "Expand faster, with less capital.",
      body: "Step into fully equipped, ready-to-operate restaurant spaces in prime locations.",
      cta: "Brand enquiries",
      href: "/partner?type=brand",
      image: "/images/navigate-equip-kitchen.jpg",
    },
    {
      eyebrow: "For property owners",
      title: "Turn your land into a landmark.",
      body: "Partner with us to develop long-term, professionally managed food destinations.",
      cta: "Landlord enquiries",
      href: "/partner?type=landlord",
      image: "/images/highway-aerial.jpg",
    },
  ],
  cta: {
    title: "Let's build what's next",
    titleAccent: "together.",
    body: "Whether you lead a restaurant brand or own the perfect site, we'd like to hear from you.",
  },
}

/* ------------------------------------------------------------------ */
/*  HOW THE MODEL WORKS — diagram on Home & About                     */
/* ------------------------------------------------------------------ */

export const modelFlow = {
  eyebrow: "How the model works",
  title: "One platform. Every partner wins.",
  intro: "We build & maintain the premises. The restaurant brand runs day-to-day operations. Four stakeholders, one aligned chain.",
  nodes: [
    {
      key: "owner",
      role: "The landowner",
      title: "Property Owners",
      image: "/images/highway-aerial.jpg",
      gives: "Prime highway (~1 acre) or city (6k–10k sq. ft.) property",
      gets: "Rental or revenue-share income and a professionally managed landmark",
    },
    {
      key: "navigate",
      role: "The platform",
      title: "Navigate",
      image: "/images/landmark-render-dusk.jpg",
      gives: "Location identification, investment, development & maintenance",
      gets: "A profitable, asset-backed network of food destinations",
    },
    {
      key: "brand",
      role: "The operator",
      title: "Restaurant Brands",
      image: "/images/navigate-equip-kitchen.jpg",
      gives: "Day-to-day operations, menu, team & guest hospitality",
      gets: "Plug-and-play premises without heavy infrastructure capex",
    },
    {
      key: "guest",
      role: "The guest",
      title: "Travellers & Diners",
      image: "/images/navigate-travellers-diners.jpg",
      gives: "Footfall and repeat loyalty",
      gets: "Trusted brands, hygiene and great food on every journey",
    },
  ],
  services: ["Identify", "Invest", "Develop", "Equip", "Maintain"],
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                              */
/* ------------------------------------------------------------------ */

export const about = {
  hero: {
    eyebrow: "About Navigate · Founded 2017 · Bengaluru",
    title: "Reimagining the future of",
    titleAccent: "restaurant infrastructure.",
    image: "/images/landmark-night-aerial.jpg",
  },
  story: {
    eyebrow: "Our Story",
    meta: "Founded in 2017 · Bengaluru, India · Founders: Firdos Khan R & Naveed Khan",
    title: "Great brands shouldn't be held back by real estate.",
    paragraphs: [
      "Founded in 2017 in Bengaluru, India by Firdos Khan R and Naveed Khan, Navigate Food Malls is a pioneering restaurant infrastructure and development platform driven by a vision to transform how restaurant businesses expand, operate and scale.",
      "Over the years, Navigate has evolved into an integrated platform that identifies prime locations, develops world-class restaurant infrastructure and creates fully equipped, ready-to-operate spaces for established restaurant brands.",
      "Our Restaurant-as-a-Service model bridges the gap between real estate, infrastructure development and restaurant operations. We take responsibility for the infrastructure, investment, development and facility management — enabling brands to focus on their core strength: delivering exceptional food and hospitality experiences.",
    ],
    image: "/images/empire-highway-render.jpg",
  },
  vision: {
    title: "Vision",
    body: "To become India's most trusted and scalable restaurant infrastructure platform, creating landmark destinations and enabling restaurant brands to expand with greater speed, efficiency and confidence.",
  },
  mission: {
    title: "Mission",
    body: "To build an operating-led, asset-backed and commercially sustainable ecosystem of highway and city food destinations — where we build and maintain the premises, and leading brands thrive.",
  },
  differentiators: {
    eyebrow: "What Makes Navigate Different",
    title: "At the intersection of technology, infrastructure & hospitality.",
    items: [
      {
        title: "Location & Data Intelligence",
        body: "Identifying strategic, high-potential locations across highways and urban markets using visibility, access and catchment insights.",
      },
      {
        title: "Infrastructure Development",
        body: "Investing in and developing fully equipped, premium restaurant spaces tailored to the requirements of leading brands.",
      },
      {
        title: "Plug-and-Play Expansion",
        body: "Providing restaurant operators with ready-to-operate infrastructure, reducing the complexity, time and capital required for expansion.",
      },
      {
        title: "End-to-End Asset Management",
        body: "Managing the underlying infrastructure, facilities and property ecosystem to ensure long-term operational efficiency.",
      },
    ],
  },
  advantage: {
    eyebrow: "Our Competitive Advantage",
    title: "Profitability-led by design.",
    paragraphs: [
      "Navigate is uniquely positioned in the restaurant infrastructure ecosystem through an operating-led, asset-backed and commercially sustainable business model.",
      "While much of the industry focuses on expansion through capital deployment and scale, Navigate has built its platform around operating efficiency, disciplined investments and profitability.",
      "We take pride in being a profitability-led business in an emerging infrastructure category — demonstrating that restaurant infrastructure can be developed and scaled sustainably rather than relying solely on aggressive expansion or external funding.",
    ],
  },
  model: {
    eyebrow: "Our Business Model",
    title: "Restaurant-as-a-Service",
    body: "We own the complexity of infrastructure so our partners can own the guest experience.",
    pillars: [
      { title: "Identify", body: "Strategic sourcing of prime highway (~1 acre) and city (6k–10k sq. ft.) sites." },
      { title: "Invest", body: "Disciplined capital deployed by Navigate to develop each landmark." },
      { title: "Develop", body: "Design, construction and project execution delivered end to end." },
      { title: "Equip", body: "Commercial kitchens, interiors and facilities, ready on day one." },
      { title: "Maintain", body: "Ongoing property & facility management while brands run operations." },
    ],
  },
  why: {
    eyebrow: "Why Navigate",
    title: "One partner. Every layer of infrastructure.",
    reasons: [
      { title: "Capital efficiency", body: "Brands expand without the heavy upfront cost of building and equipping new sites." },
      { title: "Speed to market", body: "Plug-and-play spaces cut months from the typical opening timeline." },
      { title: "Prime locations", body: "Data-backed highway and city sites with proven visibility and footfall potential." },
      { title: "World-class standards", body: "Infrastructure designed and equipped to premium hospitality benchmarks." },
      { title: "Hassle-free operations", body: "Facility management and maintenance handled end to end by our team." },
      { title: "Sustainable & profitable", body: "An operating-led, asset-backed partner built for long-term stability." },
    ],
  },
}

/* ------------------------------------------------------------------ */
/*  SOLUTIONS                                                          */
/* ------------------------------------------------------------------ */

export const solutions = {
  hero: {
    eyebrow: "Our Solutions",
    title: "Everything a restaurant needs.",
    titleAccent: "Before day one.",
    image: "/images/dark-interior.jpg",
  },
  intro:
    "Four integrated solutions, one accountable partner. From the land beneath the restaurant to the equipment in its kitchen, Navigate delivers infrastructure that is ready the moment our partners are.",
  items: [
    {
      no: "01",
      title: "Fully Equipped, Ready-to-Operate Restaurants",
      body: "Plug-and-play restaurant spaces with commercial kitchens, interiors, utilities and services in place. Partner brands bring their menu, team and identity — we provide everything else.",
      features: ["Commercial-grade kitchens", "Finished interiors & seating", "Utilities & services connected", "Brand-ready fit-out"],
      image: "/images/navigate-equip-kitchen.jpg",
    },
    {
      no: "02",
      title: "Turnkey Infrastructure",
      body: "A single, accountable team for design, construction and project execution. We deliver complete restaurant infrastructure to specification, on schedule and to international standards.",
      features: ["Architecture & design", "Construction management", "Project execution", "Quality assurance"],
      image: "/images/navigate-develop-site.jpg",
    },
    {
      no: "03",
      title: "Location Identification & Development",
      body: "We identify, evaluate and secure high-potential highway and city properties — then develop them into food destinations built for footfall and long-term value.",
      features: ["Site sourcing & evaluation", "Long-term leasing", "Highway & city formats", "Destination planning"],
      image: "/images/highway-mumbai.jpg",
    },
    {
      no: "04",
      title: "Infrastructure Management & Maintenance",
      body: "After opening, our team keeps every location performing — managing infrastructure, maintaining equipment and supporting partners so operations never miss a beat.",
      features: ["Planned maintenance", "Equipment servicing", "Facility management", "Partner support"],
      image: "/images/kitchen.jpg",
    },
  ],
}

/* ------------------------------------------------------------------ */
/*  NETWORK — projects (10 operational + 6 upcoming from portfolio)   */
/* ------------------------------------------------------------------ */

export type ProjectBranch = {
  name: string
  address?: string
  mapUrl?: string
  image?: string
}

export type Project = {
  slug: string
  name: string
  location: string
  model: "Highway" | "City"
  status: "Operational" | "Upcoming"
  image: string
  video?: string
  footprint?: string
  summary?: string
  facilities?: string[]
  brands?: string[]
  address?: string
  mapUrl?: string
  branches?: ProjectBranch[]
}

export const projects: Project[] = [
  {
    slug: "kolar-nh75",
    name: "Navigate Food Mall — Kolar",
    location: "Narasapura, NH 75 · Karnataka",
    model: "Highway",
    status: "Operational",
    image: "/images/projects/image3.jpeg",
    footprint: "44,000 sq. ft.",
    brands: ["Empire Restaurant", "Kailash Parbat"],
    address: "Near Cafe Coffee Day, NH 75, Narasapura, Kolar-563133, Karnataka",
    mapUrl: "https://maps.app.goo.gl/vAoDPFKBYt4jWKDq9",
    branches: [
      {
        name: "Empire Restaurant",
        address: "Near Cafe Coffee Day, NH 75, Narasapura, Kolar-563133, Karnataka",
        mapUrl: "https://maps.app.goo.gl/vAoDPFKBYt4jWKDq9",
      },
      {
        name: "Kailash Parbat",
        address: "Ground Floor, No 8909, Kolar Bangalore Highway Road, Kendatti Gollahalli, Karnataka 563133",
        mapUrl: "https://maps.app.goo.gl/LhQg3uXZCuMT45sj9",
      },
    ],
    summary: "Operational highway destination on NH 75 hosting Empire Restaurant and Kailash Parbat across 44,000 sq. ft.",
    facilities: ["NH 75 highway frontage", "2 operational branches", "Spacious parking", "End-to-end facility management"],
  },
  {
    slug: "brookefield-bengaluru",
    name: "Navigate — Brookefield",
    location: "ITPL Main Rd, Brookefield · Bengaluru",
    model: "City",
    status: "Operational",
    image: "/images/projects/image1.jpeg",
    footprint: "10,000 sq. ft.",
    brands: ["Empire Restaurant"],
    address: "ASK TOWER, ITPL Main Rd, Lakshminarayana Pura, AECS Layout, Brookefield, Bengaluru, Karnataka 560037",
    mapUrl: "https://maps.app.goo.gl/9FgcVSwTTPLEuksq8",
    summary: "Prime urban restaurant infrastructure on ITPL Main Road in Brookefield, home to Empire Restaurant.",
    facilities: ["ITPL Main Rd frontage", "Strong tech-corridor catchment", "Turnkey commercial kitchen", "Managed utilities"],
  },
  {
    slug: "kanakapura-bengaluru",
    name: "Navigate — Kanakapura Road",
    location: "Doddakallasandra · Bengaluru",
    model: "City",
    status: "Operational",
    image: "/images/projects/image2.jpeg",
    footprint: "9,000 sq. ft.",
    brands: ["Empire Restaurant"],
    address: "No.2, Bank Officers and Officials House Building Society, Doddakallasandra, Bengaluru, Karnataka 560062",
    mapUrl: "https://maps.app.goo.gl/jSADBGFjRctKuaFb9",
    summary: "City-format restaurant destination in Doddakallasandra on Kanakapura Road, operated by Empire Restaurant.",
    facilities: ["Kanakapura Rd access", "9,000 sq. ft. built-up", "Plug-and-play interiors", "Asset management"],
  },
  {
    slug: "mudagere-sh17",
    name: "Navigate Food Mall — Mudagere",
    location: "SH 17, Mysore Rd · Karnataka",
    model: "Highway",
    status: "Operational",
    image: "/images/projects/image4.jpeg",
    footprint: "46,000 sq. ft.",
    brands: ["Empire Restaurant", "Kailash Parbat"],
    address: "SH17, next to KFC, Mudagere, Karnataka 562160",
    mapUrl: "https://maps.app.goo.gl/4bRswXXLswzugxVx9",
    branches: [
      {
        name: "Empire Restaurant",
        address: "SH17, next to KFC, Mudagere, Karnataka 562160",
        mapUrl: "https://maps.app.goo.gl/4bRswXXLswzugxVx9",
      },
      {
        name: "Kailash Parbat",
        address: "Mysore Rd, Mudagere, Karnataka 562160",
        mapUrl: "https://maps.app.goo.gl/mahAHzXkWz1HMeS89",
        image: "/images/projects/image5.jpeg",
      },
    ],
    summary: "46,000 sq. ft. highway food mall along SH 17 Mysore Road featuring Empire Restaurant and Kailash Parbat.",
    facilities: ["SH 17 highway frontage", "2 operational branches", "Dedicated visitor parking", "Full MEP & upkeep"],
  },
  {
    slug: "devanahalli-airport-corridor",
    name: "Navigate Food Mall — Devanahalli",
    location: "Devanahalli Town · Karnataka",
    model: "Highway",
    status: "Operational",
    image: "/images/projects/image6.jpeg",
    footprint: "30,000 sq. ft.",
    brands: ["Empire Restaurant", "Starbucks"],
    address: "7P78+CVX, Devanahalli Town, Karnataka 562110",
    mapUrl: "https://maps.app.goo.gl/nkko71ytQ7kbVvBKA",
    summary: "30,000 sq. ft. flagship destination in Devanahalli hosting both Empire Restaurant and Starbucks.",
    facilities: ["Airport corridor visibility", "Empire & Starbucks", "Modern facade & drive-in", "Managed infrastructure"],
  },
  {
    slug: "rr-nagar-albek",
    name: "Navigate — RR Nagar (BEML 5th Stage)",
    location: "Rajarajeshwari Nagar · Bengaluru",
    model: "City",
    status: "Operational",
    image: "/images/projects/image13.jpeg",
    footprint: "3,000 sq. ft.",
    brands: ["Albek Restaurant"],
    address: "766, 3rd Main Rd, BEML Layout 5th Stage, Rajarajeshwari Nagar, Bengaluru, Karnataka 560098",
    mapUrl: "https://maps.app.goo.gl/mpTp27yrq6Jfk74p7",
    summary: "Compact urban plug-and-play restaurant space in BEML Layout 5th Stage, RR Nagar, operated by Albek Restaurant.",
    facilities: ["Residential & commercial hub", "Ready commercial kitchen", "Brand signage frontage", "Preventive maintenance"],
  },
  {
    slug: "sarjapura-road-albek",
    name: "Navigate — Sarjapura Road",
    location: "Doddakannelli · Bengaluru",
    model: "City",
    status: "Operational",
    image: "/images/projects/image7.jpeg",
    footprint: "3,000 sq. ft.",
    brands: ["Albek Restaurant"],
    address: "334, Doddakannelli, Bengaluru, Karnataka 560035",
    mapUrl: "https://maps.app.goo.gl/Eh4rhpnaDsPQTmW7A",
    summary: "City-format restaurant infrastructure on Sarjapura Road in Doddakannelli, home to Albek Restaurant.",
    facilities: ["Sarjapura IT corridor", "Turnkey kitchen & dining", "Connected utilities", "Ongoing facility care"],
  },
  {
    slug: "shoolagiri-tn",
    name: "Navigate Food Mall — Shoolagiri",
    location: "Hosur–Krishnagiri Rd · Tamil Nadu",
    model: "Highway",
    status: "Operational",
    image: "/images/projects/image8.jpeg",
    footprint: "30,000 sq. ft.",
    brands: ["Empire Restaurant", "Pakkashala"],
    address: "Koneripalli, Hosur - Krishnagiri Rd, Nallaganakothapalli, Shoolagiri, Tamil Nadu 635117",
    mapUrl: "https://maps.app.goo.gl/etqAgzpBkiBAovUB9",
    branches: [
      {
        name: "Empire Restaurant",
        address: "Empire Restaurant Koneripalli, Hosur - Krishnagiri Rd, Nallaganakothapalli, Shoolagiri, Tamil Nadu 635117",
        mapUrl: "https://maps.app.goo.gl/etqAgzpBkiBAovUB9",
      },
      {
        name: "Pakkashala",
        address: "Survey No 64, 3D1, Nallakanakothapalli, Shoolagiri, Addakurukki, Tamil Nadu 635117",
        mapUrl: "https://maps.app.goo.gl/9iGHaSdhEdai6ZwT6",
        image: "/images/projects/image9.jpeg",
      },
    ],
    summary: "30,000 sq. ft. interstate highway food mall on the Hosur–Krishnagiri corridor hosting Empire Restaurant and Pakkashala.",
    facilities: ["Interstate NH 44 corridor", "2 operational branches", "Ample traveller parking", "24/7 facility support"],
  },
  {
    slug: "channapatna-expressway",
    name: "Navigate Food Mall — Channapatna",
    location: "Bengaluru–Mysuru Expressway · Karnataka",
    model: "Highway",
    status: "Operational",
    image: "/images/projects/image10.jpeg",
    video: "/videos/channapatna-tour.mp4",
    footprint: "60,000 sq. ft.",
    brands: ["Empire Restaurant", "Shree Krishna Prasadam"],
    address: "Mysore Highway, Shettihalli, Channapatna, Karnataka 562160",
    mapUrl: "https://maps.app.goo.gl/4SkuJqC1X4sg5BAm6",
    branches: [
      {
        name: "Empire Restaurant",
        address: "Mysore Highway, Shettihalli, Channapatna, Karnataka 562160",
        mapUrl: "https://maps.app.goo.gl/4SkuJqC1X4sg5BAm6",
      },
      {
        name: "Shree Krishna Prasadam",
        address: "323/87/1, Bangalore Mysore Expressway, Channapatna, Ramanagara District, Shettihalli Village, Karnataka 562160",
        mapUrl: "https://maps.app.goo.gl/GjkbyuJh42ZAazH48",
        image: "/images/projects/image11.jpeg",
      },
    ],
    summary: "Our largest operational highway destination at 60,000 sq. ft. on the Bengaluru–Mysuru Expressway, hosting Empire Restaurant and Shree Krishna Prasadam.",
    facilities: ["60,000 sq. ft. flagship", "Bengaluru–Mysuru Expressway", "2 operational branches", "Large-format parking"],
  },
  {
    slug: "rr-nagar-empire",
    name: "Navigate — RR Nagar (BEML 3rd Stage)",
    location: "Rajarajeshwari Nagar · Bengaluru",
    model: "City",
    status: "Operational",
    image: "/images/projects/image12.jpeg",
    video: "/videos/rr-nagar-tour.mp4",
    footprint: "14,000 sq. ft.",
    brands: ["Empire Restaurant"],
    address: "271, Dr H. Srinivasaiah Rd, BEML Layout 3rd Stage, Rajarajeshwari Nagar, Bengaluru, Karnataka 560098",
    mapUrl: "https://maps.app.goo.gl/Qry2Qzhrwm9G5V6V8",
    summary: "14,000 sq. ft. multi-level urban restaurant destination in BEML Layout 3rd Stage, RR Nagar, operated by Empire Restaurant.",
    facilities: ["14,000 sq. ft. urban hub", "Prime RR Nagar frontage", "Full kitchen & dining fit-out", "Managed building systems"],
  },
  {
    slug: "upcoming-sira",
    name: "Upcoming Food Mall — Sira",
    location: "Sira · Karnataka",
    model: "Highway",
    status: "Upcoming",
    image: "/images/landmark-render-dusk.jpg",
    footprint: "60,000 sq. ft.",
    summary: "60,000 sq. ft. upcoming highway food mall in Sira along the NH 48 corridor.",
    facilities: ["60,000 sq. ft. planned area", "Highway frontage", "Multi-brand layout", "Turnkey handover"],
  },
  {
    slug: "upcoming-devanahalli",
    name: "Upcoming Food Mall — Devanahalli",
    location: "Devanahalli · Karnataka",
    model: "Highway",
    status: "Upcoming",
    image: "/images/empire-highway-render.jpg",
    footprint: "25,000 sq. ft.",
    summary: "25,000 sq. ft. upcoming destination expanding our footprint in the high-growth Devanahalli airport corridor.",
    facilities: ["25,000 sq. ft. planned area", "Airport corridor access", "Plug-and-play specs", "Dedicated parking"],
  },
  {
    slug: "upcoming-sarjapura-road",
    name: "Upcoming Development — Sarjapura Road",
    location: "Sarjapura Road · Bengaluru",
    model: "City",
    status: "Upcoming",
    image: "/images/channapatna-complex.jpg",
    footprint: "10,000 sq. ft.",
    summary: "10,000 sq. ft. upcoming urban food destination serving the fast-growing Sarjapura Road catchment.",
    facilities: ["10,000 sq. ft. urban site", "Strong residential & IT catchment", "Kitchen-ready shells", "Managed upkeep"],
  },
  {
    slug: "upcoming-tumkur",
    name: "Upcoming Food Mall — Tumkur",
    location: "Tumkur · Karnataka",
    model: "Highway",
    status: "Upcoming",
    image: "/images/navigate-develop-site.jpg",
    footprint: "30,000 sq. ft.",
    summary: "30,000 sq. ft. upcoming highway food destination serving the Tumkur corridor.",
    facilities: ["30,000 sq. ft. planned area", "Direct highway access", "Commercial kitchen infra", "Facility team"],
  },
  {
    slug: "upcoming-basavanagudi",
    name: "Upcoming Development — Basavanagudi",
    location: "Basavanagudi · Bengaluru",
    model: "City",
    status: "Upcoming",
    image: "/images/navigate-invest-plan.jpg",
    footprint: "7,000 sq. ft.",
    summary: "7,000 sq. ft. upcoming city-format destination in South Bengaluru's established Basavanagudi neighbourhood.",
    facilities: ["7,000 sq. ft. commercial plot", "Prime South Bengaluru address", "Turnkey fit-out", "Asset management"],
  },
  {
    slug: "upcoming-kolar",
    name: "Upcoming Food Mall — Kolar",
    location: "Kolar · Karnataka",
    model: "Highway",
    status: "Upcoming",
    image: "/images/blueprint.jpg",
    footprint: "40,000 sq. ft.",
    summary: "40,000 sq. ft. upcoming highway food mall strengthening our presence along the Kolar–Bengaluru highway.",
    facilities: ["40,000 sq. ft. planned area", "Highway visibility", "Multi-brand bays", "End-to-end management"],
  },
]

/**
 * Partner restaurant brands currently operating across Navigate Food Malls.
 */
export const partnerBrands: { name: string; logo?: string }[] = [
  { name: "Empire Restaurant" },
  { name: "Kailash Parbat" },
  { name: "Starbucks" },
  { name: "Albek Restaurant" },
  { name: "Pakkashala" },
  { name: "Shree Krishna Prasadam" },
]

export const formats = [
  "North Indian",
  "South Indian",
  "Quick Service",
  "Casual Dining",
  "Cafés & Chai",
  "Bakeries & Mithai",
  "Regional Cuisine",
  "Global Chains",
]

export const network = {
  hero: {
    eyebrow: "Our Network",
    title: "Destinations built",
    titleAccent: "for the journey.",
    image: "/images/highway-aerial.jpg",
  },
  intro:
    "A growing network of highway and city food destinations across India — operational today and in development for tomorrow — each one home to leading restaurant brands.",
  brands: {
    eyebrow: "Brand Partnerships",
    title: "Home to the brands people travel for.",
    body: "We partner with established restaurant brands across formats — from quick service to casual dining — and give them a ready platform to reach new markets.",
  },
}

/* ------------------------------------------------------------------ */
/*  INSIGHTS                                                           */
/* ------------------------------------------------------------------ */

export const insights = {
  hero: {
    eyebrow: "Market Insights",
    title: "The changing shape",
    titleAccent: "of food & place.",
    image: "/images/mumbai-heritage.jpg",
  },
  intro:
    "Our perspective on the forces reshaping restaurant expansion — and why infrastructure is becoming the industry's most important growth lever.",
  articles: [
    {
      tag: "Perspective",
      title: "Why infrastructure is the new growth lever for restaurant brands",
      excerpt:
        "As brands look to scale beyond their home markets, the cost and complexity of building every location from scratch has become the biggest brake on growth. Shared, ready-to-operate infrastructure changes the equation.",
      image: "/images/navigate-equip-kitchen.jpg",
      readTime: "4 min read",
      content: [
        "For decades, expanding a restaurant brand meant repeating the same heavy cycle for every single outlet: scouting land or commercial space, negotiating long-term leases, securing approvals, overseeing civil construction, fitting out commercial kitchens, and connecting utilities — all before serving a single meal.",
        "That upfront burden slows down even the strongest operators. Capital gets locked into bricks, mortar, and equipment rather than brand building, culinary quality, staffing, and guest experience.",
        "Since 2017, Navigate Food Malls has approached expansion from the opposite direction. Across 10 operational locations, 16 restaurant branches, and 2.49 lakh sq. ft. of operational space — with another 1.72 lakh sq. ft. across 6 upcoming locations — we invest in and build the physical infrastructure ourselves, then hand brands a plug-and-play environment ready to operate.",
        "With 8 more branches across 6 locations currently under development, the shift is clear: restaurant brands that decouple operational excellence from real-estate construction can enter new highway and urban markets faster, with lower execution risk and stronger unit discipline.",
      ],
    },
    {
      tag: "Highways",
      title: "The highway as a destination",
      excerpt:
        "India's expanding expressway network is turning travel corridors into dining destinations. Travellers increasingly expect the same trusted brands and quality they find in the city.",
      image: "/images/landmark-night-aerial.jpg",
      readTime: "3 min read",
      content: [
        "Highway dining in India is undergoing a structural upgrade. Families, business travellers, and weekend motorists no longer settle for unorganised roadside stops — they look for clean surroundings, convenient parking, reliable hygiene, and brands they already trust in the city.",
        "Building a landmark highway food destination takes more than a good plot. In Navigate's highway format, sites typically span around 1 acre (44,000 sq. ft.) with a minimum 200 ft highway frontage and direct, safe access for high-speed corridor traffic.",
        "By combining location and data intelligence with purpose-built commercial architecture and ongoing facility management, a highway plot transforms from idle frontage into a high-visibility hospitality destination.",
        "For property owners, that means unlocking long-term commercial value without taking on construction or restaurant-management complexity. For travellers, it means consistent food quality on every journey.",
      ],
    },
    {
      tag: "Cities",
      title: "Unlocking commercial property for food & beverage",
      excerpt:
        "Well-located commercial properties can become vibrant food destinations when infrastructure, brand mix and management come together under one partner.",
      image: "/images/channapatna-complex.jpg",
      readTime: "3 min read",
      content: [
        "Many well-located urban plots and commercial buildings sit underutilised because transforming them into hospitality-grade spaces requires specialised engineering — from commercial exhaust and drainage to power load, parking flow, and facade visibility.",
        "Navigate's city model focuses on compact, high-potential urban sites of roughly 6,000 to 10,000 sq. ft. in strong commercial catchments. Rather than leaving owners to coordinate multiple contractors and tenants, Navigate takes single-point accountability for development, fit-out, and ongoing asset management.",
        "The result is a win for both sides: property owners benefit from zero infrastructure investment and a structured rental or revenue-sharing partnership, while established food brands step directly into prime urban addresses without months of fit-out delays.",
      ],
    },
    {
      tag: "Model",
      title: "Restaurant-as-a-Service, explained",
      excerpt:
        "How a plug-and-play model lets brands trade capital expenditure for speed, flexibility and focus — and what it means for property owners.",
      image: "/images/navigate-invest-plan.jpg",
      readTime: "5 min read",
      content: [
        "What flexible workspaces did for modern offices, Restaurant-as-a-Service (RaaS) does for hospitality. Instead of requiring every restaurant brand to become a real-estate developer, RaaS separates the physical platform from day-to-day restaurant operations.",
        "At Navigate Food Malls, the division of responsibility is simple: we identify, invest in, develop, equip, and maintain the property. Day-to-day operations — menu, team, service, and guest hospitality — remain completely with the restaurant brand.",
        "Equally important is how the platform itself is run. Unlike expansion-at-all-costs models funded primarily by external capital, Navigate is built as an operating-led, asset-backed, and profitability-led business. Every investment across our 4.21 lakh sq. ft. portfolio is evaluated for long-term commercial sustainability.",
        "For property owners, brands, and strategic partners alike, that discipline turns restaurant infrastructure into a resilient, long-horizon business.",
      ],
    },
  ],
  themes: [
    { title: "Asset-light expansion", body: "Brands are prioritising growth models that conserve capital and reduce execution risk." },
    { title: "Organised highway dining", body: "Travellers are choosing trusted brands, hygiene and comfort over unorganised roadside options." },
    { title: "Speed to market", body: "Ready-to-operate spaces shorten the path from signed agreement to first guest." },
    { title: "Professional management", body: "Property owners favour long-term partners who develop, manage and maintain their assets." },
  ],
}

/* ------------------------------------------------------------------ */
/*  PARTNER WITH US                                                    */
/* ------------------------------------------------------------------ */

export const partner = {
  hero: {
    eyebrow: "Partner With Us",
    title: "Let's create",
    titleAccent: "the next destination.",
    image: "/images/landmark-render-dusk.jpg",
  },
  audiences: [
    {
      key: "brand",
      title: "Restaurant Brands",
      body: "Expand into prime highway and city locations with fully equipped, plug-and-play restaurant spaces — without heavy upfront capital expenditure.",
      points: ["Plug-and-play restaurant spaces", "Prime, high-footfall locations", "Faster, capital-efficient expansion"],
    },
    {
      key: "landlord",
      title: "Property Owners",
      body: "Transform your land or commercial property into a premium food and hospitality destination with zero infrastructure investment.",
      points: ["Structured rental or revenue-share", "Zero infrastructure investment", "Complete development & maintenance"],
    },
    {
      key: "investor",
      title: "Investors & Strategic Partners",
      body: "Collaborate with an operating-led, asset-backed and profitability-focused platform scaling India's restaurant infrastructure.",
      points: ["Profitability-led business model", "4.21 lakh sq. ft. total portfolio", "10 operational + 6 upcoming sites"],
    },
  ],
  propertyOwners: {
    eyebrow: "For Property Owners",
    title: "Unlock the potential of your property.",
    intro:
      "Transform your land or commercial property into a premium food and hospitality destination with Navigate Food Malls.",
    benefits: [
      {
        title: "Zero Infrastructure Investment",
        body: "Navigate invests in developing world-class restaurant infrastructure, interiors, equipment and facilities.",
      },
      {
        title: "Assured Long-Term Partnership",
        body: "Convert your property into a professionally developed commercial destination with a structured, long-term association.",
      },
      {
        title: "Attractive Income Potential",
        body: "Benefit from a commercially structured rental or revenue-sharing arrangement.",
      },
      {
        title: "Landmark Development",
        body: "Enhance your property's value, visibility and prominence by attracting established restaurant brands.",
      },
      {
        title: "Complete Development & Management",
        body: "Navigate takes responsibility for infrastructure development, maintenance and facility management, allowing you to focus on your core asset.",
      },
    ],
    criteria: [
      {
        title: "Highway Properties",
        subtitle: "Typical plot: ~1 acre (44,000 sq. ft.)",
        points: [
          "Minimum 200 ft highway frontage",
          "Minimum 40,000 sq. ft. land area",
          "High visibility and convenient highway access",
          "Suitable for premium highway food destinations",
        ],
      },
      {
        title: "City Properties",
        subtitle: "Typical plot: 6,000 – 10,000 sq. ft.",
        points: [
          "Prime commercial locations",
          "Suitable buildings, plots or commercial developments",
          "Strong accessibility, visibility and catchment potential",
          "Properties capable of accommodating leading food brands",
        ],
      },
    ],
  },
} as const

export type EnquiryType = (typeof partner.audiences)[number]["key"]
