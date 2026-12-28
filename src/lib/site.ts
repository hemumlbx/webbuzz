export const SITE = {
  name: "WebBuzz",
  legalName: "WebBuzz Inc.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://webbuzz.ca").replace(/\/$/, ""),
  founded: 2003,
  websitesBuilt: "1,400+",
  // Contact is form-only on the site (no public phone, email or street address).
  email: "info@webbuzz.ca",
  city: "Kitchener",
  region: "Kitchener, Ontario",
  areas: ["Kitchener", "Waterloo", "Cambridge", "Guelph", "Toronto", "Mississauga", "the GTA"],
  tagline: "Modern web apps, websites and AI automation, built in Canada since 2003.",
  description:
    "WebBuzz is a Canadian web development company that has built over 1,400 websites since 2003. We design and build fast, SEO-ready websites, custom web apps, SaaS platforms and AI automation with Next.js, React, Convex and Vercel.",
} as const;

export const YEARS = new Date().getFullYear() - SITE.founded;

export const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Projects" },
  { href: "/process", label: "Process" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
] as const;

export type Service = {
  slug: string;
  title: string;
  short: string;
  /** <title> and meta description for the service page */
  seoTitle: string;
  seoDescription: string;
  icon: IconName;
  intro: string;
  outcomes: string[];
  deliverables: { title: string; body: string }[];
  stack: string[];
  faqs: { q: string; a: string }[];
};

export type IconName = "app" | "browser" | "cart" | "search" | "spark" | "shield" | "rocket" | "chat" | "building" | "tools" | "health" | "home" | "chart" | "phone";

