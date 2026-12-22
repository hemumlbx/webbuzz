import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use", description: "Terms of use for the WebBuzz Inc. website.", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <Legal title="Terms of Use" updated="December 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Website content</h2>
      <p>The content on this website is provided for general information. While we work to keep it accurate and current, it does not form an offer or contract. Project scope, pricing and terms are set out in a written proposal or service agreement.</p>
      <h2>Intellectual property</h2>
      <p>The WebBuzz name, logo and website content belong to {SITE.legalName} and may not be reused without permission. Client project names are shown with permission and remain the property of their owners.</p>
      <h2>Liability</h2>
      <p>This website is provided &ldquo;as is&rdquo;. To the extent permitted by law, WebBuzz is not liable for any loss arising from use of this website.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there.</p>
      <h2>Contact</h2>
      <p>Questions? Reach us through <a className="text-brand-600 underline" href="/contact">our contact form</a>.</p>
    </Legal>
  );
}
