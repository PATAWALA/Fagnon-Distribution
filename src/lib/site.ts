export const site = {
  name: "Fagnon Distribution",
  tagline: "Partenaire de vos projets BTP",
  description:
    "Import de matériaux de finition depuis la Chine vers l'Afrique : portes, carrelage, sanitaires et décoration. Sourcing, contrôle qualité et suivi logistique jusqu'à destination en Afrique.",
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
  image: string;
  items: string[];
};

export const categories: Category[] = [
  {
    slug: "portes",
    name: "Portes",
    short: "Intérieures, d'entrée, sécurisées",
    description:
      "Portes d'intérieur, d'entrée et de chambre pour logements, hôtels et bureaux, en finition bois, laquée ou métallique.",
    image: "/images/maison-bois.jpg",
    items: ["Portes d'intérieur", "Portes d'entrée", "Portes de chambre d'hôtel", "Portes sécurisées"],
  },
  {
    slug: "carrelage",
    name: "Carrelage",
    short: "Sols et murs, grands formats",
    description:
      "Carrelage de sol et de mur en grands formats, en finitions effet marbre, pierre ou béton.",
    image: "/images/carrelage-noir.jpg",
    items: ["Grands formats", "Effet marbre", "Effet pierre et béton", "Faïence murale"],
  },
  {
    slug: "sanitaires",
    name: "Sanitaires",
    short: "Lavabos, WC, douches, robinetterie",
    description:
      "Lavabos, vasques, WC, baignoires, douches et robinetterie, pour les salles de bain de logements comme pour les sanitaires collectifs d'hôtels et de bureaux.",
    image: "/images/sanitaires.jpg",
    items: ["Lavabos et vasques", "WC", "Baignoires et douches", "Robinetterie"],
  },
  {
    slug: "decoration",
    name: "Décoration",
    short: "Luminaires, miroirs, accessoires",
    description:
      "Luminaires, miroirs, éléments décoratifs et accessoires d'ameublement pour finir les intérieurs.",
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
    text: "Produits, quantités, budget et délai. Un message WhatsApp ou le formulaire de devis suffit.",
  },
  {
    title: "Nous trouvons et négocions",
    text: "Mise en relation directe avec des fournisseurs et négociation des prix.",
  },
  {
    title: "Nous contrôlons la marchandise",
    text: "Vérification des produits sur place, en Chine, avant l'expédition.",
  },
  {
    title: "Nous regroupons et expédions",
    text: "Regroupement de vos colis en un seul envoi. Groupage possible pour certaines petites quantités.",
  },
  {
    title: "Nous suivons jusqu'à la livraison",
    text: "Suivi logistique jusqu'à l'arrivée de la marchandise en Afrique.",
  },
];
