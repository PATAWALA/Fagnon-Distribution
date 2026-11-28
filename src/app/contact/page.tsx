import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez Fagnon Distribution (Bénin et Chine) par WhatsApp, téléphone ou email.",
};

export default function ContactPage() {
  const cards = [
    {
      icon: MessageCircle,
      title: "WhatsApp Bénin",
      value: site.phones.benin.label,
      href: whatsappLink("Bonjour Fagnon Distribution.", "benin"),
      cta: "Écrire",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Chine",
      value: site.phones.chine.label,
      href: whatsappLink("Bonjour Fagnon Distribution.", "chine"),
      cta: "Écrire",
    },
    {
      icon: Phone,
      title: "Appeler (Bénin)",
      value: site.phones.benin.label,
      href: `tel:${site.phones.benin.tel}`,
      cta: "Appeler",
    },
    {
      icon: Mail,
      title: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      cta: "Envoyer",
    },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Une question, un projet ?">
        Le moyen le plus rapide est WhatsApp. Nous avons un contact au Bénin et un contact en Chine.
      </PageHero>
      <section className="mx-auto mt-12 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
        {cards.map(({ icon: Icon, title, value, href, cta }) => (
          <a
            key={title}
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex items-center gap-5 rounded-[1.75rem] border border-border bg-card p-6 transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-muted-foreground">{title}</span>
              <span className="block break-all text-lg font-extrabold">{value}</span>
            </span>
            <span className="text-[15px] font-bold text-primary">{cta}</span>
          </a>
        ))}
      </section>
    </>
  );
}
