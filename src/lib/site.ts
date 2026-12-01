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
    "Import de matériaux de finition depuis la Chine vers l'Afrique : portes, portails, carrelage, sanitaires et décoration. Sourcing, contrôle qualité et suivi logistique jusqu'à destination.",
  rccm: "RB/COT/21 A 66580",
  founded: 2021,
  tiktok: "@fagnon.distribution",
  email: "contactfagnondistribution@gmail.com",
  phones: {
    benin: { label: "+229 59 68 30 03", tel: "+22959683003", wa: "22959683003" },
    chine: { label: "+86 132 6801 8526", tel: "+8613268018526", wa: "8613268018526" },
  },
} as const;

export function whatsappLink(message?: string, who: "benin" | "chine" = "benin") {
  const base = `https://wa.me/${site.phones[who].wa}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const nav = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Chantiers" },
  { href: "/a-propos", label: "À propos" },
] as const;

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  {
    slug: "portes",
    name: "Portes",
    short: "Entrée, intérieur",
    description: "Portes d'entrée et d'intérieur : finitions bois, cuivrées, laquées ou métalliques.",
    image: "/catalogue/portes/porte-bois-ajouree.jpg",
  },
  {
    slug: "carrelage",
    name: "Carrelage",
    short: "Sols et murs",
    description: "Carrelage de sol et de mur, grands formats inclus.",
    image: "/images/carrelage-noir.jpg",
  },
  {
    slug: "sanitaires",
    name: "Sanitaires",
    short: "Baignoires, WC, vasques",
    description: "Baignoires, WC, vasques et plans de toilette.",
    image: "/catalogue/sanitaires/baignoire-beige-ovale.jpg",
  },
  {
    slug: "portails",
    name: "Portails",
    short: "Battants, coulissants",
    description: "Portails battants et coulissants en aluminium.",
    image: "/catalogue/portails/portail-battant-prune.jpg",
  },
  {
    slug: "decoration",
    name: "Décoration",
    short: "Luminaires",
    description: "Luminaires et éléments décoratifs pour finir les intérieurs.",
    image: "/catalogue/decoration/suspension-anneau.jpg",
  },
];
