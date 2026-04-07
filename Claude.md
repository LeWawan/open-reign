# Open Reign - Documentation Contexte Claude

## Vue d'ensemble du projet

**Open Reign** est un jeu de survie post-apocalyptique en France (2035) de type "swipe card" (inspiré de Reigns). Le joueur prend des décisions en swipant des cartes à gauche ou à droite pour gérer 4 jauges de ressources et survivre le plus longtemps possible.

### Technologies
- **Language**: TypeScript 6.0.2 (mode strict complet)
- **Framework**: Vue 3 avec Composition API (`<script setup>`)
- **Build Tool**: Vite 8
- **State Management**: Pinia
- **Styling**: Tailwind CSS v4 + CSS custom
- **Tests**: Vitest (unit) + Cypress (E2E)
- **PWA**: vite-plugin-pwa configuré
- **Package Manager**: pnpm

---

## Architecture du Projet

```
open-reign/
├── src/
│   ├── App.vue                    # Point d'entrée, gère les 3 écrans
│   ├── main.ts                    # Bootstrap Vue + Pinia (TypeScript)
│   ├── style.css                  # Variables CSS + Tailwind imports
│   ├── vite-env.d.ts              # Types pour Vite (imports .md, .vue)
│   ├── types/
│   │   └── index.ts               # Types et interfaces globaux
│   ├── components/
│   │   ├── TitleScreen.vue        # Écran titre avec animations
│   │   ├── GameScreen.vue         # Écran de jeu principal
│   │   ├── GameOverScreen.vue     # Écran de fin de partie
│   │   ├── SwipeCard.vue          # Carte swipable avec interactions
│   │   └── GaugeBar.vue           # Barre de jauge avec preview
│   ├── composables/               # Composables TypeScript réutilisables
│   │   ├── index.ts               # Barrel export
│   │   ├── useGamePhase.ts        # Logique des phases de jeu
│   │   ├── useLocalStorage.ts     # Sauvegarde typée et validée
│   │   ├── useCardFiltering.ts    # Filtrage et tirage de cartes
│   │   ├── useAnimations.ts       # Animations (flash, bounce, vibration)
│   │   └── useSwipe.ts            # Logique swipe (touch/mouse/keyboard)
│   ├── stores/
│   │   └── gameStore.ts           # Store Pinia (TypeScript strict)
│   ├── data/
│   │   ├── asciiArt.ts            # ASCII art pour les cartes
│   │   ├── scenarioParser.ts      # Parser de frontmatter YAML typé
│   │   └── scenarios/
│   │       ├── early.md           # Scénarios phase précoce (tours 0-14)
│   │       ├── mid.md             # Scénarios phase moyenne (15-34)
│   │       ├── late.md            # Scénarios phase tardive (35+)
│   │       └── gameover.md        # Messages de game over par jauge
│   └── views/                     # (Réservé pour future migration Vue Router)
├── tests/
│   ├── gameStore.test.js          # Tests du store principal
│   ├── gameStore.advanced.test.js # Tests avancés (save/load)
│   ├── scenarioParser.test.js     # Tests du parser
│   ├── scenarios.validation.test.js # Validation des scénarios
│   ├── asciiArt.test.js           # Tests ASCII art
│   └── components/                # Tests composants
├── cypress/
│   ├── e2e/                       # Tests E2E
│   └── support/
├── public/
├── dist/                          # Build de production
├── tsconfig.json                  # Configuration TypeScript (strict mode)
├── tsconfig.node.json             # Config TS pour les fichiers de config
├── package.json
├── vite.config.ts                 # Configuration Vite (TypeScript)
├── cypress.config.ts              # Configuration Cypress (TypeScript)
└── index.html
```

---

## Concepts Clés

### 1. Game Store (gameStore.ts)

