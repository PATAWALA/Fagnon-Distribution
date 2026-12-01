import type { Metadata } from "next";
import { Suspense } from "react";
import { AccompagnementPlans } from "@/components/accompagnement-plans";
import { ExtLink } from "@/components/ext-link";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact et devis",
  description:
    "Demandez un devis, obtenez une orientation gratuite ou réservez un accompagnement personnalisé. Fagnon Distribution, Bénin et Chine.",
};

const lignes = [
  { label: "WhatsApp Bénin", value: site.phones.benin.label, href: whatsappLink("Bonjour Fagnon Distribution.", "benin") },
  { label: "WhatsApp Chine", value: site.phones.chine.label, href: whatsappLink("Bonjour Fagnon Distribution.", "chine") },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlez-nous de votre projet">
        Un devis, un conseil ou un accompagnement : tout commence ici.
      </PageHero>

      <section id="devis" className="wrap mt-16 scroll-mt-24 lg:mt-24">
        <h2 className="display text-3xl sm:text-4xl">Demander un devis</h2>
        <div className="mt-8 max-w-2xl">
          <Suspense>
            <QuoteForm />
          </Suspense>
        </div>
      </section>

      <AccompagnementPlans />

      <section className="wrap mt-24 lg:mt-36">
        <h2 className="display text-3xl sm:text-4xl">Nous joindre</h2>
        <ul className="mt-8 border-t border-ink">
          {lignes.map((l) => (
            <li key={l.label}>
              <ExtLink
                href={l.href}
                className="group flex flex-col gap-1 border-b border-border py-7 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="eyebrow">{l.label}</span>
                <span className="display break-all text-3xl transition-colors group-hover:text-primary sm:text-4xl">
                  {l.value}
                </span>
              </ExtLink>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
