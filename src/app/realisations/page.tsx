import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Projets",
  description: "Les types de projets que nous équipons : villas, hôtels, résidences meublées, salles de bain et cuisines.",
};

const gallery = [
  { src: "/images/maison-nuit.jpg", alt: "Villa moderne", label: "Villas modernes", wide: true },
  { src: "/images/sdb-blanche.jpg", alt: "Salle de bain blanche avec baignoire", label: "Salles de bain", wide: false },
  { src: "/images/carrelage-noir.jpg", alt: "Salle de bain en grand carrelage anthracite", label: "Carrelage grand format", wide: false },
  { src: "/images/hotel-piscine.jpg", alt: "Hôtel avec piscine", label: "Hôtels et résidences", wide: true },
  { src: "/images/cuisine-bois.jpg", alt: "Cuisine en bois et marbre", label: "Cuisines", wide: false },
  { src: "/images/salon-beige.jpg", alt: "Salon aux tons beiges", label: "Décoration d'intérieur", wide: false },
  { src: "/images/deco-bleu.jpg", alt: "Salon aux murs bleus avec luminaire et miroir rond", label: "Luminaires et miroirs", wide: false },
  { src: "/images/maison-bois.jpg", alt: "Maison contemporaine avec bardage en bois et grande porte vitrée", label: "Portes et menuiseries", wide: true },
  { src: "/images/sanitaires.jpg", alt: "Salle d'eau avec lavabo sur colonne et WC", label: "Sanitaires", wide: false },
];

export default function RealisationsPage() {
  return (
    <>
      <PageHero eyebrow="Projets" title="Les univers que nous équipons">
        Les types de chantiers pour lesquels nous fournissons des matériaux de finition. Les images sont des photos
        d'illustration, pas des réalisations livrées par Fagnon.
      </PageHero>

      <section className="mx-auto mt-12 grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {gallery.map((g, i) => (
          <Reveal key={g.src} delay={(i % 3) * 0.05} className={g.wide ? "lg:col-span-2" : ""}>
            <figure className="group relative h-72 overflow-hidden rounded-[1.75rem] sm:h-80 lg:h-96">
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes={g.wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <figcaption className="absolute bottom-0 p-6 text-lg font-extrabold text-white">{g.label}</figcaption>
            </figure>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-muted p-8 sm:flex-row sm:items-center sm:p-12">
          <h2 className="max-w-lg text-2xl font-extrabold tracking-tight sm:text-3xl">
            Un projet similaire ? Décrivez-le nous.
          </h2>
          <Link
            href="/devis"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Demander un devis <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
