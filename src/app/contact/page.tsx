import type { Metadata } from "next";
import Link from "next/link";
import { ExtLink } from "@/components/ext-link";
import { PageHero } from "@/components/page-hero";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Fagnon Distribution (Bénin et Chine) par WhatsApp, téléphone ou email.",
};

const lignes = [
  { label: "WhatsApp Bénin", value: site.phones.benin.label, href: whatsappLink("Bonjour Fagnon Distribution.", "benin") },
  { label: "WhatsApp Chine", value: site.phones.chine.label, href: whatsappLink("Bonjour Fagnon Distribution.", "chine") },
  { label: "Téléphone", value: site.phones.benin.label, href: `tel:${site.phones.benin.tel}` },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Une question, un projet ?">
        Le plus rapide est WhatsApp. Nous avons un contact au Bénin et un contact en Chine.
      </PageHero>

      <section className="wrap mt-16 lg:mt-24">
        <ul className="border-t border-ink">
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
        <p className="mt-10 text-base text-muted-foreground">
          Besoin de conseils pour un projet ?{" "}
          <Link href="/accompagnement" className="link-arrow">
            Voir l'accompagnement
          </Link>
        </p>
      </section>
    </>
  );
}
