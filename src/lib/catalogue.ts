import { categories } from "@/lib/site";

export type Product = {
  slug: string;
  name: string;
  category: string;
  kind: string;
  /** Une seule phrase, courte. */
  blurb: string;
  /** Chemins sous /public ; la première image sert de vignette. */
  images: string[];
  /** Caractéristiques connues uniquement : ne rien inventer. */
  specs: [label: string, value: string][];
};

const portail = (
  slug: string,
  name: string,
  kind: "Portail battant" | "Portail coulissant",
  blurb: string,
): Product => ({
  slug,
  name,
  category: "portails",
  kind,
  blurb,
  images: [`/catalogue/portails/${slug}.jpg`],
  specs: [
    ["Type", kind],
    ["Matière", "Aluminium"],
  ],
});

const porte = (slug: string, name: string, blurb: string): Product => ({
  slug,
  name,
  category: "portes",
  kind: "Porte d'entrée",
  blurb,
  images: [`/catalogue/portes/${slug}.jpg`],
  specs: [["Usage", "Entrée de maison ou de bâtiment"]],
});

const sanitaire = (
  slug: string,
  name: string,
  kind: string,
  blurb: string,
  images: string[],
  specs: Product["specs"],
): Product => ({
  slug,
  name,
  category: "sanitaires",
  kind,
  blurb,
  images: images.map((i) => `/catalogue/sanitaires/${i}.jpg`),
  specs,
});

const luminaire = (slug: string, name: string, kind: string, blurb: string, images: string[]): Product => ({
  slug,
  name,
  category: "decoration",
  kind,
  blurb,
  images: images.map((i) => `/catalogue/decoration/${i}.jpg`),
  specs: [["Type", kind]],
});