Le cœur du jeu en TypeScript strict. Gère:
- **État du jeu**: `screen` (title/game/gameover), `location`, `turn`, `survivors`
- **4 Jauges**: supplies, resources, discretion, wellbeing (0-100)
- **Cartes**: `allCards`, `currentCard`, `usedCardIds`
- **Système de phases**: early (0-14), mid (15-34), late (35+), gameover
- **Sauvegarde**: localStorage avec clé `open-reign-save`

**Utilise les composables:**
- `useGamePhase()` pour calculer la phase actuelle
- `useLocalStorage()` pour la sauvegarde typée et validée
- `useCardFiltering()` pour le tirage de cartes

#### Actions principales:
- `startGame()`: Initialise une nouvelle partie
- `drawCard()`: Tire une carte éligible selon phase/conditions/poids
- `choose(direction)`: Applique les effets d'un choix (left/right)
- `saveGame()` / `loadGame()`: Persistance localStorage
- `showPreview(direction)`: Affiche preview des effets avant swipe

### 2. Format des Cartes (Markdown + Frontmatter)

Les scénarios sont stockés en Markdown avec frontmatter YAML:

```markdown
---
id: early_barricades
character: Henri
art: barricade
phase: early
conditions:
  minSurvivors: 2
  maxSurvivors: 10
  minTurn: 5
weight: 2
---

Henri, ancien ouvrier, examine les alentours...

> **left**: Construire les barricades
> resources: -10
> discretion: -5
> wellbeing: +10

> **right**: Reporter à plus tard
> wellbeing: -5
> resources: +5

===
```

Les cartes sont séparées par `===` dans un même fichier.

**Propriétés des choix**:
- `text`: Texte affiché
- `effects`: Modificateurs de jauges (`supplies`, `resources`, `discretion`, `wellbeing`, `survivors`)
- `next`: ID de la carte suivante (pour chaînage) | null
- `gameover`: Message custom de game over | null

### 3. Composables TypeScript

Le projet utilise 5 composables réutilisables pour une meilleure organisation du code:

#### `useGamePhase(turn)`
- Calcule la phase actuelle en fonction du tour
- Retourne: `'early'` (0-14), `'mid'` (15-34), `'late'` (35+)
- Fonctions utilitaires: `isPhaseMatch()`, `getPhaseTurnRange()`

#### `useLocalStorage(saveKey)`
- Sauvegarde/chargement typé avec validation stricte
- Méthodes: `save()`, `load()`, `exists()`, `clear()`
- Validation complète des données (types, limites, etc.)
- Normalisation automatique (clamp des jauges 0-100)

#### `useCardFiltering()`
- Filtrage des cartes éligibles selon contexte
- Méthodes: `getEligibleCards()`, `drawRandomCard()`, `drawCardWithFallback()`
- Gère les poids, conditions (minSurvivors, minTurn, etc.)
- Fallback automatique si aucune carte éligible

#### `useAnimations()`
- `useScreenFlash()`: Flash rouge/vert d'écran
- `useBounce()`: Animation bounce pour éléments
- `useTick()`: Animation tick/jitter
- `useAnimatedCounter()`: Compteur animé avec RAF
- `useVibration()`: Vibration haptique (light/medium/heavy)

#### `useSwipe(handlers, options)`
- Logique complète de swipe (touch/mouse/keyboard)
- Gère preview, seuils, rotation 3D, hints
- Support vibration haptique
- Retourne état et méthodes pour binding

### 4. Système de Swipe (SwipeCard.vue)

- **Seuils**:
  - `PREVIEW_THRESHOLD = 30px`: Affiche le preview des effets
  - `SWIPE_THRESHOLD = 100px`: Déclenche le choix
- **Interactions**: Touch, mouse, clavier (flèches gauche/droite)
- **Effets visuels**: Rotation 3D, hints latéraux, vibration haptique
- **Animations**: Entrée bounce, sortie slide

### 5. Système de Jauges (GaugeBar.vue)

- Valeur 0-100%
- Preview des changements avec delta coloré
- Animations:
  - Flash vert/rouge sur changement
  - Pulse si <= 20% (low)
  - Glow rouge + shake si <= 15% (critical)
