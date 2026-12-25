# Palette au nombre d'or

Une couleur de base (hexa, rgba ou roue chromatique) donne trois couleurs, calculées en TSV/HSB :

| Couleur | Teinte    | Saturation | Luminosité |
| ------- | --------- | ---------- | ---------- |
| Accent  | − 137,5°  | inchangée  | 95 %       |
| Claire  | inchangée | × 0,382    | 81 %       |
| Sombre  | inchangée | inchangée  | × 0,382    |

L'indicateur de lisibilité utilise les contrastes WCAG 2 (4,5 pour les textes, 3 pour les gros titres). L'alerte de
confort visuel est une estimation maison : deux couleurs vives de teintes éloignées (OKLab) dont le contraste est inférieur à 3.

La note sur 10 compte 1 point par association lisible et 0,5 par association réservée aux gros titres, rapportés aux 4
associations lisibles possibles, puis retire 15 % par alerte de confort.

La page suit les études de regard de Nielsen Norman Group : l'essentiel dans les deux premiers écrans, des titres qui
annoncent leur contenu, les résultats en gras ([motifs de lecture](https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/),
[défilement](https://www.nngroup.com/articles/scrolling-and-attention/)).

« Améliorer ma couleur » cherche la couleur la plus proche qui obtient au moins 8 sur 10, en gardant la teinte et la
saturation avant la luminosité. Les palettes enregistrées et récentes restent dans le navigateur (`localStorage`), et
l'adresse `?color=7639B3` ouvre une palette.

La langue et le thème suivent le navigateur et le système. Un bouton permet de changer chacun d'eux, et celui du thème reste
visible pendant le défilement.

« Copier pour Tailwind » produit toutes les couleurs de shadcn/ui pour Tailwind v4, en clair et en sombre, sauf
`destructive`. `primary` est la principale, `secondary` la claire, `accent` l'accent et `foreground` la sombre. Les fonds,
les bordures et le texte du mode sombre sont des gris teintés avec la couleur principale. À coller à la fin du fichier CSS
global.

```bash
bun install
bun dev
```

`bun run build` produit le site statique dans `dist/`.

## Vérifications

| Commande            | Rôle                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------- |
| `bun run lint`      | Biome : règles de code et format (`bun run lint:fix` corrige)                         |
| `bun run typecheck` | TypeScript                                                                            |
| `bun run test`      | Vitest : calculs (`*.test.ts`) et app complète dans un faux navigateur (`*.test.tsx`) |
| `bun run test:e2e`  | Playwright : site construit, dans Chromium, Firefox, WebKit et un iPhone simulé       |

Avant le premier `test:e2e`, installez les navigateurs avec `bunx playwright install`. Attention, `bun test` sans `run`
lance le testeur de Bun, pas Vitest.

## Organisation du code

- `src/lib/` : les calculs, sans React ni affichage (couleurs, contraste, palette, lisibilité, suggestions, export
  Tailwind). Les tests sont à côté des fichiers testés.
- `src/hooks/` : l'état partagé avec le navigateur (copie, palettes enregistrées).
- `src/components/` : l'interface, un dossier par zone de la page (`picker`, `palette`, `readability`, `demos`).
- `messages/` : les textes en français et en anglais. [Paraglide](https://paraglidejs.com) en fait des fonctions typées
  dans `src/paraglide/`, un dossier généré par `bun install`, `bun dev` et `bun run build`. Après un changement de texte,
  `bun run i18n` le met à jour.
- `e2e/` : les tests de bout en bout.
- `.github/workflows/deploy.yml` : vérifie, teste, construit et déploie sur GitHub Pages.
