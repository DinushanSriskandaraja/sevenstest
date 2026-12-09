export interface IndustryData {
  slug: string;
  path: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  challenges: { title: string; description: string }[];
  solutions: { title: string; description: string }[];
  features: string[];
  exampleSummary: {
    title: string;
    label: string;
    description: string;
    outcomes: string[];
  };
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaDescription: string;
}

export const industriesData: IndustryData[] = [
  {
    slug: "tourism-hospitality",
    path: "/industries/tourism-hospitality",
    name: "Tourism & Hospitality",
    shortDescription:
      "Direct-booking hotel websites, villa showcases, and tour operator portals built to reduce OTA commission reliance.",
    seoTitle: "Website Development for Hotels & Tourism Sri Lanka",
    seoDescription:
      "Website development for hotels, villas, resorts, and tour operators in Sri Lanka. Build direct booking enquiries, fast mobile galleries, and multilingual-ready pages.",
    primaryKeyword: "Website development for hotels",
    secondaryKeywords: [
      "Hotel website development",
      "tourism website development",
      "website development for hotels in Sri Lanka",
    ],
    heroEyebrow: "Tourism & Hospitality Digital Solutions",
    heroTitle: "Website Development for Hotels, Villas & Tour Operators",
    heroDescription:
      "Help travellers discover your property directly, explore rooms and itineraries on mobile, and send booking enquiries or reservations without friction.",
    challenges: [
      {
        title: "Heavy Reliance on Third-Party Booking Platforms",
        description:
          "Online travel agencies charge significant commissions on every booking. Without a persuasive direct website, guests who look up your property name still book elsewhere.",
      },
      {
        title: "Slow Image-Heavy Pages for International Travellers",
        description:
          "Unoptimised photography slows down mobile loading, causing travellers researching Sri Lanka itineraries to bounce before viewing your rooms.",
      },
      {
        title: "Disorganised Direct Booking Enquiries",
        description:
          "Generic contact forms miss check-in dates, guest counts, and room preferences—creating unnecessary back-and-forth over email and WhatsApp.",
      },
    ],
    solutions: [
      {
        title: "Conversion-Focused Hotel & Villa Websites",
        description:
          "Structured room pages, clear seasonal rate or package presentation, location guides, and prominent Book Direct or Enquire Now pathways.",
      },
      {
        title: "Custom Booking & Itinerary Enquiry Flows",
        description:
          "Capture arrival dates, room types, airport transfer needs, and special requests cleanly—or integrate with your existing booking engine.",
      },
      {
        title: "Optimised Visual Galleries & Local SEO",
        description:
          "Modern image formats (AVIF/WebP), lazy loading, and search-optimised destination pages that target international and local travellers.",
      },
    ],
    features: [
      "Room & suite comparison layouts with clear amenities",
      "Structured booking enquiry forms with date & guest fields",
      "Direct WhatsApp & email reservation shortcuts",
      "Optimised high-resolution photo galleries with fast mobile loading",
      "Tour itinerary & package builders for travel agencies",
      "Google Maps & nearby attraction guides",
    ],
    exampleSummary: {
      title: "Boutique Villa & Direct Enquiry Platform (Reference Architecture)",
      label: "Internal Demonstration",
      description:
        "A reference hospitality website architecture demonstrating room availability enquiry capture, fast WebP/AVIF gallery delivery, and direct WhatsApp handoff for Sri Lankan boutique properties.",
      outcomes: [
        "Structured enquiry payload with dates, room preference, and guest count",
        "Sub-second static shell delivery with lazy-loaded media",
        "Search-ready schema and destination landing page structure",
      ],
    },
    faqs: [
      {
        question: "Can you integrate our existing hotel booking engine?",
        answer:
          "Yes. We can link cleanly to major channel managers and booking engines or embed supported booking widgets while keeping your main site fast and consistent.",
      },
      {
        question: "How do you keep photo-rich hotel websites fast on mobile?",
        answer:
          "We serve responsive AVIF and WebP images sized per viewport, prioritise above-the-fold hero loading, and lazy-load gallery images below the fold.",
      },
      {
        question: "Can the website support tour packages as well as room bookings?",
        answer:
          "Yes. For tour operators and boutique resorts offering curated experiences, we build structured itinerary pages with custom trip enquiry forms.",
      },
    ],
    ctaTitle: "Increase Direct Enquiries for Your Property or Tour Business",
    ctaDescription:
      "Tell us about your hotel, villa, or travel brand and we will outline a website structure built for direct bookings.",
  },
  {
    slug: "retail",
    path: "/industries/retail",
    name: "Retail & E-commerce",
    shortDescription:
      "Online storefronts, inventory-synced catalogues, and omnichannel retail websites for Sri Lankan and regional merchants.",
    seoTitle: "Website Development for Retail Businesses & E-commerce Solutions",
    seoDescription:
      "Website development for retail businesses in Sri Lanka. Launch fast online stores with local payment gateways, delivery rules, and inventory management.",
    primaryKeyword: "Website development for retail businesses",
    secondaryKeywords: [
      "Retail website development",
      "e-commerce solutions",
      "online store development Sri Lanka",
    ],
    heroEyebrow: "Retail & E-commerce Solutions",
    heroTitle: "Website Development for Retail Businesses Ready to Sell Online",
    heroDescription:
      "Turn physical store inventory into an organised online shopping experience with clear product discovery, local payment options, and streamlined order fulfilment.",
    challenges: [
      {
        title: "Selling Only Through Social Media DMs",
        description:
          "Answering price and stock questions manually in direct messages limits growth and leads to missed orders outside business hours.",
      },
      {
        title: "Inventory Discrepancies Between Shop and Web",
        description:
          "Selling items online that just sold out in-store frustrates customers and creates refund work for your staff.",
      },
      {
        title: "Complex Delivery Pricing Across Districts",
        description:
          "Retailers need clear, predictable delivery fees based on location, weight, or free-shipping thresholds.",
      },
    ],
    solutions: [
      {
        title: "Structured Retail Storefronts",
        description:
          "Searchable categories, attribute filters, clear pricing in LKR or multi-currency, and mobile-first product pages.",
      },
      {
        title: "Order & Stock Management Workflows",
        description:
          "Centralised dashboards to update stock, print packing slips, and notify customers when orders ship.",
      },
      {
        title: "Local Payment & Store Pickup Support",
        description:
          "Offer supported card gateways, bank transfers, Cash on Delivery rules, and in-store pickup options.",
      },
    ],
    features: [
      "Category, brand, size, and price filtering",
      "Mobile-first cart and streamlined checkout",
      "District-based delivery rate calculation",
      "Supported payment gateway & bank transfer workflows",
      "Promo codes, seasonal collections, and bundle pricing",
      "GA4 e-commerce and Meta Pixel conversion tracking",
    ],
    exampleSummary: {
      title: "Multi-Category Retail Storefront (Reference Architecture)",
      label: "Internal Demonstration",
      description:
        "A demonstration retail storefront engineered for fast catalogue filtering, variant selection, and structured order dispatch tracking.",
      outcomes: [
        "Instant client-side filtering across product categories and variants",
        "Clean checkout validation with delivery zone calculation",
        "Consent-aware product view and purchase event tracking",
      ],
    },
    faqs: [
      {
        question: "Can customers order online and pick up from our physical store?",
        answer:
          "Yes. We can configure click-and-collect as a fulfilment option at checkout alongside courier delivery.",
      },
      {
        question: "How do we handle Cash on Delivery and bank transfers?",
        answer:
          "We support configurable payment methods including card gateways, bank transfer instructions with reference numbers, and Cash on Delivery rules by order value or region.",
      },
      {
        question: "Can we run Facebook and Instagram ads directly to product pages?",
        answer:
          "Yes. Every product and collection page has clean URLs, Open Graph tags, and consent-aware Meta Pixel / GA4 tracking.",
      },
    ],
    ctaTitle: "Bring Your Retail Catalogue Online with Confidence",
    ctaDescription:
      "Share your product count, delivery model, and payment preferences to get a tailored e-commerce plan.",
  },
  {
    slug: "education",
    path: "/industries/education",
    name: "Education Providers",
    shortDescription:
      "Course directories, student enquiry portals, and admissions workflows for institutes, academies, and training centres.",
    seoTitle: "Website Development for Education Providers & Institutes",
    seoDescription:
      "Websites and student enquiry portals for Sri Lankan academies, universities, and training providers. Organise courses, intake dates, and online applications.",
    primaryKeyword: "Website development for education providers",
    secondaryKeywords: [
      "education website development",
      "student portal development",
      "training institute website Sri Lanka",
    ],
    heroEyebrow: "Education & Training Digital Solutions",
    heroTitle: "Clear, Accessible Websites for Schools, Academies & Training Providers",
    heroDescription:
      "Help prospective students and parents find course details, entry requirements, and intake dates easily—and submit applications online without paperwork delays.",
    challenges: [
      {
        title: "Hard-to-Find Course & Intake Information",
        description:
          "Prospective students leave when schedules, fees, or entry criteria are buried inside downloadable PDFs.",
      },
      {
        title: "Manual Admissions & Enquiry Handling",
        description:
          "Admissions teams spend hours sorting incomplete enquiries across phone calls, emails, and paper forms.",
      },
      {
        title: "Poor Accessibility on Mobile Devices",
        description:
          "Students primarily research courses on smartphones and need clear navigation and readable programme tables.",
      },
    ],
    solutions: [
      {
        title: "Searchable Course & Programme Catalogues",
        description:
          "Filterable course directories by level, intake, mode (online/in-person), and duration.",
      },
      {
        title: "Structured Application & Enquiry Forms",
        description:
          "Capture applicant details, chosen programme, and preferred intake cleanly with automated acknowledgement emails.",
      },
      {
        title: "Student & Admin Portals",
        description:
          "Custom web portals for application status tracking, timetable publishing, or LMS integrations.",
      },
    ],
    features: [
      "Filterable course & faculty directories",
      "Intake calendar and application deadline highlights",
      "Programme-specific enquiry & registration forms",
      "WCAG 2.2 AA accessible layouts for all learners",
      "Faculty profiles and accreditation sections",
      "News, events, and student resource hubs",
    ],
    exampleSummary: {
      title: "Vocational & Professional Training Portal (Reference Architecture)",
      label: "Internal Demonstration",
      description:
        "A structured academic website and intake enquiry system allowing prospective students to filter programmes and submit pre-validated applications.",
      outcomes: [
        "Filterable course directory by study mode and qualification level",
        "Reduced incomplete admissions enquiries via conditional form fields",
        "Full keyboard and screen-reader accessibility compliance",
      ],
    },
    faqs: [
      {
        question: "Can we update intake dates and course fees ourselves?",
        answer:
          "Yes. We structure course and intake records cleanly so your administrative team can update dates, syllabi, and fees without developer assistance.",
      },
      {
        question: "Can you integrate with an existing LMS or student database?",
        answer:
          "We can integrate with platforms that provide APIs or webhooks, or build a custom student portal tailored to your institution.",
      },
    ],
    ctaTitle: "Modernise Your Institute's Digital Presence",
    ctaDescription:
      "Let's discuss how to make your courses easier to discover and simplify student applications.",
  },
  {
    slug: "professional-services",
    path: "/industries/professional-services",
    name: "Professional Services",
    shortDescription:
      "Credibility-focused websites and consultation booking systems for law firms, accountants, clinics, and engineering consultancies.",
    seoTitle: "Website Development for Professional Services Firms",
    seoDescription:
      "Professional website development for consultancies, accounting firms, legal practices, and clinics in Sri Lanka. Build trust and capture consultation bookings.",
    primaryKeyword: "Website development for professional services",
    secondaryKeywords: [
      "consultancy website development",
      "corporate website Sri Lanka",
      "service business website design",
    ],
    heroEyebrow: "Professional Services Digital Solutions",
    heroTitle: "Credible Digital Presence for Consultancies, Firms & Practices",
    heroDescription:
      "Present your expertise clearly, publish authoritative insights, and guide prospective clients smoothly toward booking a consultation.",
    challenges: [
      {
        title: "Generic Brochures That Do Not Differentiate",
        description:
          "Clients comparing firms look for clear explanations of your practice areas, process, and qualifications—not vague marketing slogans.",
      },
      {
        title: "Disconnected Consultation Scheduling",
        description:
          "Back-and-forth emails to confirm a first call slow down high-intent prospects.",
      },
      {
        title: "Underutilised Thought Leadership",
        description:
          "Valuable articles and guides are often missing or poorly structured for search engines.",
      },
    ],
    solutions: [
      {
        title: "Practice-Area & Service Architecture",
        description:
          "Dedicated pages for each advisory or technical service so clients and search engines find exact answers.",
      },
      {
        title: "Consultation & Client Intake Workflows",
        description:
          "Structured enquiry forms capturing scope, company context, and preferred contact method.",
      },
      {
        title: "Insights & Knowledge Publishing",
        description:
          "Categorised articles with author attribution and structured metadata to build organic search authority.",
      },
    ],
    features: [
      "Dedicated practice area and service pages",
      "Team and partner biography layouts",
      "Case study and engagement summary templates",
      "Structured consultation request forms",
      "Insights / publication system with categories",
      "Strict privacy and consent compliance",
    ],
    exampleSummary: {
      title: "Advisory & Consultancy Web Platform (Reference Architecture)",
      label: "Internal Demonstration",
      description:
        "A clean corporate website structure designed for multi-practice advisory firms, pairing service pages with an insights library and qualified lead intake.",
      outcomes: [
        "Clear separation of practice areas for search intent targeting",
        "Qualified consultation intake with service and timeline selection",
        "Accessible, distraction-free reading experience for articles",
      ],
    },
    faqs: [
      {
        question: "How do you ensure our firm's website sounds authoritative and not generic?",
        answer:
          "We write copy around your real services, client questions, and engagement process—avoiding exaggerated claims or generic templates.",
      },
      {
        question: "Can we publish guides and legal or financial updates regularly?",
        answer:
          "Yes. Our Insights system supports categories, search, author profiles, and Article structured data out of the box.",
      },
    ],
    ctaTitle: "Build a Website That Reflects Your Firm's Standards",
    ctaDescription:
      "Discuss your practice areas and client acquisition goals with our team.",
  },
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return industriesData.find((item) => item.slug === slug);
}