- Compteur animé avec `requestAnimationFrame`

### 6. Navigation Entre Écrans

**Pas de Vue Router**. Navigation gérée par `game.screen`:
- `'title'` → TitleScreen.vue
- `'game'` → GameScreen.vue
- `'gameover'` → GameOverScreen.vue

Changement via `game.screen = 'xxx'`

---

## Détails Techniques Importants

### Variables CSS Personnalisées

Définies dans `src/style.css` avec Tailwind v4 `@theme`:
- `--color-accent`: #e94560 (rose/rouge principal)
- `--color-bg`: #1a1a2e (fond sombre)
- Jauges: `--color-gauge-supplies`, `--color-gauge-resources`, etc.

**Important**: Variables aussi exposées via `:root` pour usage inline style.

### Parser de Scénarios (scenarioParser.ts)

Custom parser YAML TypeScript (pas de dépendance externe):
- Parse frontmatter entre `---`
- Supporte indentation à 2 espaces pour objets imbriqués
- Convertit automatiquement nombres
- Type-safe avec validation stricte des cartes

### Système de Poids et Conditions

**Poids** (`weight`): Probabilité relative de tirer une carte.

**Conditions** supportées:
- `minSurvivors`, `maxSurvivors`: Filtre par nombre de survivants
- `minTurn`: Carte disponible à partir d'un tour
- `gauge`: (pour gameover) Quelle jauge a causé la défaite

**Phase matching**:
- `phase: 'early'` → tours 0-14
- `phase: 'mid'` → tours 15-34
- `phase: 'late'` → tours 35+
- `phase: 'any'` → Toutes phases
- `phase: 'gameover'` → Cartes de fin de partie

### Sauvegarde localStorage

**Clé**: `open-reign-save`

**Structure**:
```js
{
  location: "Paris",
  turn: 42,
  survivors: 3,
  gauges: { supplies: 60, ... },
  usedCardIds: ["early_001", "mid_002", ...],
  currentCardId: "late_005"
}
```

**Validation** lors du `loadGame()`:
- Vérifie types (number, object)
- Clamp les jauges entre 0-100
- Vérifie que `location` est dans la liste `LOCATIONS`
- Fallback si carte sauvegardée introuvable

### PWA Configuration (vite.config.js)

```js
VitePWA({
  registerType: 'autoUpdate',
  manifest: {
    name: 'Open Reign',
    short_name: 'OpenReign',
    theme_color: '#1a1a2e',
    display: 'standalone',
    orientation: 'portrait'
  }
})
```

Installable comme app mobile.

### Viewport Mobile-First

- `index.html`: `user-scalable=no` pour empêcher le zoom
- CSS: `h-dvh` (dynamic viewport height) pour gérer les barres d'adresse mobile
- App max-width: 480px centrée
- Cypress viewport: 390x844 (iPhone 12/13)

---

## Points d'Attention / Améliorations Possibles

### 1. Dossier views/
- ✅ **Conservé** pour future migration Vue Router
- Actuellement vide mais réservé pour l'avenir

### 2. Pas de Vue Router
- ✅ **Décision validée**: Navigation manuelle suffisante pour un jeu mobile
- Simple et performant pour ce type d'application
- Pas d'URLs dédiées, mais pas nécessaire ici

### 3. Gestion d'Erreurs
- ✅ **Amélioré**: Parser TypeScript avec validation stricte
- ✅ **Amélioré**: useLocalStorage avec validation complète et try-catch
- ⚠️ **À faire**: Ajouter ErrorBoundary Vue pour les erreurs runtime

### 4. TypeScript
- ✅ **COMPLÉTÉ**: Migration complète vers TypeScript 6.0.2
- ✅ Mode strict complet activé
- ✅ Tous les fichiers migrés (.ts)
- ✅ 5 composables créés et typés
- ✅ Validation de type à la compilation

