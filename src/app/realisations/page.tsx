import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Chantiers",
  description: "Les types de chantiers que nous équipons : villas, hôtels, résidences meublées, salles de bain et cuisines.",
};

const gallery = [
  { src: "/images/maison-nuit.jpg", alt: "Villa moderne", label: "Villas", wide: true },
  { src: "/images/sdb-blanche.jpg", alt: "Salle de bain blanche avec baignoire", label: "Salles de bain", wide: false },
  { src: "/images/carrelage-noir.jpg", alt: "Salle de bain en grand carrelage anthracite", label: "Carrelage grand format", wide: false },
  { src: "/images/hotel-piscine.jpg", alt: "Hôtel avec piscine", label: "Hôtels et résidences", wide: true },
  { src: "/images/cuisine-bois.jpg", alt: "Cuisine en bois et marbre", label: "Cuisines", wide: false },
  { src: "/images/deco-bleu.jpg", alt: "Salon aux murs bleus avec luminaire et miroir rond", label: "Luminaires et miroirs", wide: false },
  { src: "/images/maison-bois.jpg", alt: "Maison contemporaine avec bardage en bois", label: "Portes et menuiseries", wide: true },
  { src: "/images/salon-beige.jpg", alt: "Salon aux tons beiges", label: "Décoration", wide: false },
];

export default function RealisationsPage() {
  return (
    <>
      <PageHero eyebrow="Chantiers" title="Les univers que nous équipons" image="/images/hotel-piscine.jpg">
        Photographies d'illustration.
      </PageHero>

      <section className="wrap mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3">
        {gallery.map((g, i) => (
          <Reveal key={g.src} delay={(i % 3) * 0.06} className={g.wide ? "lg:col-span-2" : ""}>
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-muted lg:aspect-auto lg:h-[26rem]">
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes={g.wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 border-b border-border pb-4 text-sm text-muted-foreground">
                {g.label}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </section>

      <CtaBand title="Un projet similaire ?">Décrivez-le nous.</CtaBand>
    </>
  );
}
