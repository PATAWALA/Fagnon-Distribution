/**
 * Version de démonstration : tant que ce drapeau vaut `false`, aucun lien externe
 * (WhatsApp, téléphone, email) ni aucun envoi de formulaire ne fonctionne.
 * Passer à `true` au lancement pour tout réactiver.
 */
export const LIENS_ACTIFS = false;

export const site = {
  name: "Fagnon Distribution",
  tagline: "Partenaire de vos projets BTP",
  description:
    "Import de matériaux de finition depuis la Chine vers l'Afrique : portes, carrelage, sanitaires et décoration. Sourcing, contrôle qualité et suivi logistique jusqu'à destination.",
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
  { href: "/produits", label: "Produits" },
  { href: "/sourcing", label: "Sourcing" },
  { href: "/realisations", label: "Chantiers" },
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
    short: "Intérieures, d'entrée, de chambre",
    description:
      "Portes d'intérieur, d'entrée et de chambre pour logements, hôtels et bureaux, en finition bois, laquée ou métallique.",
    image: "/images/maison-bois.jpg",
    items: ["Portes d'intérieur", "Portes d'entrée", "Portes de chambre d'hôtel", "Portes sécurisées"],
  },
  {
    slug: "carrelage",
    name: "Carrelage",
    short: "Sols et murs, grands formats",
    description: "Carrelage de sol et de mur en grands formats, en finitions effet marbre, pierre ou béton.",
    image: "/images/carrelage-noir.jpg",
    items: ["Grands formats", "Effet marbre", "Effet pierre et béton", "Faïence murale"],
  },
  {
    slug: "sanitaires",
    name: "Sanitaires",
    short: "Lavabos, WC, douches, robinetterie",
    description:
      "Lavabos, vasques, WC, baignoires, douches et robinetterie, pour les salles de bain comme pour les sanitaires collectifs d'hôtels et de bureaux.",
    image: "/images/sanitaires.jpg",
    items: ["Lavabos et vasques", "WC", "Baignoires et douches", "Robinetterie"],
  },
  {
    slug: "decoration",
    name: "Décoration",
    short: "Luminaires, miroirs, accessoires",
    description: "Luminaires, miroirs, éléments décoratifs et accessoires d'ameublement pour finir les intérieurs.",
    image: "/images/deco-salon.jpg",
    items: ["Luminaires", "Miroirs", "Accessoires", "Ameublement"],
  },
];
