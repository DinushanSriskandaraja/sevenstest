export type InsightCategory =
  | "Website Development"
  | "Business Technology"
  | "E-commerce"
  | "Software Development"
  | "Digital Transformation"
  | "Automation"
  | "Technology Trends";

export const insightCategories: InsightCategory[] = [
  "Website Development",
  "Business Technology",
  "E-commerce",
  "Software Development",
  "Digital Transformation",
  "Automation",
  "Technology Trends",
];

export interface InsightArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: InsightCategory;
  publishedAt: string;
  readingTime: string;
  author: {
    name: string;
    role: string;
  };
  featured?: boolean;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const insightArticles: InsightArticle[] = [
  {
    slug: "how-much-does-a-business-website-cost-in-sri-lanka",
    title: "How Much Does a Business Website Cost in Sri Lanka? A Practical Breakdown",
    excerpt:
      "Understand what actually drives website development pricing in Sri Lanka—from page count and custom design to SEO setup, integrations, and ongoing maintenance.",
    category: "Website Development",
    publishedAt: "2026-11-18",
    readingTime: "5 min read",
    author: {
      name: "Sevens Solutions Editorial",
      role: "Engineering & Strategy Team",
    },
    featured: true,
    keywords: [
      "how much does a business website cost in Sri Lanka",
      "website development Sri Lanka",
      "business website development",
    ],
    sections: [
      {
        heading: "Why Website Quotes Vary So Widely",
        paragraphs: [
          "If you request quotes from several agencies or freelancers in Sri Lanka, you will often see prices ranging from a few thousand rupees to several lakhs. That gap usually comes down to whether you are buying a pre-made template with swapped text or a structured business asset engineered for speed, search visibility, and lead generation.",
          "Before comparing prices, it helps to define what your website actually needs to achieve over the next two to three years.",
        ],
      },
      {
        heading: "Key Factors That Influence Cost",
        paragraphs: [
          "A transparent website proposal is scoped around concrete deliverables rather than guesswork. The main cost drivers include:",
        ],
        bullets: [
          "Page architecture and copywriting: Dedicated service pages, industry pages, and clear conversion copy take time to research and write properly.",
          "Design approach: Custom layouts tailored to your brand and user journeys require more effort than installing an off-the-shelf theme.",
          "Functionality and integrations: Online payments, booking calendars, multi-step enquiry forms, or CRM integrations add engineering and testing scope.",
          "Technical SEO and analytics: Proper metadata, Schema.org markup, sitemap configuration, and consent-aware conversion tracking.",
        ],
      },
      {
        heading: "Ongoing Costs to Budget For",
        paragraphs: [
          "Beyond the initial build, every business website requires a domain name (.lk or .com), reliable hosting, SSL certificates (usually included with modern hosting), and periodic security or content updates. Asking about these upfront prevents unexpected renewal surprises.",
        ],
      },
    ],
  },
  {
    slug: "what-should-a-business-website-include",
    title: "What Should a Business Website Include to Generate Enquiries?",
    excerpt:
      "A practical checklist for Sri Lankan business owners: the pages, trust signals, and conversion elements that turn visitors into real enquiries.",
    category: "Website Development",
    publishedAt: "2026-11-05",
    readingTime: "4 min read",
    author: {
      name: "Sevens Solutions Editorial",
      role: "Engineering & Strategy Team",
    },
    featured: true,
    keywords: [
      "what should a business website include",
      "benefits of a professional business website",
      "website design Sri Lanka",
    ],
    sections: [
      {
        heading: "Start with Clear Positioning Above the Fold",
        paragraphs: [
          "When a visitor lands on your homepage, they should immediately understand what your company does, who it serves, and what action they can take next. Avoid vague slogans in favour of plain, specific language.",
        ],
      },
      {
        heading: "Essential Pages and Elements",
        paragraphs: [
          "Most B2B and service-based companies perform best when their website covers these core building blocks:",
        ],
        bullets: [
          "Dedicated service pages: Separate pages for each core service so search engines and ad campaigns can land visitors on exact matches.",
          "Real proof of capability: Project breakdowns, case studies, or transparent explanations of your process rather than unverified claims.",
          "Straightforward contact options: A short enquiry form, clickable phone number, and WhatsApp option for mobile visitors.",
          "Privacy and legal clarity: A clear Privacy Policy and consent notice so visitors trust how their enquiry data is handled.",
        ],
      },
    ],
  },
  {
    slug: "how-to-build-an-ecommerce-website-for-a-business",
    title: "How to Plan and Build an E-commerce Website for Your Retail Business",
    excerpt:
      "From organising your product catalogue and choosing payment gateways to handling Sri Lankan delivery zones and mobile checkout.",
    category: "E-commerce",
    publishedAt: "2026-10-22",
    readingTime: "6 min read",
    author: {
      name: "Sevens Solutions Editorial",
      role: "Engineering & Strategy Team",
    },
    keywords: [
      "how to build an ecommerce website for a business",
      "ecommerce website development Sri Lanka",
      "online store development",
    ],
    sections: [
      {
        heading: "Prepare Your Product Data First",
        paragraphs: [
          "The most common delay in e-commerce projects is incomplete product information. Before development starts, organise clean product titles, descriptions, SKUs, variant options (such as size or colour), prices, and consistent product photos.",
        ],
      },
      {
        heading: "Plan Payments and Fulfilment Realistically",
        paragraphs: [
          "Sri Lankan online shoppers commonly expect a mix of card payments, bank transfers, and Cash on Delivery depending on ticket size. Confirm merchant account requirements with your chosen payment gateway early—such as PayHere, WebXPay, or Stripe—so integration and testing stay on schedule.",
        ],
        bullets: [
          "Define flat-rate, weight-based, or district-based delivery charges clearly before checkout.",
          "Decide whether you will offer in-store pickup alongside courier delivery.",
          "Set up automated order confirmation emails so customers know their order was received.",
        ],
      },
    ],
  },
  {
    slug: "custom-software-solutions-for-small-businesses",
    title: "When Do Custom Software Solutions Make Sense for Growing Businesses?",
    excerpt:
      "Recognising when spreadsheets and disconnected apps start costing more time than a tailored web application or management system.",
    category: "Software Development",
    publishedAt: "2026-10-08",
    readingTime: "5 min read",
    author: {
      name: "Sevens Solutions Editorial",
      role: "Engineering & Strategy Team",
    },
    keywords: [
      "custom software solutions for small businesses",
      "custom software development Sri Lanka",
      "business management software",
    ],
    sections: [
      {
        heading: "Signs You Have Outgrown Spreadsheets",
        paragraphs: [
          "Spreadsheets are great when a business is starting out, but as order volume, staff count, or branch locations grow, manual files break down. Common warning signs include staff re-typing the same customer data into multiple tools, accidental formula edits, and managers waiting days for basic stock or sales summaries.",
        ],
      },
      {
        heading: "Start Small with High-Impact Workflows",
        paragraphs: [
          "Custom software does not have to mean a massive multi-year project. Focusing first on one core bottleneck—such as quotations and invoicing, booking management, or inventory tracking—delivers measurable operational relief quickly and lets your team adopt the system smoothly.",
        ],
      },
    ],
  },
  {
    slug: "website-redesign-for-existing-businesses",
    title: "Planning a Website Redesign Without Losing Search Rankings",
    excerpt:
      "How to modernise an outdated company website while protecting existing Google rankings, backlinks, and lead flow.",
    category: "Digital Transformation",
    publishedAt: "2026-09-25",
    readingTime: "4 min read",
    author: {
      name: "Sevens Solutions Editorial",
      role: "Engineering & Strategy Team",
    },
    keywords: [
      "website redesign for existing businesses",
      "website redesign Sri Lanka",
      "website development company Sri Lanka",
    ],
    sections: [
      {
        heading: "Audit Existing URLs Before Changing Anything",
        paragraphs: [
          "One of the biggest mistakes during a website redesign is changing page URLs without setting up 301 redirects. If Google has already indexed your service pages or customers have bookmarked links, broken URLs cause immediate traffic drops.",
        ],
      },
      {
        heading: "Improve Speed, Mobile Usability, and Tracking",
        paragraphs: [
          "Use the redesign as an opportunity to clean up bloated scripts, compress images, establish clear H1-to-H3 heading structure, and verify that Google Analytics 4 and Search Console are connected cleanly on launch day.",
        ],
      },
    ],
  },
  {
    slug: "how-to-choose-a-website-development-company-in-sri-lanka",
    title: "How to Choose a Website Development Company in Sri Lanka",
    excerpt:
      "Key questions Sri Lankan business owners should ask before hiring a web development partner—covering ownership, SEO readiness, speed, and post-launch support.",
    category: "Website Development",
    publishedAt: "2026-12-01",
    readingTime: "5 min read",
    author: {
      name: "Sevens Solutions Editorial",
      role: "Engineering & Strategy Team",
    },
    keywords: [
      "how to choose a website development company",
      "website development company Sri Lanka",
      "web developers Sri Lanka",
    ],
    sections: [
      {
        heading: "Look Beyond Visual Mockups",
        paragraphs: [
          "A polished visual mockup is only one part of an effective business website. Before committing to a developer or agency in Sri Lanka, check how they handle mobile speed, search engine indexing, security headers, and enquiry form tracking.",
        ],
      },
      {
        heading: "Five Questions to Ask Before Signing",
        paragraphs: [
          "Asking practical questions upfront protects your budget and timeline:",
        ],
        bullets: [
          "Will we own our domain name, hosting account, and source code?",
          "Is technical SEO (unique titles, canonicals, XML sitemap, Schema.org) included by default?",
          "How will enquiry forms, WhatsApp clicks, and conversions be tracked?",
          "What is the exact milestone schedule and post-launch support arrangement?",
          "How are ongoing content updates handled after the site goes live?",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightArticles.find((a) => a.slug === slug);
}