### 5. Performance
- Tous les scénarios chargés en mémoire d'un coup (631 lignes pour early.md)
- Pas de lazy loading
- `usedCardIds` peut grossir indéfiniment

### 6. Accessibilité
- Manque d'attributs ARIA sur boutons swipe
- Emojis dans les jauges (pas de texte alternatif)
- Contraste à vérifier (texte dim sur fond sombre)

### 7. Tests Incomplets
- Pas de tests pour SwipeCard.vue, GaugeBar.vue
- Mocks complexes dans gameStore.test.js
- Cypress configuré mais peu de specs

### 8. Inconsistances CSS
- Mix Tailwind v4 + CSS variables custom
- Certaines animations ont des préfixes (ts-, go-, etc.)
- Classes scoped vs global

### 9. Sécurité localStorage
- ✅ **Amélioré**: Validation stricte avec type guards
- ✅ **Amélioré**: Normalisation des données (clamp, etc.)
- ⚠️ **À faire**: Versioning de save
- ⚠️ **À faire**: Chiffrement optionnel

### 10. Pas de i18n
- Tout en français hardcodé
- Internationalisation future difficile

---

## Comment Contribuer / Modifier

### Ajouter un Nouveau Scénario

1. Éditer `src/data/scenarios/{early|mid|late}.md`
2. Ajouter un bloc avec frontmatter:
   ```markdown
   ---
   id: unique_id_here
   character: Nom du personnage
   art: nom_ascii_art  # voir asciiArt.js
   phase: early|mid|late
   weight: 1-10
   conditions:
     minSurvivors: 2
   ---
   
   Texte de la carte...
   
   > **left**: Choix gauche
   > supplies: +10
   > discretion: -5
   
   > **right**: Choix droite
   > wellbeing: +5
   
   ===
   ```
3. Ajouter ASCII art dans `asciiArt.js` si nécessaire
4. Tester avec `npm run dev`

### Ajouter une Nouvelle Jauge

1. Modifier `getInitialGauges()` dans `gameStore.js`
2. Ajouter labels dans `gaugeLabels` getter
3. Ajouter icônes dans `gaugeIcons` getter
4. Ajouter variables CSS dans `src/style.css`:
   ```css
   --color-gauge-nouvelle: #color;
   --color-gauge-nouvelle-glow: rgba(...);
   ```
5. Mettre à jour `GaugeBar.vue` si besoin de logique custom

### Ajouter un Nouveau Composant

1. Créer `src/components/MonComposant.vue`
2. Importer dans parent avec `import MonComposant from './MonComposant.vue'`
3. Si logique réutilisable → créer `src/composables/useMonComposable.js`

### Lancer les Tests

```bash
# Tests unitaires
npm run test        # Mode watch
npm run test:run    # Une fois

# Tests E2E
npm run cy:open     # Interface Cypress
npm run cy:run      # Headless
```

### Build de Production

```bash
npm run build       # Génère dist/
npm run preview     # Prévisualise le build
```

---

## Conventions de Code

### Vue
- Composition API avec `<script setup>`
- Props typés avec `defineProps({ prop: { type: X, required: true } })`
- Emits avec `defineEmits(['event'])`
- Refs pour état local, computed pour dérivés

### CSS
- Tailwind classes en priorité
- CSS custom pour animations complexes
- Animations préfixées (ts-, go-, gauge-, etc.) pour éviter conflits
- `@media (prefers-reduced-motion)` pour accessibilité

### Nommage
- Composants: PascalCase (TitleScreen.vue)
- Fichiers TypeScript: camelCase (gameStore.ts, useSwipe.ts)
- Variables CSS: kebab-case (--color-accent)
- IDs de cartes: snake_case (early_barricades)
- Types/Interfaces: PascalCase (Card, SaveData, GameState)

### Git
- Commits: `feat:`, `fix:`, `chore:`, `test:`, etc.
- Branches: `feature/xxx`, `fix/xxx`

---

## Scripts Disponibles

