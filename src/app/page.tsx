import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { productsOf } from "@/lib/catalogue";
import { categories } from "@/lib/site";

const selection = categories.flatMap((c) => productsOf(c.slug).slice(0, 2));

const chantiers = [
  { src: "/images/hotel-piscine.jpg", alt: "Hôtel avec piscine", label: "Hôtels et résidences" },
  { src: "/images/sdb-blanche.jpg", alt: "Salle de bain blanche avec baignoire", label: "Salles de bain" },
  { src: "/images/cuisine-bois.jpg", alt: "Cuisine en bois et marbre", label: "Cuisines" },
];

export default function HomePage() {
  return (
    <>
      {/* Ouverture */}
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-end overflow-hidden bg-ink">
        <Image
          src="/images/maison-nuit.jpg"
          alt="Villa moderne éclairée au crépuscule"
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-ink/45" aria-hidden="true" />
        <div className="wrap pb-14 pt-32 text-white lg:pb-20">
          <p className="eyebrow !text-white/75">Chine — Afrique</p>
          <h1 className="display mt-6 max-w-4xl text-5xl sm:text-6xl lg:text-[5.5rem]">
            Les matériaux de finition de vos chantiers, importés de Chine.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-white/85">
            Portes, portails, carrelage, sanitaires et décoration, contrôlés sur place avant l'expédition.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact#devis" className="btn-light">
              Demander un devis
            </Link>
            <Link href="/catalogue" className="btn-ghost">
              Le catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* Gamme : quatre panneaux pleine largeur */}
      <section aria-label="La gamme">
        <ul className="grid grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => (
            <li key={c.slug} className="last:col-span-2 lg:last:col-span-1">
              <Link
                href={`/catalogue/${c.slug}`}
                className="group relative isolate flex h-[16rem] items-end overflow-hidden bg-ink sm:h-[24rem] lg:h-[34rem]"
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 20vw, 50vw"
                  className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 -z-10 bg-ink/35 transition-colors duration-500 group-hover:bg-ink/15"
                  aria-hidden="true"
                />
                <div className="p-4 text-white sm:p-7">
                  <h2 className="display text-3xl sm:text-4xl">{c.name}</h2>
                  <p className="mt-2 text-sm text-white/85">{c.short}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Catalogue */}
      <section className="wrap mt-28 lg:mt-40">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-ink pb-6">
            <h2 className="display text-4xl sm:text-5xl">Le catalogue</h2>
            <Link href="/catalogue" className="link-arrow shrink-0">
              Tout voir
            </Link>
          </div>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {selection.slice(0, 8).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </ul>
      </section>

      {/* Services */}
      <section className="wrap mt-28 grid gap-12 lg:mt-40 lg:grid-cols-12 lg:items-center lg:gap-20">
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/3]">
            <Image
              src="/images/plans.jpg"
              alt="Plans d'architecte étudiés sur une table"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8">
          <p className="eyebrow">Services</p>
          <h2 className="display mt-5 text-4xl sm:text-5xl">Un agent sur place, en Chine</h2>
          <p className="mt-7 text-base leading-7 text-muted-foreground">
            Vous achetez déjà sur des sites chinois ? Nous vérifions la marchandise avant l'envoi, regroupons vos colis
            et suivons le transport.
          </p>
          <Link href="/services" className="link-arrow mt-9">
            Les services et formules
          </Link>
        </Reveal>
      </section>

      {/* Chantiers */}
      <section className="wrap mt-28 lg:mt-40">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-ink pb-6">
            <h2 className="display text-4xl sm:text-5xl">Chantiers équipés</h2>
            <Link href="/realisations" className="link-arrow shrink-0">
              Voir les univers
            </Link>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {chantiers.map((p, i) => (
            <Reveal key={p.src} delay={i * 0.08}>
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 640px) 32vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4 text-sm text-muted-foreground">{p.label}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
