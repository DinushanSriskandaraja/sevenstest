export interface ServiceOverviewItem {
  slug: string;
  href: string;
  title: string;
  shortDescription: string;
  benefits: string[];
}

export interface ServiceDetailData {
  slug: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  introTitle: string;
  introParagraphs: string[];
  problemsSolved: { title: string; description: string }[];
  capabilitiesTitle: string;
  capabilitiesDescription: string;
  capabilities: { title: string; description: string }[];
  typesSection?: {
    title: string;
    description: string;
    items: { title: string; description: string }[];
  };
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaDescription: string;
}

export const homeServicesOverview: ServiceOverviewItem[] = [
  {
    slug: "website-development",
    href: "/website-development",
    title: "Website Development",
    shortDescription:
      "Fast, mobile-first business websites structured to build credibility, rank on search engines, and convert visitors into enquiries.",
    benefits: [
      "Clear navigation and conversion-focused page hierarchy",
      "Technical SEO, structured data, and fast loading speeds",
      "Easy content updates and ongoing technical support",
    ],
  },
  {
    slug: "ecommerce-development",
    href: "/ecommerce-development",
    title: "E-commerce Development",
    shortDescription:
      "Online stores built for Sri Lankan and international retail, with clean product catalogues, checkout flows, and supported payment integrations.",
    benefits: [
      "Structured product variants, stock tracking, and order workflows",
      "Local and international payment gateway integrations",
      "Mobile-first shopping experience built for higher checkout completion",
    ],
  },
  {
    slug: "web-application-development",
    href: "/web-application-development",
    title: "Web Application Development",
    shortDescription:
      "Database-driven web portals, dashboards, and internal tools designed around how your team and customers actually work.",
    benefits: [
      "Role-based user authentication and access control",
      "Custom admin panels, CRM workflows, and API integrations",
      "Scalable architecture tested for security and reliability",
    ],
  },
  {
    slug: "mobile-app-development",
    href: "/mobile-app-development",
    title: "Mobile Application Development",
    shortDescription:
      "iOS, Android, and cross-platform mobile applications paired with dependable backend APIs and push notifications.",
    benefits: [
      "Cross-platform delivery with React Native or Flutter where suitable",
      "Secure API integration, offline-friendly state, and authentication",
      "App Store and Google Play release support with ongoing maintenance",
    ],
  },
  {
    slug: "custom-software-development",
    href: "/custom-software-development",
    title: "Custom Business Software",
    shortDescription:
      "Tailored business management software that replaces scattered spreadsheets with unified inventory, booking, and reporting systems.",
    benefits: [
      "Built to match your operational rules rather than forcing workarounds",
      "Real-time reporting dashboards for management visibility",
      "Automated workflows across billing, inventory, and customer records",
    ],
  },
  {
    slug: "automation-integrations",
    href: "/custom-software-development#automation",
    title: "Automation & Integrations",
    shortDescription:
      "Connect your website, CRM, accounting software, and messaging channels so data flows automatically without manual re-entry.",
    benefits: [
      "Reliable REST APIs and webhook integrations between existing tools",
      "Automated lead routing, notifications, and invoice triggers",
      "Reduced manual errors and faster response times for customer teams",
    ],
  },
];

