import type { Metadata } from "next";
import { ExtLink } from "@/components/ext-link";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accompagnement",
  description:
    "Orientation gratuite pour lancer un projet, ou accompagnement personnalisé payant : réservation, échange avec le fondateur, travail sur votre projet.",
};

/**
 * Tarif de l'accompagnement payant : à renseigner (ex. "50 000 FCFA").
 * Tant que la valeur est vide, la page affiche « Sur réservation ».
 */
const PRIX_ACCOMPAGNEMENT = "";

const formules = [
  {
    nom: "Orientation",
    prix: "Gratuit",
    unite: "Sans engagement",
    pour: "Vous voulez vous lancer et vous cherchez les bons repères.",
    inclus: [
      "Un échange par WhatsApp",
      "Choix des produits et de la formule",
      "Premiers conseils d'import",
      "Orientation vers le catalogue",
    ],
    cta: "Écrire sur WhatsApp",
    href: whatsappLink("Bonjour, je souhaite une orientation pour lancer mon projet."),
    principal: false,
  },
  {
    nom: "Accompagnement personnalisé",
    prix: PRIX_ACCOMPAGNEMENT || "Sur réservation",
    unite: "Payé avant la prise de contact",
    pour: "Votre projet est lancé, ou vous voulez un coaching sur le domaine.",
    inclus: [
      "Un rendez-vous réservé avec le fondateur",
      "Travail en direct sur votre projet",
      "Suivi personnalisé de bout en bout",
      "Coaching sur le domaine, si souhaité",
    ],
    cta: "Réserver mon accompagnement",
    href: whatsappLink("Bonjour, je souhaite réserver un accompagnement personnalisé."),
    principal: true,
  },
];

const deroule = [
  { titre: "Vous réservez", texte: "Vous choisissez la formule et réglez en ligne." },
  { titre: "Vous choisissez un créneau", texte: "Le rendez-vous est confirmé après le paiement." },
  { titre: "Nous travaillons ensemble", texte: "Appel en direct, sur votre projet." },
];

export default function AccompagnementPage() {
  return (
    <>
      <PageHero eyebrow="Accompagnement" title="Deux façons d'être guidé">
        Un conseil pour démarrer, ou un suivi complet de votre projet.
      </PageHero>

      <section className="wrap mt-16 lg:mt-24" aria-label="Formules">
        <div className="grid gap-px bg-border lg:grid-cols-2">
          {formules.map((f, i) => (
            <Reveal key={f.nom} delay={i * 0.08} className="bg-background">
              <article
                className={`flex h-full flex-col px-0 pb-10 pt-8 lg:px-10 ${
                  f.principal ? "border-t-2 border-ink" : "border-t border-ink/30"
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="eyebrow !text-ink">{f.nom}</h2>
                  {f.principal ? <span className="eyebrow">Sur mesure</span> : null}
                </div>

                <p className="display mt-8 text-6xl sm:text-7xl">{f.prix}</p>
                <p className="mt-2 text-sm text-muted-foreground">{f.unite}</p>

                <p className="mt-8 max-w-sm text-base leading-7">{f.pour}</p>

                <ul className="mt-8 border-t border-border">
                  {f.inclus.map((x) => (
                    <li key={x} className="flex gap-4 border-b border-border py-3.5 text-base">
                      <span aria-hidden="true" className="mt-[0.55rem] h-px w-4 shrink-0 bg-ink" />
                      {x}
                    </li>
                  ))}
                </ul>

                <ExtLink href={f.href} className={`${f.principal ? "btn" : "btn-outline"} mt-10 w-full sm:w-auto`}>
                  {f.cta}
                </ExtLink>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap mt-24 grid gap-10 lg:mt-36 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-4">
          <h2 className="display text-4xl sm:text-5xl">Comment ça se passe</h2>
          <p className="mt-4 text-base text-muted-foreground">Pour l'accompagnement personnalisé.</p>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-ink">
            {deroule.map((d) => (
              <li key={d.titre} className="grid gap-1 border-b border-border py-6 sm:grid-cols-5 sm:gap-8">
                <h3 className="display text-2xl sm:col-span-2">{d.titre}</h3>
                <p className="text-base leading-7 text-muted-foreground sm:col-span-3">{d.texte}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