export const SERVICES: Service[] = [
  {
    slug: "web-app-development",
    title: "Custom Web App Development",
    short: "Portals, dashboards, SaaS products and internal tools, built on a modern real-time stack.",
    seoTitle: "Custom Web App Development in Ontario",
    seoDescription:
      "Custom web applications, SaaS platforms, client portals and dashboards built with Next.js, React, TypeScript and Convex. WebBuzz has shipped software for Canadian businesses since 2003.",
    icon: "app",
    intro:
      "Spreadsheets, email threads and off-the-shelf tools stop scaling at some point. We build the web app your business actually needs: fast, secure, real-time and easy for your team to use, with the code in your own GitHub account.",
    outcomes: [
      "Replace manual work and disconnected tools with one system",
      "Real-time data that updates for every user instantly",
      "Your code, your repo, your cloud: no lock-in",
      "Weekly demos from the first sprint",
    ],
    deliverables: [
      { title: "SaaS platforms", body: "Multi-tenant products with sign-up, subscriptions, billing (Stripe), onboarding and analytics." },
      { title: "Client & partner portals", body: "Secure logins where customers track orders, download documents, pay invoices and message your team." },
      { title: "Admin dashboards", body: "Role-based control centres for operations, reporting and approvals." },
      { title: "Workflow & booking systems", body: "Scheduling, quoting, dispatch, property and tenant management, built around how you already work." },
      { title: "API integrations", body: "Connect QuickBooks, Stripe, HubSpot, Google Workspace, Microsoft 365 and your existing systems." },
      { title: "MVPs for startups", body: "Launch a focused first version in weeks, with an architecture that scales when it takes off." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Convex", "Tailwind CSS", "Stripe", "Vercel", "GitHub"],
    faqs: [
      { q: "How long does a custom web app take to build?", a: "A focused MVP usually takes 4 to 8 weeks. Larger platforms are delivered in phases, with something usable in production early so you see value before the whole project is finished." },
      { q: "Who owns the code?", a: "You do. We work in a GitHub repository in your organisation and deploy to your own Vercel and Convex accounts, so you are never locked in to WebBuzz." },
      { q: "Can you take over or modernise an existing app?", a: "Yes. We regularly migrate legacy PHP, ASP and WordPress systems to a modern stack, keeping your data and your URLs (so search rankings are preserved)." },
    ],
  },
  {
    slug: "website-design",
    title: "Website Design & Development",
    short: "Fast, beautiful, mobile-first websites that rank on Google and turn visitors into customers.",
    seoTitle: "Website Design & Development for Small Business",
    seoDescription:
      "Modern, mobile-first website design for Canadian businesses. Fast Next.js websites with built-in SEO, analytics and an easy way to update content. Over 1,400 websites built since 2003.",
    icon: "browser",
    intro:
      "We have designed and built more than 1,400 websites since 2003. Today every site we launch is built for speed, search and conversions: Core Web Vitals in the green, structured data for Google, and clear calls to action on every page.",
    outcomes: [
      "Sub-second page loads on a global edge network",
      "Designed mobile-first, accessible (WCAG) and on-brand",
      "SEO built in from day one, not bolted on later",
      "Easy content updates without calling a developer",
    ],
    deliverables: [
      { title: "Custom design", body: "A unique design system built around your brand. No recycled templates." },
      { title: "Copywriting & content", body: "Clear, search-friendly copy that explains what you do and why customers should choose you." },
      { title: "Lead capture", body: "Contact and quote forms, booking, live chat and CRM integration so no enquiry is missed." },
      { title: "Website redesigns", body: "Modernise an older site while keeping your rankings, with every old URL redirected properly." },
      { title: "Landing pages", body: "High-converting campaign pages for Google Ads, social and email." },
      { title: "Analytics", body: "Privacy-friendly analytics and conversion tracking so you know what works." },
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel", "Convex", "Google Search Console"],
    faqs: [
      { q: "How much does a new website cost?", a: "It depends on the number of pages, features and content. Most small-business websites fall into a fixed-price package. Tell us what you need and we will send a clear quote, usually within one business day." },
      { q: "Will I be able to edit my website myself?", a: "Yes. We can set up an easy editor for the pages you update most often, or look after updates for you as part of a care plan." },
      { q: "Will my Google rankings drop if I redesign?", a: "Not if it is done properly. We map every old URL to its new page with permanent redirects, keep your best content, and improve page speed and structured data, which usually lifts rankings." },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Automation & Chatbots",
    short: "AI agents, chatbots and workflow automation that save your team hours every week.",
    seoTitle: "AI Automation, Chatbots & AI Agents for Business",
    seoDescription:
      "Practical AI for small and mid-sized businesses: AI chatbots, document automation, AI agents and workflow automation integrated with your website and tools. Built by WebBuzz in Ontario.",
    icon: "spark",
    intro:
      "AI is only useful when it is plugged into the way your business already runs. We build practical AI systems: assistants that answer customers 24/7, agents that handle repetitive back-office work, and automations that move data between your tools without copy and paste.",
    outcomes: [
      "Answer customer questions 24/7 and capture more leads",
      "Process documents, invoices and forms automatically",
      "Search your own knowledge base in plain English",
      "Keep humans in control with review and approval steps",
    ],
    deliverables: [
      { title: "AI chatbots", body: "Website and messaging assistants trained on your services, pricing and policies, handing off to a person when needed." },
      { title: "AI agents", body: "Digital workers for reporting, data entry, follow-ups and other repetitive tasks." },
      { title: "Document automation", body: "Extract data from PDFs, invoices, contracts and forms straight into your systems." },
      { title: "Knowledge assistants", body: "Private search and Q&A across your documents, policies and past projects." },
      { title: "Workflow automation", body: "Trigger actions across email, CRM, accounting and spreadsheets automatically." },
      { title: "AI strategy", body: "A short audit of where AI will actually save time and money, with a practical 30-day plan." },
    ],
    stack: ["Claude", "OpenAI", "Convex", "Next.js", "Vercel AI SDK", "Zapier / n8n"],
    faqs: [
      { q: "Is my business data safe with AI?", a: "Yes. We use business-grade AI APIs that do not train on your data, store information in your own database, and add access controls and audit logs." },
      { q: "Do I need a big budget to use AI?", a: "No. Many of our AI projects start small, such as a website chatbot or a single automated workflow, and pay for themselves within months." },
    ],
  },
  {
    slug: "seo",
    title: "SEO & Digital Marketing",
    short: "Technical SEO, local SEO and content that gets you found on Google and in AI search.",
    seoTitle: "SEO Services: Technical, Local & Content SEO",
    seoDescription:
      "Search engine optimisation from a team that has done SEO since 2003. Technical SEO, local SEO for Ontario businesses, Google Business Profile, content strategy and AI search visibility.",
    icon: "search",
    intro:
      "We have been doing search engine optimisation since the early days of Google. The fundamentals have not changed (fast pages, clear content, real authority) but the details have: Core Web Vitals, structured data, local search and now AI answers. We cover all of it.",
    outcomes: [
      "Rank for the searches your customers actually make",
      "Show up in Google Maps and the local pack",
      "Get cited in AI answers (Google AI Overviews, ChatGPT, Claude)",
      "Monthly reporting in plain English",
    ],
    deliverables: [
      { title: "Technical SEO audit", body: "Crawlability, page speed, Core Web Vitals, indexing, redirects and structured data." },
      { title: "Local SEO", body: "Google Business Profile, local citations, reviews and location pages for Ontario searches." },
      { title: "Content strategy", body: "Keyword research and helpful content that answers real customer questions." },
      { title: "Schema markup", body: "Organization, LocalBusiness, Product, FAQ and Article structured data for rich results." },
      { title: "Google Ads", body: "Search campaigns and landing pages focused on cost per lead, not clicks." },
      { title: "Analytics & reporting", body: "Search Console and analytics dashboards showing rankings, traffic and leads." },
    ],
    stack: ["Google Search Console", "Google Business Profile", "Schema.org", "Next.js", "Analytics"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes can show results in weeks. Competitive rankings usually take three to six months of consistent work. We show progress every month." },
      { q: "Do you guarantee first place on Google?", a: "No honest SEO company can. We guarantee best-practice work, transparent reporting and a focus on the searches that bring you customers." },
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce Development",
    short: "Online stores and payment systems that are fast, secure and easy to manage.",
    seoTitle: "E-commerce Website Development & Online Stores",
    seoDescription:
      "Online stores built for speed and sales: Shopify, headless commerce and custom checkout with Stripe. Secure payments, inventory, shipping and tax for Canadian businesses.",
    icon: "cart",
    intro:
      "From a simple product catalogue to a full headless storefront, we build online stores that load fast, look great on mobile and make checkout effortless, with secure payments and Canadian tax and shipping handled properly.",
    outcomes: [
      "Faster pages and a smoother checkout mean more sales",
      "Secure payments with Stripe, PayPal, Apple Pay and Google Pay",
      "Inventory, orders and customers in one place",
      "Product pages built to rank on Google Shopping",
    ],
    deliverables: [
      { title: "Shopify stores", body: "Custom Shopify themes and apps for businesses that want a proven platform." },
      { title: "Headless commerce", body: "Next.js storefronts for brands that need maximum speed and flexibility." },
      { title: "Custom checkout", body: "Subscriptions, deposits, bookings and digital products with Stripe." },
      { title: "Integrations", body: "Accounting, shipping, inventory and marketing tools connected automatically." },
    ],
    stack: ["Shopify", "Stripe", "Next.js", "Convex", "Vercel"],
    faqs: [
      { q: "Shopify or custom?", a: "Shopify is the right choice for most retail stores. A custom or headless build makes sense when you need unusual pricing, bookings, subscriptions or tight integration with other systems. We will recommend what fits." },
    ],
  },
  {
    slug: "hosting-maintenance",
    title: "Hosting, Care & Migration",
    short: "Managed hosting, security updates and migrations from older platforms, with no downtime.",
    seoTitle: "Website Hosting, Maintenance & Migration",
    seoDescription:
      "Managed website hosting on Vercel's global edge network, ongoing maintenance, security updates, backups and zero-downtime migrations from older hosting, WordPress or ASP sites.",
    icon: "shield",
    intro:
      "We have hosted and looked after websites since 2003. Today we deploy on Vercel's global edge network with Convex for data, so your site is fast everywhere, automatically scaled and backed up, and every change is tracked in GitHub.",
    outcomes: [
      "Global edge hosting with automatic SSL",
      "Every change reviewed and versioned in GitHub",
      "Preview links for every update before it goes live",
      "Domain, DNS and email set up correctly",
    ],
    deliverables: [
      { title: "Managed hosting", body: "Vercel edge hosting, SSL, CDN and uptime monitoring." },
      { title: "Care plans", body: "Monthly updates, content changes, security patches and performance checks." },
      { title: "Migrations", body: "Move from old hosting, WordPress, Wix or classic ASP with every URL redirected and no downtime." },
      { title: "Domains & email", body: "Domain registration, DNS, and business email with Google Workspace or Microsoft 365." },
    ],
    stack: ["Vercel", "GitHub", "Convex", "Cloudflare", "Google Workspace", "Microsoft 365"],
    faqs: [
      { q: "Can you move my existing website without losing email?", a: "Yes. We plan DNS changes carefully so your website and email keep working throughout the move." },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const STACK = [
  { name: "Next.js", note: "React framework" },
  { name: "React", note: "UI library" },
  { name: "TypeScript", note: "Type-safe code" },
  { name: "Convex", note: "Real-time backend" },
  { name: "Vercel", note: "Edge hosting" },
  { name: "GitHub", note: "Code & CI" },
  { name: "Tailwind CSS", note: "Design system" },
  { name: "Stripe", note: "Payments" },
  { name: "Claude & OpenAI", note: "AI models" },
  { name: "Shopify", note: "E-commerce" },
];

export const PROCESS = [
  { step: "01", title: "Discover", body: "A free call to understand your goals, customers and current systems. We agree on scope, timeline and a fixed price." },
  { step: "02", title: "Design", body: "Wireframes and a clickable design so you see exactly what you are getting before we write production code." },
  { step: "03", title: "Build", body: "Weekly sprints with a live preview link for every change. Code lives in GitHub from day one." },
  { step: "04", title: "Launch", body: "Deployed to Vercel's edge with redirects, analytics, SEO and monitoring in place. Zero downtime." },
  { step: "05", title: "Grow", body: "Ongoing improvements, SEO and support, measured against the goals we set together." },
];

export type WorkItem = {
  name: string;
  category: string;
  body: string;
  url?: string;
  industry?: string;
  /** Short feature list shown on the industry showcase page */
  highlights?: string[];
};

export const WORK: WorkItem[] = [
  { name: "HotScopes", category: "Web app · Content platform", url: "https://hotscopes.com", body: "An astrology and numerology site that has been online since 2000, rebuilt on Next.js and Convex without losing a single legacy URL. Daily horoscopes, numerology, KP astrology, Vastu and kundali matching sit alongside user accounts, a membership with full reports, one-off paid reports through Stripe and prices shown in 12 currencies." },
  { name: "KW Pages", category: "Local directory · Kitchener-Waterloo", url: "https://kwpages.com", body: "Kitchener-Waterloo's locally owned business directory, running since 2003. More than 4,000 businesses across 22 categories, plus local events, jobs, deals and news, with self-serve business accounts and paid featured listings for Kitchener, Waterloo, Cambridge and Guelph." },
  {
    name: "BricksAbove",
    industry: "real-estate-property-management",
    category: "SaaS · Property management",
    url: "https://bricksabove.com",
    body: "Property management software for independent landlords in Ontario, priced for someone with a handful of units rather than a corporate portfolio. Rent posts to the ledger automatically every month, maintenance requests travel from tenant to landlord to contractor in one thread, and the Ontario lease and Landlord and Tenant Board notices fill themselves in from data already in the system.",
    highlights: [
      "Automatic rent ledger, income statements, rent rolls and tax-ready reports",
      "Ontario Standard Lease wizard and LTB forms N4, N5, N8, N10, N11 and N12",
      "Online rental applications with tenant screening",
      "White-label tenant portal on the landlord's own subdomain",
      "Maintenance requests and contractor management",
      "Free browser tools: rent increase, LTB notice period, cap rate, mortgage and more",
    ],
  },
  {
    name: "SaleByBuilder",
    industry: "real-estate-property-management",
    category: "Marketplace · New construction homes",
    url: "https://salebybuilder.ca",
    body: "A marketplace where Canadians shop new construction homes straight from the builder. Every community gets its own page with an interactive site plan, live lot prices and model homes, and city guides walk first-time new-build buyers through deposits, Tarion warranty coverage and the pre-delivery inspection.",
    highlights: [
      "Community pages for builders in Ontario, Alberta and British Columbia",
      "Interactive site plans with live lot prices and model homes",
      "New-build buyer guides for 12 Canadian cities, from Kitchener to Halifax",
      "Housing market news drawn from CREA, CMHC and Statistics Canada releases",
    ],
  },
  { name: "Property Management System", industry: "real-estate-property-management", category: "SaaS · Operations", body: "Tenant workflows, maintenance requests, communication and an operations dashboard for a growing property manager." },
  { name: "AI Lead Qualification Engine", category: "AI automation", body: "Automated triage and instant replies for inbound enquiries, routing hot leads to the sales team in seconds." },
  {
    name: "LazyBooks",
    industry: "fintech",
    category: "SaaS · Invoicing & bookkeeping",
    url: "https://lazybooks.ca",
    body: "Invoicing and double-entry bookkeeping for Canadian small businesses, built so an owner can run several companies from one login and hand their accountant a proper set of books at year end. Sales tax is set up per province, so Ontario HST, Quebec GST and QST, and BC GST and PST are handled without workarounds.",
    highlights: [
      "Invoices with online payment links, reminders and partial payments",
      "Expenses with receipts, vendor bills and bank reconciliation",
      "P&L, balance sheet, cash flow, trial balance, aging and sales tax reports",
      "Multiple businesses per account, with Owner, Admin, Accountant and Member roles",
      "Full data export, so customers are never locked in",
      "12 free calculators, including GST/HST, payroll deductions and salary vs dividend",
    ],
  },
  {
    name: "Livewill",
    industry: "fintech",
    category: "Web app · Online wills & estate planning",
    url: "https://livewill.ca",
    body: "An online estate-planning platform where Canadians write a will by answering a guided questionnaire, then preview and download it as a PDF with signing instructions included. It covers every province and territory, and goes beyond the will itself to powers of attorney, living wills and a PIN-protected digital vault for important documents.",
    highlights: [
      "Guided questionnaire that saves answers and generates a ready-to-sign PDF",
      "Wills, powers of attorney, living wills, expat wills and farewell messages",
      "Province-specific pages for all 13 provinces and territories",
      "PIN-protected digital vault with sharing on paid plans",
      "Free planning tools, including a probate fee calculator",
    ],
  },
  { name: "Dental Clinic Network", industry: "healthcare", category: "Web platform · Healthcare", body: "One platform powering a network of dental clinics: shared branding and content, location pages for each clinic, appointment requests routed to the right office and local search visibility for every location." },
  { name: "Foot Care Clinic CMS", industry: "healthcare", category: "CMS · Healthcare", body: "A content management system built for foot doctors and chiropody clinics, so practitioners can update services, conditions treated, team profiles and clinic details without a developer." },
  { name: "Dental Micro-Sites", industry: "healthcare", category: "Multi-site · Healthcare", body: "A family of fast, focused micro-sites for dental practices and individual treatments, each built to rank locally and turn visitors into appointment requests, managed from one system." },
  { name: "Domain Registration Platform", category: "Web platform · Domains & hosting", body: "A domain registration website where customers search for available names, register and renew domains, and manage their domains and billing from their own account." },
  { name: "Kitchener Indian Restaurant", category: "Website · Hospitality", body: "Menu, online ordering links and reservations for a popular local restaurant." },
  { name: "Choice Wheels", industry: "ecommerce-b2b", category: "E-commerce", body: "Online catalogue for wheels and rims with a companion buying guide that ranks for product searches." },
  { name: "Hampton Bay Ceiling Fans", industry: "ecommerce-b2b", category: "E-commerce · Content", body: "Product catalogue and buying guides built to capture high-intent search traffic." },
  { name: "VisionTek", category: "Corporate website", body: "Clean corporate site and product pages for a technology company." },
  { name: "Kitchener Printing", category: "Website · Lead generation", body: "Quote requests and service pages for a commercial print shop." },
];

export const VALUES = [
  { title: "Quality", body: "We focus not on being the biggest, but on technology that gives small and mid-sized businesses a real competitive edge." },
  { title: "Integrity", body: "We are a grounded company that does the right thing, regardless of the potential cost or gain." },
  { title: "Listening", body: "We ask for input and feedback constantly. We only lead as long as we stay open to our customers' ideas." },
  { title: "Customer focus", body: "Our clients win when their customers win. Every decision starts with the end user." },
  { title: "Innovation", body: "From hand-coded HTML in 2003 to AI agents today, we keep adopting the tools that move our clients forward." },
  { title: "Plain English", body: "No jargon and no surprises: clear quotes, clear timelines and clear updates." },
];

export const HOME_FAQS = [
  { q: "What does WebBuzz do?", a: "WebBuzz designs and builds websites, custom web applications, SaaS platforms, e-commerce stores and AI automation for businesses. We have built over 1,400 websites since 2003." },
  { q: "Where is WebBuzz located?", a: "We are based in Kitchener, Ontario and work with businesses in Kitchener, Waterloo, Cambridge, Guelph, Toronto, Mississauga and across North America." },
  { q: "What technology do you use?", a: "Our main stack is Next.js, React and TypeScript on the front end, Convex for the real-time database and backend, Vercel for global hosting and GitHub for version control. We also work with Shopify, Stripe and leading AI models." },
  { q: "How quickly can you start?", a: "Most projects start within a week of agreeing on scope. Small websites can launch in two to three weeks." },
  { q: "Do you offer ongoing support?", a: "Yes. Care plans cover hosting, updates, security, content changes and SEO, so your site keeps improving after launch." },
];
