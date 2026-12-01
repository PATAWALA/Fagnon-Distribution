import type { Metadata } from "next";
import { ExtLink } from "@/components/ext-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accompagnement",
  description:
    "Orientation gratuite pour lancer un projet, ou accompagnement personnalisé et coaching, payants, directement avec le fondateur.",
};

const parcours = [
  {
    eyebrow: "Gratuit",
    titre: "Orientation",
    texte: "Vous voulez vous lancer et avez besoin de conseils : par où commencer, quels produits, quelle formule.",
    points: ["Un échange par WhatsApp", "Conseils de départ", "Aucun engagement"],
    cta: "Écrire sur WhatsApp",
    href: whatsappLink("Bonjour, je souhaite une orientation pour lancer mon projet."),
    plein: false,
  },
  {
    eyebrow: "Payant",
    titre: "Accompagnement personnalisé",
    texte: "Votre projet est lancé et vous voulez être suivi de près, ou vous souhaitez un coaching sur le domaine.",
    points: ["Paiement avant la prise de contact", "Rendez-vous réservé avec le fondateur", "Travail sur votre projet"],
    cta: "Réserver",
    href: whatsappLink("Bonjour, je souhaite réserver un accompagnement personnalisé."),
    plein: true,
  },
];

export default function AccompagnementPage() {
  return (
    <>
      <PageHero eyebrow="Accompagnement" title="Deux façons d'être guidé">
        Un conseil pour démarrer, ou un suivi complet de votre projet.
      </PageHero>

      <section className="wrap mt-16 lg:mt-24">
        <div className="grid border-t border-ink lg:grid-cols-2">
          {parcours.map((p, i) => (
            <Reveal
              key={p.titre}
              delay={i * 0.08}
              className={i === 0 ? "border-b border-border py-10 lg:border-b-0 lg:border-r lg:pr-14" : "py-10 lg:pl-14"}
            >
              <p className="eyebrow">{p.eyebrow}</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">{p.titre}</h2>
              <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">{p.texte}</p>
              <ul className="mt-8 border-t border-border">
                {p.points.map((pt) => (
                  <li key={pt} className="border-b border-border py-3.5 text-base">
                    {pt}
                  </li>
                ))}
              </ul>
              <ExtLink href={p.href} className={`${p.plein ? "btn" : "btn-outline"} mt-10`}>
                {p.cta}
              </ExtLink>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
