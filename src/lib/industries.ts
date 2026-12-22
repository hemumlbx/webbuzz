import type { IconName } from "./site";

export type Industry = {
  slug: string;
  name: string;
  /** One line for menus and cards. */
  short: string;
  icon: IconName;
  /** Card / hero gradient. */
  tint: string;
  seoTitle: string;
  seoDescription: string;
  /** The industry in brief: what is happening and why software matters. */
  brief: string[];
  /** Problems owners in this industry bring to us. */
  challenges: string[];
  /** Systems we build for this industry. */
  builds: { title: string; body: string }[];
  /** Typical features and integrations, shown as chips. */
  features: string[];
  /** Related service pages. */
  services: string[];
  /** Related Insights guides (slugs). */
  insights: string[];
  faqs: { q: string; a: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "real-estate-property-management",
    name: "Real Estate & Property Management",
    short: "Tenant portals, maintenance workflows, listings and owner reporting.",
    icon: "building",
    tint: "from-brand-500 to-brand-700",
    seoTitle: "Property Management Software & Real Estate Web Apps",
    seoDescription:
      "Custom property management systems, tenant and owner portals, maintenance request workflows, listing sites and AI assistants for real estate teams in Ontario and across Canada.",
    brief: [
      "Property managers and brokerages run on a constant stream of small requests: a leaking tap at 11 p.m., a showing to reschedule, an owner who wants last month's numbers. Most teams still juggle these across email, spreadsheets and phone calls, and things fall through the gaps as the portfolio grows.",
      "Purpose-built software gives every request a home. Tenants and clients get a self-serve portal, staff get one queue to work from, and owners get reports without anyone assembling them by hand.",
    ],
    challenges: [
      "Maintenance requests arriving by phone, text and email with no single record",
      "After-hours emergencies that need routing to the right on-call person",
      "Owners asking for statements and updates that take hours to compile",
      "Listing and showing enquiries that go cold before anyone replies",
    ],
    builds: [
      { title: "Property management systems", body: "Units, leases, tenants, vendors and work orders in one place, with role-based access for staff, owners and contractors." },
      { title: "Tenant portals", body: "Tenants submit maintenance requests with photos, track progress, read notices and find documents without calling the office." },
      { title: "Maintenance workflows", body: "Requests triaged by urgency, assigned to vendors, tracked to completion and logged against the unit's history." },
      { title: "Owner reporting", body: "Live dashboards and monthly statements generated from your data, so owners can see occupancy, costs and income." },
      { title: "Listing and lead sites", body: "Fast, search-friendly listing pages with showing requests that go straight to the right agent." },
      { title: "AI assistants", body: "24/7 answers to tenant and buyer questions, with emergencies and qualified leads escalated to a person immediately." },
    ],
    features: ["Tenant & owner portals", "Work orders", "Vendor dispatch", "Document storage", "Online rent & fee payments", "Showing scheduler", "SMS & email alerts", "Audit trail"],
    services: ["web-app-development", "ai-automation"],
    insights: ["ai-for-property-managers", "ai-for-real-estate-agents", "client-portal-for-your-business", "user-roles-and-permissions"],
    faqs: [
      { q: "Can tenants submit maintenance requests with photos?", a: "Yes. Tenants can attach photos or video, choose a category and urgency, and see the status of their request as it moves from received to scheduled to complete." },
      { q: "Can owners have their own login?", a: "Yes. Owners get their own role, so they see only their properties, statements and reports, while staff see the full portfolio." },
      { q: "Can it work alongside our accounting software?", a: "Usually. We connect to tools such as QuickBooks and Xero through their APIs so rent, fees and expenses do not have to be entered twice." },
    ],
  },
  {
    slug: "construction-trades",
    name: "Construction, Builders & Trades",
    short: "Quoting, job tracking, crew scheduling and client updates for builders and trades.",
    icon: "tools",
    tint: "from-ink-800 to-ink-950",
    seoTitle: "Software for Builders, Contractors & Trades",
    seoDescription:
      "Custom quoting tools, job tracking apps, crew scheduling and client portals for builders, renovators, contractors and skilled trades in Ontario and across Canada.",
    brief: [
      "Builders, renovators and skilled trades win work on reputation and lose margin on paperwork. Quotes are built from scratch, job details live in a foreman's notebook, photos sit on someone's phone and invoices go out late because nobody had the final numbers.",
      "Software built around the way a crew actually works closes those gaps: faster quotes, one place for every job, and clients who know what is happening without having to call.",
    ],
    challenges: [
      "Quotes that take hours to prepare and are hard to keep consistent",
      "Job details, photos and sign-offs scattered across phones and paper",
      "Crew and subcontractor schedules that change daily",
      "Invoices delayed because time and materials are not captured on site",
    ],
    builds: [
      { title: "Online quote calculators", body: "Instant estimates on your website from your own pricing rules, capturing the lead and the project details at the same time." },
      { title: "Job tracking apps", body: "Every job with its address, scope, crew, photos, notes, change orders and client sign-off, usable on a phone on site." },
      { title: "Crew scheduling", body: "Drag-and-drop schedules for crews and subcontractors, with notifications when plans change." },
      { title: "Client portals", body: "Homeowners and general contractors see progress photos, approve changes and pay invoices online." },
      { title: "Lead-generating websites", body: "Project galleries, service-area pages and local SEO that bring in the jobs you actually want." },
      { title: "After-hours AI", body: "An assistant that answers enquiries at night, collects photos and details, and flags emergencies to the on-call person." },
    ],
    features: ["Photo uploads from site", "Change orders", "E-signatures", "Time & materials capture", "Crew calendar", "Progress updates", "Invoice export", "Works on any phone"],
    services: ["web-app-development", "website-design"],
    insights: ["job-tracking-app-for-trades", "online-quote-calculator", "ai-for-trades-and-contractors", "employee-scheduling-and-timesheet-app"],
    faqs: [
      { q: "Does the app work on a phone at the job site?", a: "Yes. We build mobile-first web apps that run in any phone browser and can be added to the home screen, so crews do not need to install anything from an app store." },
      { q: "Can the quote calculator use our own pricing?", a: "Yes. The calculator follows your rules: rates, materials, minimums and options. You can update prices yourself without calling a developer." },
      { q: "Can we export invoices to our accounting software?", a: "Yes. Completed jobs can be sent to QuickBooks, Xero or exported in the format your bookkeeper uses." },
    ],
  },
  {
    slug: "ecommerce-b2b",
    name: "E-commerce & B2B Commerce",
    short: "Online stores, wholesale ordering portals, catalogues and inventory sync.",
    icon: "cart",
    tint: "from-brand-400 to-brand-600",
    seoTitle: "E-commerce & B2B Ordering Portal Development",
    seoDescription:
      "Online stores, B2B wholesale ordering portals, product catalogues, customer-specific pricing and inventory integrations, built by WebBuzz for Canadian retailers, distributors and manufacturers.",
    brief: [
      "Selling online is no longer only about a shopping cart. Retailers need fast product pages that rank, and distributors and manufacturers need to let trade customers reorder on their own, at their own prices, without phoning the sales desk.",
      "We build both: consumer stores that turn search traffic into sales, and B2B portals that handle account pricing, purchase orders and repeat orders while staying in sync with inventory and accounting.",
    ],
    challenges: [
      "Trade customers who still order by phone, email or PDF order forms",
      "Customer-specific price lists and terms that off-the-shelf carts cannot handle",
      "Stock levels that differ between the website, the warehouse and the books",
      "Large catalogues that are slow, hard to search and invisible on Google",
    ],
    builds: [
      { title: "Online stores", body: "Fast, search-friendly stores on Shopify or a custom stack, with buying guides that capture high-intent searches." },
      { title: "B2B ordering portals", body: "Logged-in accounts with their own price lists, quick reorder, purchase order numbers and invoice terms." },
      { title: "Product catalogues", body: "Thousands of products with filters, specifications, downloads and fitment or compatibility search." },
      { title: "Inventory and ERP sync", body: "Stock, orders and customers kept in step with your warehouse, accounting or ERP system." },
      { title: "Quote-to-order workflows", body: "Customers request a quote, your team adjusts it, and the customer accepts and pays online." },
      { title: "AI shopping assistants", body: "Answers product, sizing, order status and returns questions around the clock." },
    ],
    features: ["Customer-specific pricing", "Bulk & quick reorder", "Purchase orders", "Net terms invoicing", "Stripe & Shopify Payments", "Multi-warehouse stock", "Product search & filters", "Sales tax / HST handling"],
    services: ["ecommerce", "web-app-development"],
    insights: ["ai-chatbot-for-online-stores", "inventory-management-web-app", "accept-payments-in-your-web-app", "integrate-your-web-app-with-quickbooks"],
    faqs: [
      { q: "Can different customers see different prices?", a: "Yes. B2B portals can show each account its own price list, discounts, minimum quantities and payment terms after they sign in." },
      { q: "Should we use Shopify or a custom build?", a: "Shopify is a great fit for most consumer stores. A custom build makes sense when B2B rules, complex pricing or deep integrations go beyond what apps can handle. We help you choose before you spend anything." },
      { q: "Can the store sync with our inventory system?", a: "Yes. We connect to inventory, accounting and ERP systems through their APIs so stock and orders stay consistent everywhere." },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare & Clinics",
    short: "Dental networks, clinic micro-sites, practitioner CMS, booking requests and intake forms.",
    icon: "health",
    tint: "from-ink-600 to-ink-800",
    seoTitle: "Healthcare & Clinic Websites, Portals and Apps",
    seoDescription:
      "Websites, appointment request systems, digital intake forms, patient portals and privacy-conscious AI for dental offices, medical clinics and health practitioners in Ontario.",
    brief: [
      "Dental offices, medical clinics, physiotherapists and other practitioners need to be easy to find, easy to book and careful with information. Front desks spend much of the day answering the same questions and re-typing paper forms.",
      "The right website and tools take that load off: patients find answers and request appointments online, intake happens before the visit, and personal health information is handled with the care Ontario's privacy rules expect.",
    ],
    challenges: [
      "Phones busy with routine questions about hours, insurance and services",
      "Paper intake forms that are re-typed into the practice system",
      "New patients who cannot easily find or book with a local clinic online",
      "Privacy obligations for personal health information",
    ],
    builds: [
      { title: "Clinic networks and micro-sites", body: "One system powering many clinic locations or focused treatment sites, each with its own pages and local search visibility, all managed centrally." },
      { title: "Practitioner CMS", body: "Content management built around how clinics work, so practitioners update services, conditions treated and team profiles themselves." },
      { title: "Appointment requests", body: "Online booking requests or real-time booking connected to your schedule, with reminders to reduce no-shows." },
      { title: "Digital intake forms", body: "Secure forms patients complete before their visit, delivered to the clinic without re-typing." },
      { title: "Patient portals", body: "Private areas for documents, instructions and messages, with access limited to the right people." },
      { title: "Front-desk AI", body: "Answers routine questions about hours, location, services and insurance, and never gives medical advice." },
    ],
    features: ["AODA-minded accessibility", "Online appointment requests", "Secure intake forms", "Reminders by SMS & email", "Role-based access", "Canadian data hosting options", "Audit logs", "Local SEO"],
    services: ["website-design", "web-app-development", "ai-automation"],
    insights: ["ai-for-dental-and-medical-clinics", "ai-chatbot-privacy-pipeda-canada", "aoda-accessibility-for-web-apps", "web-app-security-basics"],
    faqs: [
      { q: "Will an AI assistant give patients medical advice?", a: "No. We configure clinic assistants to answer administrative questions only, and to direct anything clinical to staff, or to 911 in an emergency." },
      { q: "How do you handle patient privacy?", a: "We collect only what is needed, restrict access by role, keep audit logs and discuss where data is stored. Your privacy obligations remain yours, so we recommend confirming requirements with your college or privacy advisor." },
      { q: "Can patients book online?", a: "Yes. Depending on your practice software, we either connect to its booking system or provide a request form that your front desk confirms." },
    ],
  },
  {
    slug: "home-automation",
    name: "Home Automation & Smart Home",
    short: "Websites, quoting tools, customer portals and service systems for smart home integrators.",
    icon: "home",
    tint: "from-brand-500 to-brand-700",
    seoTitle: "Web Apps & Websites for Home Automation Companies",
    seoDescription:
      "Websites, system configurators, customer portals, service ticketing and device dashboards for home automation, smart home, security and audio-visual integrators in Canada.",
    brief: [
      "Home automation, security and audio-visual integrators sell complex systems to homeowners who often do not know what is possible. After installation, they support those systems for years: firmware updates, service calls and questions about why the lights did something unexpected.",
      "Good software helps on both sides: a website and configurator that explain the options and generate qualified leads, and a support system that tracks every home's equipment, service history and maintenance plan.",
    ],
    challenges: [
      "Prospects who struggle to understand packages and pricing",
      "Proposals built by hand for every project",
      "No central record of the devices, settings and warranties in each home",
      "Support requests that arrive by text and personal phone numbers",
    ],
    builds: [
      { title: "System configurators", body: "Homeowners choose rooms and features (lighting, climate, security, audio) and get a ballpark estimate while you get a qualified lead." },
      { title: "Proposal generators", body: "Build professional proposals from your product catalogue and labour rates in minutes, not hours." },
      { title: "Customer portals", body: "Each customer sees their installed equipment, manuals, warranties, invoices and maintenance plan." },
      { title: "Service ticketing", body: "Support requests logged, prioritized and assigned to technicians with full device and visit history." },
      { title: "Device and monitoring dashboards", body: "Status data from connected systems brought together for your support team, where the platforms offer access." },
      { title: "Showcase websites", body: "Project galleries and service pages that show what a smart home looks and feels like." },
    ],
    features: ["Interactive configurator", "Proposal PDFs", "Equipment & warranty records", "Maintenance plans & renewals", "Technician scheduling", "Service history", "Recurring billing", "Customer messaging"],
    services: ["web-app-development", "website-design"],
    insights: ["online-quote-calculator", "client-portal-for-your-business", "real-time-web-apps", "custom-crm-vs-off-the-shelf"],
    faqs: [
      { q: "Can a configurator give customers a price?", a: "Yes. It can show a range or a starting price based on your rules, then pass the details to your team for an accurate proposal." },
      { q: "Can we track the equipment installed in each home?", a: "Yes. Each customer record can hold devices, serial numbers, firmware notes, warranties and every service visit." },
      { q: "Can we bill maintenance plans monthly?", a: "Yes. Recurring plans can be billed automatically through Stripe, with reminders before renewals." },
    ],
  },
  {
    slug: "pbx-telecom",
    name: "PBX & Telecom Support Systems",
    short: "Customer portals, ticketing, provisioning workflows and billing for phone system providers.",
    icon: "phone",
    tint: "from-ink-800 to-ink-950",
    seoTitle: "Software for PBX, VoIP & Telecom Providers",
    seoDescription:
      "Customer portals, support ticketing, provisioning workflows, number and extension management, and recurring billing systems for PBX, VoIP and telecom service providers.",
    brief: [
      "PBX, VoIP and telecom providers support businesses that depend on their phones every minute of the day. Behind the scenes there is a lot to manage: extensions, numbers, devices, porting requests, contracts, recurring billing and a steady flow of support tickets.",
      "Custom systems bring that work together. Customers handle routine changes themselves, technicians work from one ticket queue with full account history, and billing reflects exactly what each customer has.",
    ],
    challenges: [
      "Routine changes (new extension, voicemail reset, call forwarding) handled manually by staff",
      "Support history spread across email, phone notes and different tools",
      "Number porting and onboarding steps tracked in spreadsheets",
      "Recurring billing that does not match what is actually provisioned",
    ],
    builds: [
      { title: "Customer self-service portals", body: "Business customers view their services, request changes, download invoices and open tickets in one login." },
      { title: "Support ticketing", body: "A ticket system built around your accounts, sites and devices, with priorities, SLAs and escalation rules." },
      { title: "Onboarding and porting workflows", body: "Step-by-step tracking of new installs and number ports, so nothing stalls and customers get updates." },
      { title: "Provisioning tools", body: "Internal tools that connect to your PBX or platform APIs to reduce repetitive configuration work." },
      { title: "Recurring billing", body: "Contracts, plans and usage turned into accurate monthly invoices, synced to your accounting software." },
      { title: "AI first-line support", body: "An assistant that answers common how-to questions, gathers diagnostic details and opens a ticket for a technician." },
    ],
    features: ["Multi-site accounts", "Extension & number inventory", "SLA tracking", "Porting tracker", "Device inventory", "Usage & recurring billing", "Status updates by email & SMS", "API integrations"],
    services: ["web-app-development", "ai-automation"],
    insights: ["client-portal-for-your-business", "ai-chatbot-handoff-to-human", "integrate-your-web-app-with-quickbooks", "user-roles-and-permissions"],
    faqs: [
      { q: "Can the portal connect to our PBX platform?", a: "Often, yes. Many PBX and VoIP platforms offer APIs. We review what yours supports and automate the changes that are safe to automate, with approval steps for the rest." },
      { q: "Can customers manage their own extensions?", a: "Where your platform allows it, yes. Common changes can be made by customer admins, with everything logged so your team can see who changed what." },
      { q: "Can tickets be tied to specific sites and devices?", a: "Yes. Tickets link to the customer, site and equipment involved, so technicians see the full history before they call back." },
    ],
  },
  {
    slug: "fintech",
    name: "Fintech & Financial Apps",
    short: "Invoicing platforms, financial dashboards, client portals and secure payment workflows.",
    icon: "chart",
    tint: "from-brand-400 to-brand-600",
    seoTitle: "Fintech App Development: Invoicing, Payments & Portals",
    seoDescription:
      "Invoicing and bookkeeping platforms, financial dashboards, payment workflows, client document portals and secure web apps for fintech startups, accountants and financial firms in Canada.",
    brief: [
      "Financial software has to be right every time. Whether it is an invoicing platform, a dashboard for a lending business or a client portal for an accounting firm, users expect accurate numbers, clear audit trails and strong security.",
      "We build financial web apps with those expectations at the core: careful data models, permissions by role, logs of every change, and integrations with the payment and accounting systems your clients already use.",
    ],
    challenges: [
      "Spreadsheets that have become the system of record for money",
      "Multiple companies or entities that need separate books but one login",
      "Clients who send documents by email attachment",
      "Security, audit and privacy expectations from clients and partners",
    ],
    builds: [
      { title: "Invoicing and bookkeeping platforms", body: "Multi-company invoicing, expenses, reconciliation and reporting with exports for accountants." },
      { title: "Financial dashboards", body: "Cash flow, receivables, margins and KPIs pulled live from your systems into one view." },
      { title: "Payment workflows", body: "Online payments, subscriptions, deposits and payment plans built on Stripe, with webhooks kept in sync." },
      { title: "Client document portals", body: "Secure upload, e-signature and status tracking for accountants, bookkeepers and advisers." },
      { title: "SaaS products", body: "Multi-tenant financial products with subscription billing, onboarding and admin tools." },
      { title: "AI document processing", body: "Extract data from invoices, receipts and statements into your system, with human review." },
    ],
    features: ["Multi-company accounts", "Role-based permissions", "Audit logs", "Stripe payments & subscriptions", "QuickBooks & Xero sync", "PDF statements", "Two-factor sign-in", "Data exports"],
    services: ["web-app-development", "ai-automation"],
    insights: ["accept-payments-in-your-web-app", "integrate-your-web-app-with-quickbooks", "web-app-security-basics", "ai-document-and-invoice-processing"],
    faqs: [
      { q: "Do you store card numbers?", a: "No. Card details are handled by the payment processor (such as Stripe), which keeps them out of your app and greatly reduces your compliance burden." },
      { q: "Can one login manage several companies?", a: "Yes. Multi-company platforms keep each entity's data separate while letting authorized users switch between them." },
      { q: "How do you approach security for financial apps?", a: "Role-based access, encrypted connections, audit logs, careful handling of secrets, regular dependency updates and backups are standard. We also review the specific requirements your clients or partners expect." },
    ],
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