export const products: Product[] = [
  // Portes
  porte("porte-pivotante-olive", "Porte pivotante olive", "Pivotante, vitrages latéraux, motif en relief."),
  porte("porte-bronze-vitrages", "Porte bronze à vitrages", "Finition bronze, deux vitrages latéraux."),
  porte("porte-double-sombre", "Porte double sombre", "Deux vantaux sombres, filets dorés."),
  porte("porte-bois-ajouree", "Porte bois ajourée", "Motif ajouré, ouverture pivotante."),
  porte("porte-cuivree-double", "Porte cuivrée double", "Deux vantaux cuivrés, médaillon central."),
  porte("porte-bois-tricolore", "Porte bois tricolore", "Trois teintes de bois, deux vantaux."),
  porte("porte-bois-clair", "Porte bois clair", "Bois clair, grandes poignées sculptées."),
  porte("porte-rouge-or", "Porte rouge et or", "Rouge profond, ornement doré."),
  porte("porte-bleu-nuit", "Porte bleu nuit", "Bleu nuit, médaillon en laiton."),
  porte("porte-marqueterie", "Porte marqueterie", "Panneaux de bois en marqueterie."),
  porte("porte-rouge-perforee", "Porte rouge perforée", "Panneau perforé, finition rouge."),
  porte("porte-noire-cercles", "Porte noire à cercles", "Noire, cercles gravés."),

  // Sanitaires
  sanitaire("wc-blanc", "WC blanc", "WC", "Cuvette blanche, abattant à fermeture douce.", ["wc-blanc"], [
    ["Type", "WC"],
    ["Couleur", "Blanc"],
  ]),
  sanitaire(
    "baignoire-travertin-rouge",
    "Baignoire travertin rouge",
    "Baignoire",
    "Baignoire ovale en pierre veinée rouge.",
    ["baignoire-rouge-1", "baignoire-rouge-2"],
    [
      ["Type", "Baignoire ovale"],
      ["Aspect", "Travertin rouge"],
    ],
  ),
  sanitaire(
    "baignoire-travertin-ovale",
    "Baignoire travertin ovale",
    "Baignoire",
    "Baignoire ovale en pierre claire veinée.",
    ["baignoire-beige-ovale"],
    [
      ["Type", "Baignoire ovale"],
      ["Aspect", "Travertin beige"],
    ],
  ),
  sanitaire(
    "baignoire-travertin-ronde",
    "Baignoire travertin ronde",
    "Baignoire",
    "Baignoire ronde en pierre claire veinée.",
    ["baignoire-beige-ronde"],
    [
      ["Type", "Baignoire ronde"],
      ["Aspect", "Travertin beige"],
    ],
  ),
  sanitaire(
    "baignoire-travertin-longue",
    "Baignoire travertin longue",
    "Baignoire",
    "Baignoire allongée aux bords droits.",
    ["baignoire-beige-longue"],
    [
      ["Type", "Baignoire allongée"],
      ["Aspect", "Travertin beige"],
    ],
  ),
  sanitaire(
    "baignoire-pierre-grise",
    "Baignoire pierre grise",
    "Baignoire",
    "Baignoire ovale en pierre grise.",
    ["baignoire-grise"],
    [
      ["Type", "Baignoire ovale"],
      ["Aspect", "Pierre grise"],
    ],
  ),
  sanitaire(
    "baignoire-marbre-noir",
    "Baignoire marbre noir",
    "Baignoire",
    "Baignoire noire veinée de blanc, vasque colonne assortie.",
    ["baignoire-noire"],
    [
      ["Type", "Baignoire ovale"],
      ["Aspect", "Marbre noir veiné"],
    ],
  ),
  sanitaire(
    "vasque-resine-blanche",
    "Vasque résine blanche",
    "Vasque",
    "Vasque blanche intégrée au plan.",
    ["vasque-resine-3", "vasque-resine-1", "vasque-resine-2"],
    [
      ["Type", "Vasque"],
      ["Couleur", "Blanc"],
    ],
  ),
  sanitaire(
    "plan-vasque-marbre-vert",
    "Plan vasque marbre vert",
    "Plan vasque",
    "Plan de toilette en marbre vert veiné, robinetterie murale noire.",
    ["plan-marbre-vert-1", "plan-marbre-vert-2", "plan-marbre-vert-3", "plan-marbre-vert-4", "plan-marbre-vert-5"],
    [
      ["Type", "Plan vasque"],
      ["Aspect", "Marbre vert veiné"],
    ],
  ),
  sanitaire(
    "plan-vasque-marbre-clair",
    "Plan vasque marbre clair",
    "Plan vasque",
    "Plan de toilette en marbre clair sur meuble blanc.",
    ["salle-de-bain-2"],
    [
      ["Type", "Plan vasque"],
      ["Aspect", "Marbre clair"],
    ],
  ),

  // Portails
  portail("portail-battant-cuivre", "Portail battant cuivré", "Portail battant", "Deux vantaux, motifs cuivrés."),
  portail("portail-battant-prune", "Portail battant prune", "Portail battant", "Deux vantaux prune, médaillons dorés."),
  portail("portail-battant-bleu", "Portail battant bleu", "Portail battant", "Vantaux bleu gris, découpe en cercle."),
  portail("portail-coulissant-lames", "Portail coulissant à lames", "Portail coulissant", "Lames horizontales."),
  portail("portail-coulissant-noir", "Portail coulissant noir", "Portail coulissant", "Panneau plein, poignées dorées."),
  portail("portail-coulissant-bandeau", "Portail coulissant à bandeau", "Portail coulissant", "Lames et bandeau clair."),
  portail("portail-lames-verticales", "Portail à lames verticales", "Portail battant", "Lames verticales, bleu nuit."),
  portail("portail-arche", "Portail à arche", "Portail battant", "Haut en arche, lames horizontales."),
  portail("portail-ouvrage", "Portail ouvragé", "Portail battant", "Motifs ajourés et ornements dorés."),
  portail("portail-fer-forge", "Portail forgé", "Portail battant", "Vantaux bruns, décor forgé."),

  // Décoration
  luminaire("suspension-fleur", "Suspension fleur", "Suspension", "Anneaux entrelacés, éclairage LED.", [
    "suspension-fleur-1",
    "suspension-fleur-2",
  ]),
  luminaire("suspension-lineaire", "Suspension linéaire", "Suspension", "Barre allongée, pour table ou îlot.", [
    "suspension-lineaire",
  ]),
  luminaire("suspension-anneau", "Suspension anneau", "Suspension", "Anneau lumineux unique.", ["suspension-anneau"]),
  luminaire("plafonnier-anneaux", "Plafonnier anneaux", "Plafonnier", "Anneaux superposés, fixation au plafond.", [
    "plafonnier-anneaux-1",
    "plafonnier-anneaux-2",
    "plafonnier-anneaux-3",
  ]),
  luminaire("suspensions-anneaux", "Suspensions anneaux", "Suspension", "Plusieurs anneaux à hauteurs variées.", [
    "suspensions-anneaux",
  ]),
  luminaire("suspension-ruban", "Suspension ruban", "Suspension", "Ruban lumineux en boucle.", ["suspension-ruban"]),
  luminaire("suspension-barre", "Suspension barre", "Suspension", "Barre fine, finition bois.", ["suspension-barre"]),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const productsOf = (category: string) => products.filter((p) => p.category === category);
