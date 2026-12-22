import { SawBlade } from "@/components/Logo";
import { SiteChrome } from "@/components/SiteChrome";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <SiteChrome>
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <SawBlade className="size-24 animate-spin-slow text-brand-500" />
      <h1 className="mt-8 font-display text-4xl font-extrabold text-ink-950">Page not found</h1>
      <p className="mt-3 max-w-md text-ink-600">This page may have moved when we rebuilt our website. Try one of these instead.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/">Home</Button>
        <Button href="/services" variant="secondary">Services</Button>
        <Button href="/contact" variant="secondary">Contact</Button>
      </div>
    </section>
    </SiteChrome>
  );
}
