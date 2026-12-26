/** A starter article bundled with the site; imported once from /admin. */
export type StarterInsight = {
  slug: string;
  title: string;
  seoTitle: string;
  summary: string;
  category: "AI for small business" | "Web apps" | "Future of tech";
  takeaways: string[];
  /** Markdown, starting at ## headings (the page renders the title). */
  body: string;
  faqs: { q: string; a: string }[];
  service: "ai-automation" | "web-app-development" | "website-design" | "seo" | "ecommerce" | "hosting-maintenance";
};