```json
{
  "dev": "vite",                    // Dev server (localhost:5173)
  "build": "vue-tsc && vite build", // TypeCheck + Build production
  "preview": "vite preview",        // Preview build
  "typecheck": "vue-tsc --noEmit",  // Vérification TypeScript
  "test": "vitest",                 // Tests mode watch
  "test:run": "vitest run",         // Tests one-shot
  "cy:open": "cypress open",        // Cypress UI
  "cy:run": "cypress run",          // Cypress headless
  "test:e2e": "cypress run"         // Alias E2E
}
```

---

## Dépendances Principales

### Production
- `vue@^3.5.30`: Framework
- `pinia@^3.0.4`: State management
- `tailwindcss@^4.2.2`: CSS framework

### Dev
- `vite@^8.0.1`: Build tool
- `@vitejs/plugin-vue@^6.0.5`: Plugin Vue pour Vite
- `vitest@^4.1.2`: Test runner
- `cypress@^15.13.0`: E2E testing
- `@vue/test-utils@^2.4.6`: Utilitaires test Vue
- `vite-plugin-pwa@^1.2.0`: Configuration PWA
- `typescript@^6.0.2`: TypeScript compiler
- `vue-tsc@^3.2.6`: Vue TypeScript checker
- `@types/node@^25.5.2`: Types Node.js

---

## Roadmap / Améliorations Possibles

### Court Terme (✅ Complété)
1. ✅ Créer composables réutilisables (useSwipe, useLocalStorage, etc.)
2. ✅ Migration complète vers TypeScript
3. ✅ Améliorer validation sauvegarde avec type guards

### Moyen Terme
4. Ajouter tests manquants (composants Vue)
5. Ajouter ErrorBoundary Vue
6. Ajouter Vue Router (URLs dédiées par écran)
7. Optimiser chargement scénarios (lazy load par phase)
8. Améliorer accessibilité (ARIA, labels, contrastes)
9. Ajouter achievements/stats persistés

### Long Terme
10. Internationalisation (i18n)
11. Backend pour leaderboard
12. Mode multijoueur coopératif
13. Éditeur de scénarios in-app
14. Sons et musique

---

## Contacts / Ressources

- **Repo GitHub**: (À compléter)
- **Doc Vite**: https://vitejs.dev
- **Doc Vue 3**: https://vuejs.org
- **Doc Pinia**: https://pinia.vuejs.org
- **Doc Tailwind v4**: https://tailwindcss.com/docs/v4-beta

---

## FAQ / Problèmes Courants

### Q: Le jeu ne charge pas ma sauvegarde
**R**: Vérifier la console pour erreurs. La sauvegarde est peut-être corrompue. Supprimer manuellement depuis DevTools → Application → Local Storage → `open-reign-save`.

### Q: Une nouvelle carte n'apparaît jamais
**R**: Vérifier:
- `phase` correspond au tour actuel
- `conditions` sont remplies (minSurvivors, etc.)
- `weight > 0`
- Carte pas déjà dans `usedCardIds`

### Q: Les animations ne fonctionnent pas
**R**: Vérifier système `prefers-reduced-motion`. Le projet désactive les animations si activé.

### Q: Erreur "oldString not found" lors d'édition
**R**: Le fichier a changé. Relire avec Read tool avant Edit.

### Q: Comment débugger le tirage de cartes?
**R**: Ajouter `console.log` dans `drawCard()` pour voir les cartes éligibles et le tirage aléatoire.

---

## Dernière Mise à Jour

**Date**: 7 avril 2026
**Version**: 0.0.0

**Changements récents**:
- ✅ Migration complète vers TypeScript 6.0.2
- ✅ Création de 5 composables réutilisables
- ✅ Configuration strict mode TypeScript
- ✅ Validation et normalisation des sauvegardes
- ✅ Tous les tests passent (183/183)

**Derniers commits**:
- `8e6f002` feat: add tailwindcss and update
- `920517d` chore: update package-lock
- `dcae400` feat: first commit