export const servicePagesData: Record<string, ServiceDetailData> = {
  "website-development": {
    slug: "website-development",
    path: "/website-development",
    seoTitle: "Website Development Sri Lanka | Business Website Design & Build",
    seoDescription:
      "Professional website development in Sri Lanka by Sevens Solutions. We build fast, SEO-ready corporate, small business, and custom websites designed to generate enquiries.",
    primaryKeyword: "Website development Sri Lanka",
    secondaryKeywords: [
      "Business website development",
      "website design Sri Lanka",
      "company website development",
      "corporate website development",
    ],
    heroEyebrow: "Website Development Sri Lanka",
    heroTitle: "Professional Website Development for Modern Businesses",
    heroDescription:
      "We design and develop responsive, high-performance websites that help businesses build credibility, reach customers through search, and generate qualified enquiries.",
    introTitle: "A Business Website Should Work as a Reliable Sales Asset",
    introParagraphs: [
      "Many business websites fail not because of how they look, but because visitors cannot quickly understand what the company offers, trust its capability, or find a straightforward way to get in touch.",
      "Our business website development process focuses on clear messaging, logical page structure, fast mobile loading, and clean technical SEO—giving your company a dependable foundation for organic search and paid campaigns.",
    ],
    problemsSolved: [
      {
        title: "Outdated Design That Hurts Credibility",
        description:
          "First-time prospects often evaluate your reliability within seconds. We replace dated layouts with clean, structured presentation that reflects how your business operates today.",
      },
      {
        title: "Slow Mobile Performance & Poor Navigation",
        description:
          "Most Sri Lankan visitors browse on mobile devices. We build mobile-first layouts with optimised assets so pages load quickly even on variable mobile connections.",
      },
      {
        title: "Low Search Visibility & Weak Lead Capture",
        description:
          "Without clean heading hierarchy, metadata, and clear calls to action, websites attract little traffic and fewer enquiries. Every site we build is structured for search indexing and conversion.",
      },
      {
        title: "Difficult Content Updates",
        description:
          "Your team should not need a developer for every text or image update. We structure content cleanly so service pages, case studies, and articles remain easy to maintain.",
      },
    ],
    typesSection: {
      title: "Types of Websites We Develop",
      description:
        "Whether you need a focused landing page for an ad campaign or a multi-service corporate site, we tailor the structure to your business goals.",
      items: [
        {
          title: "Corporate Websites",
          description:
            "Structured multi-page websites for established companies presenting multiple service lines, leadership, compliance, and investor or partner information.",
        },
        {
          title: "Small Business Websites",
          description:
            "Focused, cost-effective websites that help growing local businesses appear in Google search and turn local visitors into phone or WhatsApp enquiries.",
        },
        {
          title: "Service-Based Business Websites",
          description:
            "Dedicated service pages, clear process breakdowns, FAQs, and consultation forms built for consultancies, clinics, agencies, and contractors.",
        },
        {
          title: "Portfolio Websites",
          description:
            "Clean visual showcases for architects, studios, engineering firms, and creative practices where project photography and case details take centre stage.",
        },
        {
          title: "Campaign Landing Pages",
          description:
            "High-intent landing pages built specifically for Google Search Ads and Meta campaigns with tight message match and tracked conversion events.",
        },
        {
          title: "Informational & Institutional Websites",
          description:
            "Accessible, well-organised websites for associations, training providers, and non-profits that need clear document, event, and announcement publishing.",
        },
        {
          title: "Custom Websites",
          description:
            "Bespoke front-end and back-end builds when off-the-shelf templates cannot support your branding, interactive calculators, or third-party integrations.",
        },
      ],
    },
    capabilitiesTitle: "Website Features & Technical Capabilities",
    capabilitiesDescription:
      "Every website we deliver includes the technical foundations needed for search visibility, security, and long-term maintainability.",
    capabilities: [
      {
        title: "Mobile-First Responsive Layouts",
        description:
          "Tested across phones, tablets, laptops, and large monitors with consistent spacing and legible typography.",
      },
      {
        title: "On-Page & Technical SEO",
        description:
          "Clean URLs, XML sitemaps, robots.txt, canonical tags, Open Graph metadata, and Schema.org structured data.",
      },
      {
        title: "WCAG 2.2 AA Accessibility",
        description:
          "Semantic HTML, keyboard navigation, visible focus states, and verified colour contrast across all components.",
      },
      {
        title: "Conversion & Analytics Tracking",
        description:
          "Consent-aware Google Analytics 4, Google Ads, Meta Pixel, and tracked enquiry, WhatsApp, and phone actions.",
      },
      {
        title: "Security & Spam Protection",
        description:
          "HTTPS enforcement, security headers, server-side input validation, and form spam filtering.",
      },
      {
        title: "Post-Launch Support",
        description:
          "Structured handover, documentation, and ongoing maintenance options for updates, backups, and monitoring.",
      },
    ],
    faqs: [
      {
        question: "How much does a business website cost in Sri Lanka?",
        answer:
          "Website development costs depend on the number of pages, custom design requirements, content preparation, and integrations such as booking or payment systems. After a short discovery call to understand your scope, we provide a transparent itemised proposal with fixed milestones.",
      },
      {
        question: "How long does website development take?",
        answer:
          "A focused small business website typically takes 2 to 4 weeks from approved requirements and content, while larger corporate websites or custom builds take 4 to 8 weeks depending on review cycles and integrations.",
      },
      {
        question: "What should a business website include to generate enquiries?",
        answer:
          "At minimum, it needs a clear value proposition above the fold, dedicated service pages targeting what customers search for, proof of capability, straightforward contact and WhatsApp options, and mobile-friendly enquiry forms.",
      },
      {
        question: "Do you handle website redesigns for existing businesses?",
        answer:
          "Yes. For website redesigns, we audit your existing URLs, preserve search equity with proper 301 redirects, improve page speed and mobile usability, and restructure copy around customer intent.",
      },
    ],
    ctaTitle: "Ready to Build a Website That Brings Qualified Enquiries?",
    ctaDescription:
      "Share your business goals and timeline. We will recommend a practical structure and provide a clear project estimate.",
  },

  "ecommerce-development": {
    slug: "ecommerce-development",
    path: "/ecommerce-development",
    seoTitle: "E-commerce Website Development Sri Lanka | Online Store Developers",
    seoDescription:
      "E-commerce website development in Sri Lanka. Sevens Solutions builds fast, secure online stores with catalogue management, local payment gateways, and order tracking.",
    primaryKeyword: "E-commerce website development Sri Lanka",
    secondaryKeywords: [
      "Online store development",
      "e-commerce developers",
      "ecommerce website design",
      "custom ecommerce development",
    ],
    heroEyebrow: "E-commerce Website Development Sri Lanka",
    heroTitle: "Online Stores Built for Smooth Shopping and Reliable Operations",
    heroDescription:
      "We build e-commerce websites that make browsing effortless on mobile, simplify checkout for local and international buyers, and keep your orders and inventory organised.",
    introTitle: "Built Around How Customers Buy and How Your Team Fulfils Orders",
    introParagraphs: [
      "An online store needs more than product photos and a cart button. Slow category pages, confusing delivery fees, or clunky mobile checkouts cause buyers to abandon their orders before paying.",
      "Our e-commerce developers design and engineer stores tailored to your catalogue size, pricing rules, delivery zones, and payment preferences—whether that means a custom Next.js storefront or a structured commerce backend.",
    ],
    problemsSolved: [
      {
        title: "High Cart Abandonment on Mobile",
        description:
          "We streamline product selection, shipping calculation, and guest or account checkout into a fast mobile flow with minimal form friction.",
      },
      {
        title: "Manual Order Tracking via Messages",
        description:
          "Replace scattered spreadsheet and chat orders with a central order dashboard, automated confirmation emails, and clear order status updates.",
      },
      {
        title: "Stock Mismatches & Outdated Catalogues",
        description:
          "Manage product variants, SKUs, pricing, and stock levels from one place so customers only order items you can fulfil.",
      },
      {
        title: "Limited Payment & Delivery Flexibility",
        description:
          "Support the payment and fulfilment options your buyers expect, including card payments, bank transfers, and cash-on-delivery rules where required.",
      },
    ],
    capabilitiesTitle: "Core E-commerce Capabilities",
    capabilitiesDescription:
      "Every online store is configured around verified operational requirements without promising unsupported third-party integrations.",
    capabilities: [
      {
        title: "Product Catalogue Management",
        description:
          "Categories, filters, search, product variants (size, colour, pack), bulk pricing, and clean SEO-friendly product URLs.",
      },
      {
        title: "Shopping Cart & Checkout",
        description:
          "Persistent cart, clear delivery fee calculation by district or weight, promo codes, and a distraction-free checkout flow.",
      },
      {
        title: "Payment Gateway Integrations",
        description:
          "Integration with supported local and international payment gateways such as PayHere, Stripe, WebXPay, or direct bank transfer verification.",
      },
      {
        title: "Order & Inventory Management",
        description:
          "Track pending, paid, packed, and dispatched orders alongside low-stock alerts and SKU-level inventory adjustments.",
      },
      {
        title: "Customer Accounts",
        description:
          "Optional customer login for order history, saved delivery addresses, and faster repeat purchases without forcing registration on first-time buyers.",
      },
      {
        title: "Security & Store Performance",
        description:
          "HTTPS, server-side price and stock validation, secure webhook verification for payment callbacks, and optimised product imagery.",
      },
    ],
    faqs: [
      {
        question: "Which payment gateways can you integrate for Sri Lankan stores?",
        answer:
          "We integrate supported local and international gateways such as PayHere, WebXPay, and Stripe (where your merchant account is eligible), alongside Cash on Delivery and bank transfer workflows.",
      },
      {
        question: "Can we manage products and orders ourselves after launch?",
        answer:
          "Yes. Every store includes an admin interface to add or edit products, update prices and stock, process orders, and export sales summaries, plus training for your team.",
      },
      {
        question: "Do you build custom e-commerce sites or use existing platforms?",
        answer:
          "We recommend the right fit based on your catalogue and operational complexity—ranging from custom headless storefronts to established commerce platforms when standard plugins meet your needs.",
      },
    ],
    ctaTitle: "Planning to Launch or Upgrade Your Online Store?",
    ctaDescription:
      "Tell us about your product catalogue, payment preferences, and delivery workflow so we can scope the right e-commerce solution.",
  },

  "web-application-development": {
    slug: "web-application-development",
    path: "/web-application-development",
    seoTitle: "Web Application Development Sri Lanka | Custom Web App Developers",
    seoDescription:
      "Custom web application development in Sri Lanka. Sevens Solutions builds secure dashboards, client portals, CRM systems, and workflow applications.",
    primaryKeyword: "Web application development Sri Lanka",
    secondaryKeywords: [
      "Custom web application development",
      "web app developers",
      "web app development company",
      "web-based management system development",
    ],
    heroEyebrow: "Web Application Development Sri Lanka",
    heroTitle: "Custom Web Applications Built Around Your Business Workflows",
    heroDescription:
      "We design and engineer database-driven web applications, client portals, and internal management systems that replace manual workarounds with reliable browser-based tools.",
    introTitle: "Solving Workflow Problems, Not Just Writing Code",
    introParagraphs: [
      "When off-the-shelf tools force your staff to copy data between spreadsheets, emails, and disconnected software, errors increase and teams slow down.",
      "Our web app developers start by mapping your actual operational workflow—who enters data, who approves it, what reports management needs, and how external systems connect—before writing a single line of application logic.",
    ],
    problemsSolved: [
      {
        title: "Spreadsheet Bottlenecks & Version Conflicts",
        description:
          "Move critical customer, project, or operations data into a structured database with real-time validation and audit history.",
      },
      {
        title: "Lack of Role-Based Access Control",
        description:
          "Ensure staff, managers, and external clients only see and edit the records relevant to their role.",
      },
      {
        title: "Disconnected Tools & Manual Data Entry",
        description:
          "Connect your web application to payment providers, accounting tools, email services, and messaging APIs.",
      },
      {
        title: "Limited Visibility for Decision-Makers",
        description:
          "Give leadership live dashboards with accurate, exportable operational metrics instead of waiting for end-of-month manual reports.",
      },
    ],
    capabilitiesTitle: "Web Application Architecture & Features",
    capabilitiesDescription:
      "Engineered for maintainability, data integrity, and secure multi-user access across desktop and mobile browsers.",
    capabilities: [
      {
        title: "Custom Dashboards & Reporting",
        description:
          "Interactive views with filtering, search, pagination, and CSV/PDF export tailored to operational KPIs.",
      },
      {
        title: "User Authentication & Permissions",
        description:
          "Secure login flows, session management, role-based access control (RBAC), and activity logging.",
      },
      {
        title: "Database-Driven Applications",
        description:
          "Relational data modelling designed for consistency, fast queries, and clean future extensions.",
      },
      {
        title: "Admin Panels & CRM Systems",
        description:
          "Purpose-built interfaces for managing leads, bookings, service tickets, or multi-branch operations.",
      },
      {
        title: "API Integrations & Automation",
        description:
          "RESTful APIs, webhook handlers, background jobs, and automated notifications across your software stack.",
      },
      {
        title: "Security & Quality Assurance",
        description:
          "Server-side validation, protection against common OWASP vulnerabilities, automated checks, and staging reviews.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between a website and a web application?",
        answer:
          "A website primarily presents information and captures enquiries, while a web application provides interactive functionality—such as user logins, dashboards, workflows, data processing, and multi-user collaboration—inside a browser.",
      },
      {
        question: "Can our web application integrate with our existing software?",
        answer:
          "Yes, provided the existing software exposes an API, webhook, or structured export/import format. During discovery we verify integration capabilities early so there are no surprises.",
      },
      {
        question: "How do you handle data security and backups?",
        answer:
          "We enforce HTTPS, server-side input validation, least-privilege database access, encrypted secrets management, and automated backup schedules appropriate to your hosting environment.",
      },
    ],
    ctaTitle: "Have a Workflow That Needs a Custom Web Application?",
    ctaDescription:
      "Book a consultation to walk us through your current process and explore a practical architecture and delivery roadmap.",
  },

  "custom-software-development": {
    slug: "custom-software-development",
    path: "/custom-software-development",
    seoTitle:
      "Custom Software Development Sri Lanka | Business Management Software",
    seoDescription:
      "Custom software development in Sri Lanka by Sevens Solutions. We build tailored business management software, inventory, booking, and workflow automation systems.",
    primaryKeyword: "Custom software development Sri Lanka",
    secondaryKeywords: [
      "Business management software",
      "custom software developers",
      "business automation solutions",
      "custom management system development",
    ],
    heroEyebrow: "Custom Software Development Sri Lanka",
    heroTitle: "Tailored Software Built for Your Business Operations",
    heroDescription:
      "We develop custom business management software that improves operational visibility, reduces repetitive manual work, and scales alongside your organisation.",
    introTitle: "Software That Fits Your Operations—Not the Other Way Around",
    introParagraphs: [
      "Generic packaged software often leaves businesses paying for features they never use while still relying on manual workarounds for their core workflows.",
      "Our custom software developers work closely with your operations and management teams to build focused systems that reflect your exact pricing, approval, inventory, and reporting rules.",
    ],
    problemsSolved: [
      {
        title: "Fragmented Operational Systems",
        description:
          "Consolidate customer records, bookings, billing, and stock movements into one coherent system.",
      },
      {
        title: "Human Error in Repetitive Tasks",
        description:
          "Automate calculations, invoice generation, reminders, and status updates to reduce costly manual mistakes.",
      },
      {
        title: "Slow Reporting & Poor Visibility",
        description:
          "Provide branch managers and directors with real-time operational visibility across teams and locations.",
      },
      {
        title: "Rigid Off-the-Shelf Licensing",
        description:
          "Own software tailored to your exact workflows without per-seat fees climbing every time your team grows.",
      },
    ],
    capabilitiesTitle: "Custom Software Solutions We Build",
    capabilitiesDescription:
      "Designed for measurable improvements in efficiency, accuracy, and operational control.",
    capabilities: [
      {
        title: "Business Management Systems",
        description:
          "End-to-end operational platforms covering job tracking, quotations, invoicing, and team assignments.",
      },
      {
        title: "Customer Management (CRM) Systems",
        description:
          "Track enquiries, follow-ups, service history, and account notes tailored to your sales cycle.",
      },
      {
        title: "Inventory & Stock Management",
        description:
          "Multi-location stock tracking, purchase orders, supplier records, and low-stock reorder alerts.",
      },
      {
        title: "Booking & Reservation Systems",
        description:
          "Availability calendars, resource allocation, deposit tracking, and automated customer confirmations.",
      },
      {
        title: "Internal Workflow & Approval Tools",
        description:
          "Structured request, review, and sign-off pipelines for finance, HR, or field operations.",
      },
      {
        title: "Automation & Enterprise Integrations",
        description:
          "Connect ERP, accounting, POS, or third-party APIs with scheduled syncs and exception reporting.",
      },
    ],
    faqs: [
      {
        question: "When should a business choose custom software over off-the-shelf tools?",
        answer:
          "Custom software makes sense when your core workflow is a competitive differentiator, when off-the-shelf tools require heavy manual workarounds, or when licensing costs across a growing team exceed the cost of a tailored build.",
      },
      {
        question: "Can we build the software in phases?",
        answer:
          "Yes. We usually recommend starting with a focused first phase covering the highest-impact workflow, deploying it to your team, and expanding modules based on real usage.",
      },
      {
        question: "Who owns the source code?",
        answer:
          "Upon agreed milestone completion and final payment, your organisation owns the custom application codebase and data as specified in the project agreement.",
      },
    ],
    ctaTitle: "Looking to Streamline Your Operations with Custom Software?",
    ctaDescription:
      "Discuss your operational bottlenecks with our team and get a realistic scope, timeline, and phased delivery plan.",
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    path: "/mobile-app-development",
    seoTitle: "Mobile App Development Sri Lanka | iOS & Android App Developers",
    seoDescription:
      "Mobile app development in Sri Lanka by Sevens Solutions. We build iOS, Android, and cross-platform mobile applications with secure backends and clean UI/UX.",
    primaryKeyword: "Mobile app development Sri Lanka",
    secondaryKeywords: [
      "Mobile application development",
      "app developers",
      "android app development Sri Lanka",
      "ios app development",
    ],
    heroEyebrow: "Mobile App Development Sri Lanka",
    heroTitle: "Practical iOS & Android Applications for Growing Businesses",
    heroDescription:
      "We design and develop mobile applications for iOS and Android using proven cross-platform and web-connected architectures, backed by secure APIs.",
    introTitle: "Mobile Apps Built for Everyday Reliability",
    introParagraphs: [
      "A mobile app is worth building only when it solves a clear user need—such as field staff data capture, customer loyalty, on-demand booking, or real-time service tracking—better than a mobile website alone.",
      "We help you evaluate whether a cross-platform mobile app (using React Native or Flutter) or a progressive web application is the most cost-effective fit before starting development.",
    ],
    problemsSolved: [
      {
        title: "High Cost of Maintaining Separate Codebases",
        description:
          "Using cross-platform frameworks such as React Native or Flutter, we deliver for both iOS and Android from a shared codebase where appropriate.",
      },
      {
        title: "Unreliable Backend & Sync Issues",
        description:
          "We engineer clean REST APIs and authentication layers so mobile apps stay fast and consistent with your web dashboard.",
      },
      {
        title: "Confusing Mobile Interfaces",
        description:
          "We design mobile-native navigation patterns, clear typography, and accessible touch targets for real-world use.",
      },
      {
        title: "App Store & Play Store Rejections",
        description:
          "We guide you through Apple App Store and Google Play compliance, privacy disclosures, and release builds.",
      },
    ],
    capabilitiesTitle: "Mobile Development Capabilities",
    capabilitiesDescription:
      "Full lifecycle support from UI/UX wireframes to backend APIs, store submission, and post-launch updates.",
    capabilities: [
      {
        title: "iOS & Android Cross-Platform Builds",
        description:
          "React Native and Flutter development for businesses seeking single-codebase efficiency across both platforms.",
      },
      {
        title: "Mobile UI/UX Design",
        description:
          "Interactive prototypes and clean screen flows designed for thumb-friendly navigation and readability.",
      },
      {
        title: "Backend & API Development",
        description:
          "Secure server-side APIs, database storage, and admin web dashboards to manage app content and users.",
      },
      {
        title: "Authentication & Security",
        description:
          "Token-based authentication, OTP or email sign-in, and secure local storage practices.",
      },
      {
        title: "Push Notifications",
        description:
          "Timely order updates, booking reminders, and operational alerts via Firebase Cloud Messaging and APNs.",
      },
      {
        title: "Testing, Deployment & Maintenance",
        description:
          "Device testing across screen sizes, store submission support, and OS compatibility updates.",
      },
    ],
    faqs: [
      {
        question: "Which technologies do you use for mobile app development?",
        answer:
          "We primarily use React Native and Flutter for cross-platform iOS and Android apps, paired with Node.js / TypeScript or Python backends and PostgreSQL or MySQL databases.",
      },
      {
        question: "Do I need a mobile app or a mobile-responsive web app?",
        answer:
          "If your users need push notifications, camera/GPS hardware access, offline workflows, or frequent daily use, a mobile app makes sense. Otherwise, a fast mobile web application is often faster and more economical to launch.",
      },
      {
        question: "Do you help publish the app to Google Play and the Apple App Store?",
        answer:
          "Yes. We prepare release builds, store metadata checklists, and privacy policy requirements, and assist your team through the submission and review process under your developer accounts.",
      },
    ],
    ctaTitle: "Planning a Mobile Application for Your Customers or Team?",
    ctaDescription:
      "Share your app idea and target platforms. We will help you choose the right technical approach and outline a clear build plan.",
  },
};
