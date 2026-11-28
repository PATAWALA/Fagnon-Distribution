export const site = {
  name: "Fagnon Distribution",
  tagline: "Partenaire de vos projets BTP",
  description:
    "Matériaux de finition importés de Chine vers le Bénin : portes, carrelage, sanitaires et décoration. Sourcing, contrôle qualité et logistique jusqu'à votre chantier.",
  email: "fagnondistribution@gmail.com",
  phones: {
    benin: { label: "+229 97 75 53 85", tel: "+22997755385", wa: "22997755385" },
    chine: { label: "+86 132 6801 8526", tel: "+8613268018526", wa: "8613268018526" },
  },
} as const;

export function whatsappLink(message?: string, who: "benin" | "chine" = "benin") {
  const base = `https://wa.me/${site.phones[who].wa}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/sourcing", label: "Sourcing Chine" },
  { href: "/realisations", label: "Projets" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string | null;
  items: string[];
};

export const categories: Category[] = [
  {
    slug: "portes",
    name: "Portes",
    short: "Intérieures, d'entrée, sécurisées",
    description:
      "Portes d'intérieur, portes d'entrée et portes de chambre pour logements, hôtels et bureaux. Finitions bois, laquées ou métal.",
    image: null,
    items: ["Portes d'intérieur", "Portes d'entrée", "Portes de chambre d'hôtel", "Portes sécurisées"],
  },
  {
    slug: "carrelage",
    name: "Carrelage",
    short: "Sols et murs, grands formats",
    description:
      "Carrelage de sol et de mur en grands formats, effet pierre, marbre ou béton, pour tous types de chantiers.",
    image: "/images/carrelage-noir.jpg",
    items: ["Grands formats", "Effet marbre", "Effet pierre et béton", "Faïence murale"],
  },
  {
    slug: "sanitaires",
    name: "Sanitaires",
    short: "Salle de bain complète",
    description:
      "Lavabos, WC, baignoires, douches et robinetterie pour équiper salles de bain et sanitaires collectifs.",
    image: "/images/sanitaires.jpg",
    items: ["Lavabos et vasques", "WC", "Baignoires et douches", "Robinetterie"],
  },
  {
    slug: "decoration",
    name: "Décoration",
    short: "Luminaires, miroirs, accessoires",
    description:
      "Luminaires, miroirs, éléments décoratifs et accessoires d'ameublement pour donner du caractère à vos intérieurs.",
    image: "/images/deco-salon.jpg",
    items: ["Luminaires", "Miroirs", "Accessoires déco", "Ameublement"],
  },
];

export const projectTypes = [
  { name: "Villas et résidences", image: "/images/maison-nuit.jpg", detail: "Portes, carrelage, sanitaires" },
  { name: "Hôtels et résidences meublées", image: "/images/hotel-piscine.jpg", detail: "Équipement complet par lots" },
  { name: "Salles de bain", image: "/images/sdb-blanche.jpg", detail: "Sanitaires et carrelage assortis" },
  { name: "Cuisines et séjours", image: "/images/cuisine-bois.jpg", detail: "Finitions et décoration" },
];

export const sourcingSteps = [
  {
    title: "Vous décrivez votre besoin",
    text: "Produits, quantités, budget, délai. Un message WhatsApp ou le formulaire suffit.",
  },
  {
    title: "Nous trouvons et négocions",
    text: "Mise en relation directe avec des fournisseurs fiables et négociation des meilleurs prix.",
  },
  {
    title: "Nous vérifions la qualité",
    text: "Contrôle des produits en Chine avant l'expédition, sur place.",
  },
  {
    title: "Nous regroupons et expédions",
    text: "Regroupement de vos colis, constitution d'un pack, groupage possible pour certaines petites quantités.",
  },
  {
    title: "Nous suivons jusqu'à la livraison",
    text: "Suivi logistique jusqu'à votre arrivée au Bénin.",
  },
];
