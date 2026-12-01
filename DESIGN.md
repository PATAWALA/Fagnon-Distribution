# DESIGN.md — Fagnon Distribution

## Philosophie

Le site doit sentir une vraie entreprise de négoce, calme et sûre d'elle. Il ne doit **jamais** ressembler à un
site généré par une IA ou à un gabarit. Chaque choix se justifie par la retenue : peu de mots, peu d'effets, beaucoup
d'air, de vraies photographies.

Ce que l'on cherche : le luxe discret d'une maison d'import qui n'a rien à prouver.
Ce que l'on évite : le « look SaaS » (dégradés, cartes arrondies, pastilles à icônes, flou de verre, ombres).

## Règles non négociables

1. **Aucun arrondi.** Boutons, images, champs, cartes : coins droits. (`border-radius: 0` est forcé dans
   `globals.css`.)
2. **Aucun dégradé, aucune ombre, aucun flou** (pas de `backdrop-blur`, pas de halo coloré).
3. **Pas de cartes.** On sépare par des filets fins (1 px) et par l'espace, pas par des boîtes.
4. **Pas de pastilles d'icônes.** Pas de « puce ronde + icône » devant les titres.
5. **Pas d'étapes numérotées 1-2-3**, pas de frises chronologiques, pas de listes de « piliers ».
6. **Pas d'éléments flottants** (bouton WhatsApp, barre d'onglets en pilule, popups). Seule exception, demandée par
   le client : la barre d'onglets mobile fixée en bas (voir Composants).
7. **Textes courts et factuels.** Aucune formule commerciale (« sans souci », « sur mesure », « leader »).
   Une idée par phrase. Ne rien affirmer que l'entreprise ne puisse prouver.

## Couleurs

| Rôle | Valeur | Usage |
| --- | --- | --- |
| Fond | `#f6f3ee` (ivoire) | Fond général |
| Encre | `#1c1b19` | Texte, boutons pleins, pied de page |
| Gris chaud | `#6b675f` | Texte secondaire |
| Filet | `#d8d3c8` | Séparations 1 px |
| Accent | `#9c1c22` (rouge de la marque, assourdi) | **Très rare** : lien actif, survol de titre |

Le rouge ne remplit jamais une surface. Les blocs sombres sont d'un noir chaud uni (pied de page uniquement).

## Typographie

- **Titres** : Cormorant Garamond (serif), graisse 500, grande taille, interlignage serré (`.display`).
- **Texte** : Manrope, 16 px, interlignage 1,75, couleur secondaire pour les paragraphes.
- **Étiquettes** : Manrope 11-12 px, capitales, espacement 0,16–0,18 em (`.eyebrow`).
- Une hiérarchie simple : un titre de page, des titres de section, du texte. Rien entre les deux.

## Composants

- **Bouton principal** (`.btn`) : fond encre, texte blanc, capitales espacées, rectangle. Au survol : fond transparent,
  texte encre.
- **Bouton secondaire** (`.btn-outline`) : contour encre 1 px, fond transparent.
- **Lien d'action** (`.link-arrow`) : capitales espacées, soulignement fin. Pas d'icône.
- **Champs** : rectangle à bordure fine sur fond clair, libellé en capitales au-dessus.
- **Barre d'onglets mobile** : fixée en bas, moins de 1024 px uniquement. Quatre entrées (Accueil, Catalogue, Services,
  Contact), icône au trait de 1,5 px au-dessus d'un libellé en capitales. Fond uni, filet supérieur 1 px,
  rectangulaire. Onglet actif : filet encre de 2 px en haut et texte encre. Aucune pilule, aucune animation.
- **Catalogue** : onglets de famille en texte souligné (jamais en pastilles), défilement horizontal sur mobile, collés
  sous l'en-tête. Grille de produits : 2 colonnes sur mobile, 3 puis 4. Chaque carte : photo 4:5, type en étiquette, nom
  en serif, bouton « En savoir plus » pleine largeur. La fiche produit : galerie, liste de caractéristiques en lignes
  à filets, « Demander un devis ». Ne lister que des caractéristiques connues.
- **En-tête** : fond uni, filet inférieur, navigation en capitales fines. Sur mobile : bouton « Menu » texte, liste en
  grand serif.
- **Images** : rectangles nets, jamais en pastille ni à coins arrondis. Survol : zoom très lent (≤ 3 %).

## Mise en page

- Conteneur `.wrap` (max 82 rem), grandes marges verticales (7 à 10 rem entre sections).
- Compositions éditoriales asymétriques sur 12 colonnes : texte étroit d'un côté, grande image de l'autre.
- Les listes sont des lignes séparées par des filets, pas des grilles de cartes.
- Mouvement : apparition douce uniquement (`Reveal`), désactivée si `prefers-reduced-motion`.

## Contenu et formulaires

- Pages : Accueil, Catalogue, Services, Chantiers, À propos, Contact (devis, accompagnement et coordonnées réunis). Rien d'autre tant que le contenu réel
  n'existe pas.
- **Formulaires courts** : le devis tient en cinq champs sur une seule page. Pas d'assistants en plusieurs étapes.
- Les photographies actuelles sont des images d'illustration. À remplacer par les vraies : produits, entrepôts en
  Chine, colis, fondateur sur le terrain. C'est le levier d'authenticité le plus important.

## Mode démonstration

`LIENS_ACTIFS` (dans `src/lib/site.ts`) vaut `false` : WhatsApp, téléphone, email et envoi du formulaire sont
désactivés, mais gardent leur apparence. Le pied de page l'indique. Passer à `true` au lancement, puis rebrancher
l'envoi du formulaire.

## Accessibilité

Contrastes AA, focus visible (contour encre 2 px), lien d'évitement, `aria-current` sur la navigation, cibles tactiles
d'au moins 44 px, mouvement réduit respecté.
