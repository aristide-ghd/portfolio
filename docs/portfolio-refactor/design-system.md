# Design System — Portfolio Aristide GBOHAÏDA

**Date :** 2 décembre 2026
**Étape :** 2 — Design system et direction artistique
**Statut :** Implémenté — En attente de validation

---

## 1. Concept

**Modern Editorial + Engineering Portfolio**

- Rigueur d'un profil d'ingénierie logicielle.
- Présentation éditoriale, hiérarchie claire, espacements généreux.
- Esthétique moderne, sobre et distinctive.
- Accent utilisé avec parcimonie.
- Animations courtes et désactivables (`prefers-reduced-motion`).

---

## 2. Source des tokens

- **Fichier unique de vérité :** `app/globals.css`.
- `styles/globals.css` est un **ancien doublon non importé**. Il n'a pas été supprimé pour éviter une action destructive sans accord explicite ; à supprimer lors d'un nettoyage validé.
- Les tokens shadcn/ui existants (`--background`, `--primary`, etc.) sont **conservés** pour ne pas casser les composants actuels.
- De nouveaux tokens sémantiques ont été ajoutés (`--surface`, `--surface-2`, `--border-strong`, `--primary-subtle`, `--success`, `--warning`).

---

## 3. Palette

| Token | Rôle | Clair | Sombre |
|:--|:--|:--|:--|
| `--background` | Fond de page | Ivoire très clair | Bleu nuit |
| `--foreground` | Texte principal | Presque noir bleuté | Blanc cassé |
| `--surface` | Surface (cartes) | Blanc | Bleu nuit élevé |
| `--surface-2` | Surface secondaire | Gris bleuté clair | Gris bleuté sombre |
| `--muted` | Surface discrète | Gris très clair | Gris bleuté |
| `--muted-foreground` | Texte secondaire | Gris moyen | Gris clair |
| `--primary` | Accent | Émeraude/turquoise soutenu | Émeraude/turquoise lumineux |
| `--accent` | Survol discret | Teinte turquoise claire | Teinte turquoise sombre |
| `--border` | Bordure | Gris clair | Gris bleuté |
| `--border-strong` | Bordure marquée | Gris moyen | Gris plus clair |
| `--destructive` | Erreur | Rouge | Rouge |
| `--success` | Succès | Vert | Vert |
| `--warning` | Avertissement | Ambre | Ambre |

Valeurs exprimées en **OKLCH** pour la cohérence perceptuelle et les contrastes.

### Contraste
Objectif **WCAG 2.2 AA**. Les paires texte/fond principales sont prévues pour rester lisibles dans les deux thèmes. La vérification automatisée complète est planifiée à l'**Étape 9** (accessibilité).

---

## 4. Typographie

- **Sans-serif :** Inter (`font-sans`).
- **Monospace :** Geist Mono (`font-mono`) — étiquettes, métadonnées, badges techniques.

| Token | Taille | Hauteur de ligne | Usage |
|:--|:--|:--|:--|
| `text-display` | 3.5rem | 1.05 | Titres hero exceptionnels |
| `text-h1` | 2.5rem | 1.1 | H1 de page |
| `text-h2` | 2rem | 1.15 | Titres de section |
| `text-h3` | 1.5rem | 1.25 | Sous-sections |
| `text-h4` | 1.25rem | 1.35 | Titres de cartes |
| `text-body-lg` | 1.125rem | 1.6 | Introductions |
| `text-body` | 1rem | 1.6 | Texte courant |
| `text-small` | 0.875rem | 1.5 | Métadonnées |
| `text-caption` | 0.75rem | 1.4 | Légendes |
| `text-eyebrow` | 0.75rem | 1.4 | Étiquettes mono majuscules |

L'étiquette de section utilise la classe `.eyebrow`.

---

## 5. Espacements et conteneurs

- Échelle d'espacement : **Tailwind** (pas de 0,25rem).
- Conteneur principal : `max-w-6xl` via `.container-page` et le composant `Container` (`size="sm|md|lg|xl|full"`).
- Padding horizontal : `1rem` → `1.5rem` (≥640px) → `2rem` (≥1024px).
- Espacement vertical des sections : `py-20 sm:py-24 lg:py-28`.

---

## 6. Rayons, ombres, transitions

- **Rayons :** `--radius` = 0.5rem ; `rounded-sm/md/lg/xl/2xl` dérivés.
- **Ombres :** `shadow-soft` (par défaut des cartes), `shadow-glow` (accent ponctuel), plus l'échelle Tailwind.
- **Transitions :** `transition-colors`, `transition-all` avec durées courtes (150–300 ms) ; animations au scroll limitées.
- **Mouvement réduit :** respect de `prefers-reduced-motion` (animations et transitions neutralisées, scroll instantané).

---

## 7. États interactifs

- **Hover :** changement de couleur / bordure, pas de transformation brusque.
- **Focus :** `outline` 2px sur `--ring`, offset 2px, visible au clavier.
- **Active :** hérité des variantes de boutons.
- **Disabled :** opacité 50 %, `pointer-events-none`.
- **Loading :** icône `Loader2` animée dans le bouton.
- **Erreur :** `aria-invalid` + bordure/anneau `--destructive` + message `role="alert"`.

---

## 8. Composants fondamentaux

| Composant | Fichier | Rôle |
|:--|:--|:--|
| `Container` | `components/ui/container.tsx` | Largeur max + padding responsive |
| `Section` / `SectionHeader` | `components/ui/section.tsx` | Rythme vertical + en-tête éditorial |
| `Card` (+ sous-composants) | `components/ui/card.tsx` | Surface de contenu |
| `Button` / `Badge` / `Input` / `Label` / `Textarea` | `components/ui/*` | Primitives shadcn existantes |
| `Separator` | `components/ui/separator.tsx` | Séparateur accessible (Radix) |
| `TechBadge` | `components/ui/tech-badge.tsx` | Badge technologique mono |
| `Link` | `components/ui/link.tsx` | Lien textuel avec variantes |
| `Navbar` / `Footer` | `components/*` | Existants, à refondre aux étapes 3 et 8 |

---

## 9. Prévisualisation

- Route interne : **`/design-system`**.
- Non indexée (`robots: index: false, follow: false`).
- Affiche : palette, typographie, boutons/liens, badges, cartes, formulaires et états, rayons, ombres, espacements, séparateurs.
- Un bouton permet de basculer clair/sombre pour vérifier les deux thèmes.

---

## 10. Règles d'usage

- Utiliser les tokens (`bg-background`, `text-muted-foreground`, `border-border`…) plutôt que des couleurs arbitraires.
- Un seul accent : `--primary`, avec parcimonie.
- Pas de dégradés multicolores ni de glassmorphism généralisé.
- Pas de pourcentages ni de barres de progression arbitraires.
- Réutiliser les composants plutôt que dupliquer les styles.
- Toute nouvelle valeur de couleur doit passer par un token.

---

## 11. Limites et suites

- La refonte visuelle des sections (Hero, About, Skills, Projects, Experience, Contact) n'est **pas** incluse dans cette étape.
- La palette est appliquée globalement via les tokens : les sections existantes en héritent automatiquement.
- Vérification contrastes automatisée, responsive et accessibilité complète : **Étape 9**.
- Nettoyage des dépendances inutilisées et du doublon CSS : à planifier avec accord.
