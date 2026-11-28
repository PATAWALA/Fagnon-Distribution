import type { Metadata } from "next";
import { Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Décrivez votre projet de finition et recevez une proposition de Fagnon Distribution.",
};

const points = [
  { icon: Clock, title: "Trois étapes courtes", text: "Votre besoin, les détails, puis vos coordonnées." },
  { icon: MessageCircle, title: "Envoi par WhatsApp", text: "À la fin, la demande s'ouvre dans WhatsApp, prête à être envoyée. Nous répondons par message ou par appel." },
  { icon: ShieldCheck, title: "Sans engagement", text: "Le devis ne vous engage à rien." },
];

export default function DevisPage() {
  return (
    <>
      <PageHero eyebrow="Devis" title="Parlez-nous de votre projet">
        Indiquez les produits, les quantités et le délai. Nous vous répondons avec un chiffrage.
      </PageHero>
      <section className="mx-auto mt-12 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-8">
        <ul className="space-y-6 lg:pt-4">
          {points.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold">{title}</p>
                <p className="mt-1 text-base leading-7 text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <QuoteForm />
      </section>
    </>
  );
}
