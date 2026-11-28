import type { Metadata } from "next";
import { Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Demander un devis",
  description: "Décrivez votre projet de finition et recevez une proposition de Fagnon Distribution.",
};

const points = [
  { icon: Clock, title: "Moins de deux minutes", text: "Trois courtes étapes pour décrire votre besoin." },
  { icon: MessageCircle, title: "Réponse sur WhatsApp", text: "Nous revenons vers vous par message ou par appel." },
  { icon: ShieldCheck, title: "Sans engagement", text: "Vous comparez, vous décidez ensuite." },
];

export default function DevisPage() {
  return (
    <>
      <PageHero eyebrow="Devis" title="Parlez-nous de votre projet">
        Quelques informations suffisent pour que nous puissions vous proposer une solution adaptée.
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
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <QuoteForm />
      </section>
    </>
  );
}
