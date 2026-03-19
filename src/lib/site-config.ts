export const COMPANY = {
  name: "Senithu Software Solutions",
  shortName: "Senithu",
  tagline: "Empowering Businesses through Innovative Digital Excellence.",
  description:
    "Senithu Software Solutions is a leading Sri Lankan software development company based in Kotugoda, delivering enterprise-grade custom software, web development, mobile apps, SaaS platforms, email solutions, and managed web hosting to businesses across Sri Lanka and worldwide.",
  address: "No:295/A/1, Nedagamuwa, Kotugoda, Sri Lanka.",
  addressLocality: "Kotugoda",
  addressRegion: "Western Province",
  postalCode: "11309",
  addressCountry: "LK",
  phone: "+94 77 2053209",
  phoneHref: "tel:+94772053209",
  email: "info@senithu.lk",
  emailHref: "mailto:info@senithu.lk",
  foundingYear: 2019,
  priceRange: "$$",
  geo: { lat: 7.1685, lng: 79.9233 },
} as const;

export const SEO_KEYWORDS = [
  "Best Software Development Sri Lanka",
  "IT Solutions Kotugoda",
  "Mobile App Developers Sri Lanka",
  "Senithu Software Solutions",
  "Enterprise Software Sri Lanka",
  "Web Hosting Sri Lanka",
  "SaaS Development Sri Lanka",
  "custom software development Colombo",
  "website development company Sri Lanka",
  "ecommerce website Sri Lanka",
  "React Next.js developer Sri Lanka",
  "Flutter mobile app Sri Lanka",
  "iOS Android app development Colombo",
  "cloud software Sri Lanka",
  "business email solutions Sri Lanka",
  "managed web hosting Colombo",
  "IT outsourcing Sri Lanka",
  "software company near Negombo",
  "digital transformation Sri Lanka",
  "web application development Sri Lanka",
  "API development integration Sri Lanka",
  "UI UX design Sri Lanka",
  "affordable web hosting Sri Lanka",
  "SEO optimized website development",
  "startup software development Sri Lanka",
] as const;

export type ServiceFAQ = { question: string; answer: string };

export type Service = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  highlights: string[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  faqs: ServiceFAQ[];
};

