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
  tagline: "Reimagining the Future of Restaurant Infrastructure.",
  copyrightYear: 2026,
  description:
    "Navigate Food Malls is a Restaurant-as-a-Service platform. We identify prime locations, invest in and develop fully equipped restaurant infrastructure, and partner with established brands to operate them.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.navigatefoodmalls.com", // TODO(client): confirm domain
  contact: {
    email: "partners@navigatefoodmalls.com", // TODO(client)
    phone: "+91 00000 00000", // TODO(client)
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "910000000000", // TODO(client): digits only, with country code
    address: "Corporate Office, India", // TODO(client)
  },
  social: [
    { label: "LinkedIn", href: "#" }, // TODO(client)
    { label: "Instagram", href: "#" }, // TODO(client)
  ],
}

export const navigation = [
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
    eyebrow: "Restaurant-as-a-Service · India",
    title: ["Reimagining", "Restaurant", "Infrastructure."],
    accentWord: "Restaurant",
    lead: "Prime highway and city locations across India. Fully equipped, world-class restaurant spaces — ready for the brands that lead.",
    /** Rotating banner — each slide wipes in with a slow zoom. */
    slides: [
      { image: "/images/highway-mumbai.jpg", alt: "Mumbai's coastal expressway and skyline at sunrise", label: "Highway destinations" },
      { image: "/images/busy-hall.jpg", alt: "A busy, fully equipped food hall", label: "Fully equipped food courts" },
      { image: "/images/sea-link.jpg", alt: "The Bandra–Worli Sea Link in Mumbai", label: "City projects across India" },
      { image: "/images/thali-dark.jpg", alt: "An Indian thali served from above", label: "Leading restaurant brands" },
    ],
    slideDuration: 6, // seconds per slide
  },
  statement:
    "Across India's highways and cities, we identify prime locations, invest in and develop fully equipped restaurant infrastructure — and partner with established brands to operate them. Restaurant expansion, made simpler, faster and capital-efficient.",
  concept: {
    eyebrow: "The Concept",
    title: "Fully loaded.",
    titleAccent: "Plug-and-play.",
    body: "What flexible workspaces did for offices, Navigate does for restaurants. Brands step into ready-to-operate spaces — designed, built, equipped and maintained by us — and focus entirely on what they do best: great food and great service.",
    points: [
      { title: "Prime locations", body: "Highway and city sites selected for footfall, visibility and long-term value." },
      { title: "Turnkey infrastructure", body: "Kitchens, interiors and equipment delivered to international standards." },
      { title: "Ready to operate", body: "Move in, switch on, serve. Maintenance handled end to end." },
    ],
    image: "/images/kebab-grill.jpg",
    imageSecondary: "/images/thali-dark.jpg",
  },
  // TODO(client): confirm these figures before launch
  highlights: [
    { value: 11, suffix: "", label: "Operational destinations" },
    { value: 5, suffix: "", label: "Upcoming developments" },
    { value: 2, suffix: "", label: "Development models — Highway & City" },
    { value: 360, suffix: "°", label: "End-to-end infrastructure partnership" },
  ],
  process: {
    eyebrow: "How it works",
    title: "From empty land to a thriving destination.",
    steps: [
      {
        no: "01",
        title: "Identify",
        body: "We source and evaluate prime highway and city properties with the right access, visibility and catchment.",
        image: "/images/city-flyover.jpg",
      },
      {
        no: "02",
        title: "Invest",
        body: "Navigate commits the capital for development — so brands expand without heavy upfront investment.",
        image: "/images/blueprint.jpg",
      },
      {
        no: "03",
        title: "Develop",
        body: "Design, construction and project execution managed by one team, on time and to specification.",
        image: "/images/site-workers.jpg",
      },
      {
        no: "04",
        title: "Equip",
        body: "Commercial kitchens, interiors and equipment installed — fully loaded and ready to operate.",
        image: "/images/kitchen.jpg",
      },
      {
        no: "05",
        title: "Operate & Maintain",
        body: "Partner brands run their restaurants while we manage and maintain the infrastructure behind them.",
        image: "/images/restaurant-above.jpg",
      },
    ],
  },
  models: [
    {
      key: "highway",
      eyebrow: "Model 01",
      title: "Highway Projects",
      body: "Large-scale food destinations developed on long-term leased land along India's busiest national highways and expressways.",
      image: "/images/highway-ghats-road.jpg",
    },
    {
      key: "city",
      eyebrow: "Model 02",
      title: "City Projects",
      body: "Restaurant infrastructure developed within high-potential commercial properties in India's metro and fast-growing cities.",
      image: "/images/sea-link.jpg",
    },
  ],
  audiences: [
    {
      eyebrow: "For restaurant brands",
      title: "Expand faster, with less capital.",
      body: "Step into fully equipped, ready-to-operate restaurant spaces in prime locations.",
      cta: "Brand enquiries",
      href: "/partner?type=brand",
      image: "/images/thali-red.jpg",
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
  intro: "Four partners, one simple chain: the land comes from owners, Navigate builds and equips it, brands run the restaurants, and travellers enjoy them.",
  nodes: [
    {
      key: "owner",
      role: "The landowner",
      title: "Property Owners",
      image: "/images/highway-aerial.jpg",
      gives: "Prime highway or city land",
      gets: "Long-term lease income and a professionally managed asset",
    },
    {
      key: "navigate",
      role: "The platform",
      title: "Navigate",
      image: "/images/site-workers.jpg",
      gives: "Investment, construction, equipment & maintenance",
      gets: "A growing network of food destinations",
    },
    {
      key: "brand",
      role: "The operator",
      title: "Restaurant Brands",
      image: "/images/kitchen.jpg",
      gives: "Menu, team & the guest experience",
      gets: "A ready-to-operate restaurant without the heavy upfront cost",
    },
    {
      key: "guest",
      role: "The guest",
      title: "Travellers & Diners",
      image: "/images/restaurant-above.jpg",
      gives: "Footfall and loyalty",
      gets: "Trusted brands and great food on every journey",
    },
  ],
  services: ["Location", "Investment", "Construction", "Equipment", "Maintenance"],
}

/* ------------------------------------------------------------------ */
/*  ABOUT                                                              */
/* ------------------------------------------------------------------ */

export const about = {
  hero: {
    eyebrow: "About Navigate",
    title: "Building the platform",
    titleAccent: "restaurants grow on.",
    image: "/images/city-night.jpg",
  },
  story: {
    eyebrow: "Our Story",
    title: "Great brands shouldn't be held back by real estate.",
    paragraphs: [
      "Opening a new restaurant has always meant months of searching for the right site, negotiating leases, managing construction and sinking capital into kitchens and fit-outs — before a single meal is served.",
      "Navigate Food Malls was created to change that. We bring together property identification, investment, project execution, equipment and maintenance under one roof, and offer it to leading food brands as a service.",
      "The result is India's next-generation restaurant infrastructure platform — one that lets brands grow into new markets with speed and confidence, and lets property owners unlock the full value of their land.",
    ],
    image: "/images/busy-hall.jpg",
  },
  vision: {
    title: "Vision",
    body: "To make restaurant expansion simpler, faster and capital-efficient for leading food brands.",
  },
  mission: {
    title: "Mission",
    body: "To develop world-class, fully equipped restaurant destinations in prime highway and city locations — and partner with the brands that bring them to life.",
  },
  model: {
    eyebrow: "Our Business Model",
    title: "Restaurant-as-a-Service",
    body: "We own the complexity of infrastructure so our partners can own the experience.",
    pillars: [
      { title: "Property", body: "Identification and long-term leasing of prime highway and city sites." },
      { title: "Investment", body: "Capital deployed by Navigate to develop each location." },
      { title: "Execution", body: "Design, construction and project management delivered end to end." },
      { title: "Equipment", body: "Commercial kitchens and interiors, fully loaded on day one." },
      { title: "Maintenance", body: "Ongoing infrastructure management, so brands can focus on guests." },
    ],
  },
  why: {
    eyebrow: "Why Navigate",
    title: "One partner. Every layer of infrastructure.",
    reasons: [
      { title: "Capital efficiency", body: "Brands expand without the heavy upfront cost of building and equipping new sites." },
      { title: "Speed to market", body: "Ready-to-operate spaces cut months from the typical opening timeline." },
      { title: "Prime locations", body: "Carefully selected highway and city sites with proven footfall potential." },
      { title: "World-class standards", body: "Infrastructure designed and equipped to international benchmarks." },
      { title: "Hassle-free operations", body: "Infrastructure management and maintenance handled by our team." },
      { title: "Long-term partnership", body: "Aligned, enduring relationships with brands and property owners alike." },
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
      image: "/images/food-hall.jpg",
    },
    {
      no: "02",
      title: "Turnkey Infrastructure",
      body: "A single, accountable team for design, construction and project execution. We deliver complete restaurant infrastructure to specification, on schedule and to international standards.",
      features: ["Architecture & design", "Construction management", "Project execution", "Quality assurance"],
      image: "/images/site-workers.jpg",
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
/*  NETWORK — projects                                                 */
/*  TODO(client): replace every entry with the real project name,      */
/*  location, photos and partner brands. 11 existing + upcoming.       */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string
  name: string
  location: string
  model: "Highway" | "City"
  status: "Operational" | "Upcoming"
  image: string
}

export const projects: Project[] = [
  { slug: "p01", name: "Navigate Food Mall 01", location: "Highway Corridor · North India", model: "Highway", status: "Operational", image: "/images/food-hall.jpg" },
  { slug: "p02", name: "Navigate Food Mall 02", location: "City Centre · North India", model: "City", status: "Operational", image: "/images/thali-banana-leaf.jpg" },
  { slug: "p03", name: "Navigate Food Mall 03", location: "Highway Corridor · West India", model: "Highway", status: "Operational", image: "/images/dhaba-thali.jpg" },
  { slug: "p04", name: "Navigate Food Mall 04", location: "Highway Corridor · North India", model: "Highway", status: "Operational", image: "/images/restaurant-above.jpg" },
  { slug: "p05", name: "Navigate Food Mall 05", location: "Commercial District · West India", model: "City", status: "Operational", image: "/images/masala-dosa.jpg" },
  { slug: "p06", name: "Navigate Food Mall 06", location: "Highway Corridor · Central India", model: "Highway", status: "Operational", image: "/images/biryani.jpg" },
  { slug: "p07", name: "Navigate Food Mall 07", location: "City Centre · South India", model: "City", status: "Operational", image: "/images/cafe-plants.jpg" },
  { slug: "p08", name: "Navigate Food Mall 08", location: "Highway Corridor · North India", model: "Highway", status: "Operational", image: "/images/paneer-tikka.jpg" },
  { slug: "p09", name: "Navigate Food Mall 09", location: "Highway Corridor · West India", model: "Highway", status: "Operational", image: "/images/butter-chicken.jpg" },
  { slug: "p10", name: "Navigate Food Mall 10", location: "Commercial District · North India", model: "City", status: "Operational", image: "/images/dark-interior.jpg" },
  { slug: "p11", name: "Navigate Food Mall 11", location: "Highway Corridor · East India", model: "Highway", status: "Operational", image: "/images/pav-bhaji.jpg" },
  { slug: "u01", name: "Upcoming Development 01", location: "Highway Corridor · North India", model: "Highway", status: "Upcoming", image: "/images/site-workers.jpg" },
  { slug: "u02", name: "Upcoming Development 02", location: "City Centre · West India", model: "City", status: "Upcoming", image: "/images/city-night.jpg" },
  { slug: "u03", name: "Upcoming Development 03", location: "Highway Corridor · South India", model: "Highway", status: "Upcoming", image: "/images/highway-ghats-road.jpg" },
  { slug: "u04", name: "Upcoming Development 04", location: "Commercial District · North India", model: "City", status: "Upcoming", image: "/images/city-flyover.jpg" },
  { slug: "u05", name: "Upcoming Development 05", location: "Highway Corridor · Central India", model: "Highway", status: "Upcoming", image: "/images/blueprint.jpg" },
]

/**
 * Partner restaurant brands. TODO(client): add real brand names and
 * logo files (e.g. /public/brands/brand-name.svg). While this list is
 * empty the site shows the restaurant formats we host instead.
 */
export const partnerBrands: { name: string; logo?: string }[] = []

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
  // TODO(client): replace with Navigate's own articles / market data
  articles: [
    {
      tag: "Perspective",
      title: "Why infrastructure is the new growth lever for restaurant brands",
      excerpt:
        "As brands look to scale beyond their home markets, the cost and complexity of building every location from scratch has become the biggest brake on growth. Shared, ready-to-operate infrastructure changes the equation.",
      image: "/images/kitchen.jpg",
      readTime: "4 min read",
    },
    {
      tag: "Highways",
      title: "The highway as a destination",
      excerpt:
        "India's expanding expressway network is turning travel corridors into dining destinations. Travellers increasingly expect the same trusted brands and quality they find in the city.",
      image: "/images/highway-ghats-road.jpg",
      readTime: "3 min read",
    },
    {
      tag: "Cities",
      title: "Unlocking commercial property for food & beverage",
      excerpt:
        "Well-located commercial properties can become vibrant food destinations when infrastructure, brand mix and management come together under one partner.",
      image: "/images/city-night.jpg",
      readTime: "3 min read",
    },
    {
      tag: "Model",
      title: "Restaurant-as-a-Service, explained",
      excerpt:
        "How a plug-and-play model lets brands trade capital expenditure for speed, flexibility and focus — and what it means for property owners.",
      image: "/images/thali-steel.jpg",
      readTime: "5 min read",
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
    image: "/images/marine-drive.jpg",
  },
  audiences: [
    {
      key: "brand",
      title: "Restaurant Brands",
      body: "Expand into prime highway and city locations with fully equipped, ready-to-operate restaurant spaces — without the heavy upfront investment.",
      points: ["Plug-and-play restaurant spaces", "Prime, high-footfall locations", "Faster, capital-efficient expansion"],
    },
    {
      key: "landlord",
      title: "Property Owners",
      body: "Partner with Navigate to develop your land or commercial property into a professionally managed food destination with long-term value.",
      points: ["Long-term lease partnerships", "Development & investment by Navigate", "Professional management"],
    },
    {
      key: "investor",
      title: "Investors & Strategic Partners",
      body: "Join us in building India's next-generation restaurant infrastructure platform through investment and strategic collaboration.",
      points: ["Scalable infrastructure platform", "Highway & city growth pipeline", "Strategic collaboration"],
    },
  ],
} as const

export type EnquiryType = (typeof partner.audiences)[number]["key"]
