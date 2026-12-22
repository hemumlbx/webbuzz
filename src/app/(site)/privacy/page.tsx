import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How WebBuzz Inc. collects, uses and protects your personal information.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <Legal title="Privacy Policy" updated="December 2026">
      <p>{SITE.legalName} (&ldquo;WebBuzz&rdquo;, &ldquo;we&rdquo;) respects your privacy and handles personal information in line with Canada&apos;s Personal Information Protection and Electronic Documents Act (PIPEDA).</p>
      <h2>What we collect</h2>
      <ul>
        <li>Information you send us through our contact form or by email: your name, email, phone number, company and project details.</li>
        <li>Basic, anonymous usage data (such as pages visited and device type) to help us improve this website.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use your information only to respond to your enquiry, provide our services, and keep in touch about your project. We never sell or rent your personal information.</p>
      <h2>Where it is stored</h2>
      <p>Enquiries are stored securely with our service providers (including Vercel and Convex), which may process data outside Canada under appropriate safeguards.</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete your personal information at any time through <a className="text-brand-600 underline" href="/contact">our contact form</a>.</p>
    </Legal>
  );
}