export const SERVICES: Service[] = [
  {
    slug: "software-development",
    title: "Software Development",
    summary:
      "Custom enterprise-grade software solutions tailored to your unique business workflows, from ERP and CRM systems to automation platforms and data analytics tools.",
    description:
      "We architect and deliver robust desktop, backend, and integration systems that scale with your business. Our full-cycle development process covers requirements analysis, UX research, agile sprints, rigorous QA, and production monitoring. Whether you need legacy modernization, a greenfield product, or third-party API integrations, our engineering practices prioritize security, maintainability, and measurable ROI. Technologies include .NET, Java, Node.js, Python, and modern cloud-native stacks on AWS and Azure.",
    highlights: [
      "Enterprise architecture & RESTful / GraphQL APIs",
      "Secure SDLC with automated code review & penetration testing",
      "Performance tuning, observability & 24/7 monitoring",
      "Legacy system modernization & data migration",
      "Agile sprints with bi-weekly client demos",
    ],
    seoTitle: "Custom Software Development Company in Sri Lanka | Senithu",
    seoDescription:
      "Senithu Software Solutions delivers custom enterprise software development in Sri Lanka. ERP, CRM, automation platforms built with .NET, Node.js, Python & cloud-native technologies. Get a free consultation.",
    seoKeywords: [
      "custom software development Sri Lanka",
      "enterprise software company Colombo",
      "software development outsourcing Sri Lanka",
      "ERP development Sri Lanka",
      "CRM software Sri Lanka",
      "API integration services",
    ],
    faqs: [
      {
        question: "How long does custom software development take?",
        answer:
          "Timelines depend on scope and complexity. A typical MVP takes 8–12 weeks, while full enterprise systems may span 4–8 months. We deliver in agile sprints so you see progress every two weeks.",
      },
      {
        question: "What technologies do you use for software development?",
        answer:
          "We work with .NET, Java, Node.js, Python, React, and Angular on the frontend. For databases we use PostgreSQL, SQL Server, and MongoDB. Cloud infrastructure runs on AWS and Azure.",
      },
      {
        question: "Do you provide ongoing support after launch?",
        answer:
          "Yes. We offer maintenance and support packages including bug fixes, feature enhancements, performance monitoring, and 24/7 uptime alerts.",
      },
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    summary:
      "Modern, responsive, and high-conversion websites built with Next.js, React, and Tailwind CSS — optimized for speed, SEO, and accessibility from day one.",
    description:
      "Your website is your flagship digital storefront. We build lightning-fast, accessible sites with clear UX, strong SEO foundations, Core Web Vitals optimization, and analytics-ready instrumentation so marketing and sales teams can iterate with confidence. From corporate websites and landing pages to complex e-commerce platforms, we ensure every pixel serves a purpose. Our sites score 90+ on Google Lighthouse across Performance, Accessibility, Best Practices, and SEO.",
    highlights: [
      "Conversion-focused UX/UI design with A/B testing",
      "Core Web Vitals & Google Lighthouse optimization",
      "Headless CMS integration (Strapi, Contentful, Sanity)",
      "E-commerce with Shopify, WooCommerce, or custom solutions",
      "Server-side rendering (SSR) & static site generation (SSG)",
    ],
    seoTitle: "Professional Website Development in Sri Lanka | Senithu",
    seoDescription:
      "Get a fast, SEO-optimized, responsive website from Senithu Software Solutions. We build modern websites with Next.js, React & Tailwind CSS for businesses across Sri Lanka. Free quote available.",
    seoKeywords: [
      "website development Sri Lanka",
      "web design company Colombo",
      "responsive website Sri Lanka",
      "ecommerce website development",
      "Next.js developer Sri Lanka",
      "SEO optimized website",
      "WordPress development Sri Lanka",
    ],
    faqs: [
      {
        question: "How much does a website cost in Sri Lanka?",
        answer:
          "Website costs vary by scope. A professional business website starts from LKR 150,000, while e-commerce platforms with custom features may range from LKR 300,000–800,000. Contact us for a detailed quote tailored to your needs.",
      },
      {
        question: "Will my website be mobile-friendly?",
        answer:
          "Absolutely. Every website we build is fully responsive and optimized for mobile, tablet, and desktop devices. We test on real devices and use Google's mobile-first indexing guidelines.",
      },
      {
        question: "Do you handle SEO for the websites you build?",
        answer:
          "Yes. On-page SEO is built into every project — semantic HTML, structured data, meta tags, sitemap, robots.txt, Core Web Vitals optimization, and schema markup are all included.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    summary:
      "Native and cross-platform mobile applications for iOS and Android — from concept and UI/UX design to App Store submission and post-launch analytics.",
    description:
      "Reach customers on the devices they use daily. We ship polished mobile experiences using Flutter for cross-platform efficiency or Swift/Kotlin for native performance, with offline support, push notifications, biometric auth, and app-store readiness built in. Our mobile development process includes user research, wireframing, prototyping, iterative development, beta testing, and App Store / Play Store submission with ASO (App Store Optimization).",
    highlights: [
      "Flutter, React Native, Swift & Kotlin expertise",
      "UI/UX prototyping with Figma before development",
      "Offline-first architecture with data sync",
      "Push notifications, analytics & crash reporting",
      "App Store & Play Store submission with ASO",
    ],
    seoTitle: "Mobile App Development Company Sri Lanka — iOS & Android | Senithu",
    seoDescription:
      "Leading mobile app developers in Sri Lanka. We build iOS & Android apps using Flutter, React Native, Swift & Kotlin. From design to App Store launch. Get a free consultation from Senithu.",
    seoKeywords: [
      "mobile app development Sri Lanka",
      "iOS app developer Colombo",
      "Android app development Sri Lanka",
      "Flutter developer Sri Lanka",
      "React Native Sri Lanka",
      "cross-platform app development",
      "app development company near me",
    ],
    faqs: [
      {
        question: "Should I build a native or cross-platform app?",
        answer:
          "Cross-platform frameworks like Flutter let you ship to both iOS and Android from one codebase, reducing cost by 30–40%. We recommend native development only when you need platform-specific features like ARKit or advanced hardware access.",
      },
      {
        question: "How long does it take to develop a mobile app?",
        answer:
          "A standard mobile app with core features takes 10–16 weeks. Complex apps with integrations, real-time features, or custom backends may take 4–6 months. We provide detailed timelines after the discovery phase.",
      },
      {
        question: "Do you publish apps to the App Store and Play Store?",
        answer:
          "Yes. We handle the entire submission process including metadata, screenshots, privacy policy, and App Store Optimization (ASO) to improve discoverability.",
      },
    ],
  },
  {
    slug: "saas-application-development",
    title: "SaaS Application Development",
    summary:
      "Scalable, multi-tenant cloud-based software platforms with subscription billing, role-based access control, and enterprise-grade security.",
    description:
      "Launch and grow subscription products with multi-tenancy, Stripe/payment integration, role-based access, real-time dashboards, and cloud-native deployment on AWS or Azure. We help you go from validated MVP to a production-ready platform your team can operate and extend. Our SaaS expertise covers tenant isolation strategies, usage-based billing, onboarding flows, admin panels, API design for third-party integrations, and horizontal scaling architecture.",
    highlights: [
      "Multi-tenant architecture with data isolation",
      "Stripe, PayHere & custom billing integration",
      "Role-based access control (RBAC) & SSO",
      "CI/CD pipelines with zero-downtime deployments",
      "Real-time dashboards & usage analytics",
    ],
    seoTitle: "SaaS Application Development Sri Lanka | Cloud Software | Senithu",
    seoDescription:
      "Build scalable SaaS applications with Senithu Software Solutions. Multi-tenant architecture, subscription billing, cloud deployment on AWS/Azure. Sri Lanka's trusted SaaS development partner.",
    seoKeywords: [
      "SaaS development company Sri Lanka",
      "cloud application development",
      "multi-tenant software Sri Lanka",
      "subscription platform development",
      "MVP development Sri Lanka",
      "startup software development",
    ],
    faqs: [
      {
        question: "What is the cost of building a SaaS product?",
        answer:
          "An MVP SaaS application typically starts from $10,000–$25,000, depending on features. Full-featured platforms with advanced billing, analytics, and integrations range from $30,000–$80,000. We offer phased development to spread costs.",
      },
      {
        question: "Can you integrate payment gateways like Stripe or PayHere?",
        answer:
          "Yes. We integrate Stripe for international payments and PayHere for Sri Lankan local payment methods. We also build custom billing engines for usage-based or tiered pricing models.",
      },
      {
        question: "Do you help with hosting and scaling after launch?",
        answer:
          "Absolutely. We set up auto-scaling infrastructure on AWS or Azure, configure monitoring and alerts, and provide managed DevOps support to keep your SaaS platform running smoothly as you grow.",
      },
    ],
  },
  {
    slug: "email-solutions",
    title: "Email Solutions",
    summary:
      "Professional business email with your own domain — Google Workspace, Microsoft 365 setup, DNS configuration, and migration support.",
    description:
      "Project credibility with branded email addresses (@yourcompany.lk), shared calendars, video conferencing, and secure collaboration. We configure DNS records (SPF, DKIM, DMARC) for maximum deliverability, migrate existing mailboxes with zero data loss, set up distribution lists, and train your team. Whether you choose Google Workspace or Microsoft 365, we ensure your business communication is professional, secure, and reliable.",
    highlights: [
      "Google Workspace & Microsoft 365 setup",
      "DNS configuration — SPF, DKIM, DMARC records",
      "Zero-downtime email migration from any provider",
      "Security policies, 2FA & data loss prevention",
      "Team onboarding & training sessions",
    ],
    seoTitle: "Business Email Solutions Sri Lanka — Google Workspace & Microsoft 365 | Senithu",
    seoDescription:
      "Set up professional business email with your domain. Google Workspace & Microsoft 365 configuration, DNS setup, migration & training. Trusted IT partner in Sri Lanka.",
    seoKeywords: [
      "business email solutions Sri Lanka",
      "Google Workspace setup Sri Lanka",
      "Microsoft 365 Sri Lanka",
      "professional email domain",
      "email migration services",
      "SPF DKIM DMARC configuration",
    ],
    faqs: [
      {
        question: "How much does a business email setup cost?",
        answer:
          "Setup fees start from LKR 10,000 which covers DNS configuration, mailbox creation, and security hardening. Google Workspace and Microsoft 365 subscriptions are billed separately starting from around $6/user/month.",
      },
      {
        question: "Can you migrate our existing emails without data loss?",
        answer:
          "Yes. We perform full email migrations including all messages, contacts, calendars, and drive files. The process is designed for zero data loss and minimal downtime.",
      },
      {
        question: "What is SPF, DKIM, and DMARC, and why do I need them?",
        answer:
          "These are email authentication protocols that prove your emails are legitimate and not spoofed. They dramatically improve deliverability and prevent your business emails from landing in spam folders.",
      },
    ],
  },
  {
    slug: "web-hosting",
    title: "Web Hosting",
    summary:
      "High-speed, secure, and fully managed web hosting with SSL, daily backups, uptime monitoring, and 24/7 support — servers in Sri Lanka and globally.",
    description:
      "Keep your sites and applications online with enterprise-grade managed infrastructure. Our hosting packages include free SSL certificates, automated daily backups with 30-day retention, real-time uptime monitoring, proactive security patching, and DDoS protection. Choose Sri Lankan servers for low-latency local audiences or global CDN delivery for worldwide reach. We support WordPress, Node.js, PHP, Python, and containerized applications.",
    highlights: [
      "Free SSL certificates & automatic renewal",
      "Daily backups with 30-day retention",
      "99.9% uptime SLA with real-time monitoring",
      "Sri Lankan & global CDN server locations",
      "Managed updates, security patches & DDoS protection",
    ],
    seoTitle: "Managed Web Hosting Sri Lanka — Fast, Secure & Affordable | Senithu",
    seoDescription:
      "Reliable managed web hosting in Sri Lanka with free SSL, daily backups, 99.9% uptime guarantee & 24/7 support. Affordable plans for businesses. Get started with Senithu today.",
    seoKeywords: [
      "web hosting Sri Lanka",
      "managed hosting Colombo",
      "affordable web hosting Sri Lanka",
      "WordPress hosting Sri Lanka",
      "cloud hosting Sri Lanka",
      "VPS hosting Sri Lanka",
      "web hosting with SSL",
    ],
    faqs: [
      {
        question: "What is included in your web hosting plans?",
        answer:
          "All plans include free SSL, daily backups, uptime monitoring, DDoS protection, email support, and a 99.9% uptime SLA. Premium plans add priority support, staging environments, and increased resources.",
      },
      {
        question: "Do you offer hosting servers located in Sri Lanka?",
        answer:
          "Yes. We offer Sri Lankan server locations for businesses that need low-latency performance for local audiences, as well as global CDN options for international reach.",
      },
      {
        question: "Can you migrate my website from another hosting provider?",
        answer:
          "Yes, we handle full website migrations at no extra cost. This includes files, databases, email accounts, and DNS configuration. Most migrations complete within 24–48 hours with zero downtime.",
      },
    ],
  },
];

export const HOMEPAGE_FAQS: ServiceFAQ[] = [
  {
    question: "Why should I choose Senithu Software Solutions for my project?",
    answer:
      "Senithu Software Solutions combines deep technical expertise with transparent, agile project delivery. Based in Sri Lanka, we offer competitive pricing without compromising on quality. Every project includes bi-weekly demos, dedicated project management, and post-launch support.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We serve businesses across healthcare, education, fintech, logistics, retail, real estate, hospitality, and government sectors. Our flexible engineering approach adapts to any industry's compliance requirements and workflows.",
  },
  {
    question: "How do I get started with a project?",
    answer:
      "Simply fill out our contact form or call us at +94 77 2053209. We'll schedule a free 30-minute discovery call to understand your requirements, after which we provide a detailed proposal with timeline and cost estimates within 48 hours.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work with clients across Asia, the Middle East, Europe, and North America. Our team is experienced in remote collaboration using tools like Slack, Jira, and Zoom, with flexible working hours to accommodate different time zones.",
  },
  {
    question: "What is your pricing model?",
    answer:
      "We offer both fixed-price project quotes and time-and-materials billing. For ongoing work, we provide dedicated team retainers. All pricing is transparent with no hidden fees — you'll receive a detailed breakdown before any work begins.",
  },
  {
    question: "Do you offer free consultations?",
    answer:
      "Yes. Your first consultation is completely free. We'll discuss your goals, recommend the right technology stack, and provide a rough estimate — all with no obligation.",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function siteUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://senithu.lk"
  );
}
