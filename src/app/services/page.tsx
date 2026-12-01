import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Recherche de fournisseurs, achats accompagnés, expédition et dédouanement, solution « one stop » : cinq formules, de la mise en relation à la livraison clé en main.",
};

const services = [
  { titre: "Recherche de fournisseurs", texte: "Nous trouvons et vérifions les fournisseurs adaptés à votre projet." },
  { titre: "Achat accompagné", texte: "Vous commandez, nous suivons la fabrication et la qualité." },
  { titre: "Expédition et dédouanement", texte: "Transport jusqu'à votre ville, démarches comprises." },
  {
    titre: "Solution « one stop »",
    texte: "Nous prenons votre projet en fin de gros œuvre et couvrons toutes les finitions.",
  },
];

const formules = [
  {
    titre: "Tout pris en charge",
    texte:
      "Nous vous accompagnons en Chine pour tous les achats, réservons et chargeons le conteneur, gérons les démarches jusqu'au port, puis vous envoyons les documents pour récupérer votre conteneur à l'arrivée.",
  },
  {
    titre: "Achats accompagnés",
    texte:
      "Nous vous aidons à effectuer tous vos achats. Vous travaillez avec votre propre transitaire ou agence de shipping, qui gère le conteneur.",
  },
  {
    titre: "Mise en relation",
    texte: "Nous vous présentons les fournisseurs. Vous gérez vos achats et toute la procédure d'expédition vous-même.",
  },
  {
    titre: "Depuis l'Afrique, sans déplacement",
    texte:
      "Vous restez en Afrique et nous transmettez vos besoins à distance. Nous réalisons tous les achats et la production en Chine, puis vous envoyez votre propre conteneur pour récupérer votre marchandise.",
  },
  {
    titre: "Livraison clé en main",
    texte:
      "Vous nous donnez vos besoins et vos détails. Nous commandons tout, nous expédions le conteneur et vous n'avez rien à faire.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title="De la recherche du fournisseur à la livraison" image="/images/plans.jpg">
        Nous sommes sur place en Chine et vérifions la marchandise avant l'envoi en Afrique.
      </PageHero>

      <section className="wrap mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-4">
          <h2 className="display text-4xl sm:text-5xl">Nos services</h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-ink">
            {services.map((s) => (
              <li key={s.titre} className="grid gap-2 border-b border-border py-6 sm:grid-cols-5 sm:gap-8">
                <h3 className="display text-2xl sm:col-span-2">{s.titre}</h3>
                <p className="text-base leading-7 text-muted-foreground sm:col-span-3">{s.texte}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="wrap mt-24 grid gap-12 lg:mt-36 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-4">
          <h2 className="display text-4xl sm:text-5xl">Choisissez votre formule</h2>
          <div className="relative mt-10 hidden aspect-[4/5] lg:block">
            <Image
              src="/catalogue/sanitaires/salle-de-bain-1.jpg"
              alt="Salle de bain équipée"
              fill
              sizes="30vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <ul className="border-t border-ink">
            {formules.map((f) => (
              <li key={f.titre} className="border-b border-border py-7">
                <h3 className="display text-2xl sm:text-3xl">{f.titre}</h3>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{f.texte}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="wrap mt-24 lg:mt-36">
        <Reveal>
          <div className="flex flex-col gap-8 border-t border-ink pt-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="eyebrow">Accompagnement</p>
              <h2 className="display mt-4 text-4xl sm:text-5xl">Un projet à lancer ?</h2>
              <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
                Une orientation gratuite, ou un accompagnement personnalisé sur votre projet.
              </p>
            </div>
            <Link href="/contact#accompagnement" className="btn">
              Voir l'accompagnement
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
