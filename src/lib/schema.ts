import { SITE } from "./site";

export const ORG_ID = `${SITE.url}/#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  logo: `${SITE.url}/icon.svg`,
  image: `${SITE.url}/opengraph-image`,
  description: SITE.description,
  foundingDate: String(SITE.founded),
  priceRange: "$$",
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: "ON", addressCountry: "CA" },
  areaServed: [...SITE.areas.filter((a) => a !== "the GTA").map((name) => ({ "@type": "City", name })), { "@type": "Country", name: "Canada" }],
  knowsAbout: ["Web application development", "Website design", "Search engine optimization", "AI automation", "E-commerce", "Next.js", "React", "Convex", "Vercel"],
  slogan: SITE.tagline,
  contactPoint: { "@type": "ContactPoint", contactType: "sales", url: `${SITE.url}/contact`, areaServed: "CA", availableLanguage: "English" },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.name,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-CA",
};

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}
