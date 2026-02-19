# 🎨 Design System - Portfolio Infrastructure

Documentation complète du système de design du portfolio.

## 🎯 Philosophie de Design

### Vision
Un portfolio **technique et distinctif** qui reflète une approche **infrastructure-first**. Le design évite les clichés "AI portfolio" en faveur d'une esthétique **cyber-infrastructure** inspirée des outils de monitoring, dashboards techniques et interfaces système.

### Principes

1. **Clarté Technique** : Chaque élément doit être fonctionnel et lisible
2. **Performance Visuelle** : Animations fluides, transitions rapides
3. **Hiérarchie Claire** : Information organisée du général au spécifique
4. **Affordance** : Les éléments interactifs doivent être évidents
5. **Cohérence** : Système de design unifié à travers toutes les sections

---

## 🎨 Palette de Couleurs

### Couleurs Principales

```css
/* Primary - Bleu Électrique (Technologie, Confiance) */
--color-primary: #0A84FF
--color-primary-dark: #0066CC
--color-primary-light: #5DB0FF

Usage: CTA, liens, accents technologiques, hover states

/* Secondary - Orange Énergique (Innovation, Impact) */
--color-secondary: #FF6B35
--color-secondary-dark: #E54A1A
--color-secondary-light: #FF9571

Usage: Highlights, badges, éléments d'action secondaires

/* Dark - Fond Profond (Base, Stabilité) */
--color-dark: #0D1117
--color-dark-100: #161B22
--color-dark-200: #1C2128
--color-dark-300: #2D333B

Usage: Backgrounds, cartes, surfaces
```

### Couleurs d'Accent

```css
/* Cyan Néon - Moderne, Tech */
--color-accent-cyan: #00F5D4
Usage: Data, métriques, visualisations

/* Purple - Créativité, Premium */
--color-accent-purple: #9D4EDD
Usage: Certifications, achievements

/* Green - Success, Validation */
--color-accent-green: #06FFA5
Usage: Status positifs, confirmations
```

### Couleurs de Texte

```css
/* Text Primary - Haute lisibilité */
--color-text-primary: #E6EDF3
Usage: Titres, contenus principaux

/* Text Secondary - Information complémentaire */
--color-text-secondary: #9198A1
Usage: Sous-titres, descriptions

/* Text Muted - Métadonnées */
--color-text-muted: #6E7681
Usage: Labels, timestamps, hints
```

### Utilisation des Couleurs

| Élément | Couleur | Justification |
|---------|---------|---------------|
| Boutons CTA | Primary | Attire l'attention sans agresser |
| Liens hover | Primary | Cohérence interactive |
| Badges tech | Primary/10 bg + Primary text | Subtil mais identifiable |
| Métriques | Accent Cyan | Évoque data/analytics |
| Certifications | Accent Purple | Sentiment premium |
| Success states | Accent Green | Convention universelle |
| Warnings | Secondary | Visible sans alarmer |

---

## ✍️ Typographie

### Hiérarchie des Fonts

```css
/* JetBrains Mono - Technique & Code */
font-family: 'JetBrains Mono', monospace;
Utilisation:
- Badges techniques (<Code />)
- Labels de navigation
- Terminal/CLI elements
- Métriques numériques
Poids: 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

/* Inter - Corps de Texte */
font-family: 'Inter', sans-serif;
Utilisation:
- Paragraphes
- Descriptions
- Body text général
Poids: 300 (Light), 400 (Regular), 500 (Medium), 600 (SemiBold), 700 (Bold)

/* Space Grotesk - Titres Display (optionnel) */
font-family: 'Space Grotesk', sans-serif;
Utilisation:
- Grands titres
- Hero headings
Poids: 400, 500, 600, 700
```

### Échelle Typographique

```css
/* Display - Hero Titles */
text-display-xl:  5rem (80px)   /* line-height: 1, letter-spacing: -0.02em */
text-display-lg:  4rem (64px)   /* line-height: 1.1, letter-spacing: -0.02em */
text-display-md:  3rem (48px)   /* line-height: 1.2, letter-spacing: -0.01em */

/* Headings */
text-4xl:  2.25rem (36px)
text-3xl:  1.875rem (30px)
text-2xl:  1.5rem (24px)
text-xl:   1.25rem (20px)
text-lg:   1.125rem (18px)

/* Body */
text-base: 1rem (16px)    /* Défaut */
text-sm:   0.875rem (14px)
text-xs:   0.75rem (12px)
```

### Règles d'Usage

**Hero Section:**
- Nom: `text-display-lg` (64-80px) - JetBrains Mono Bold
- Tagline: `text-2xl` (24px) - JetBrains Mono Medium
- Description: `text-lg` (18px) - Inter Regular

**Section Titles:**
- Titre: `text-display-md` (48px) - Bold
- Sous-titre: `text-xl` (20px) - Inter Regular

**Card Content:**
- Titre: `text-xl` (20px) - Bold
- Description: `text-base` (16px) - Regular
- Métadonnées: `text-sm` (14px) - Mono Medium

**Boutons:**
- Texte: `text-sm` (14px) - Medium
- Icônes: 18-20px

---

## 🎭 Composants

### Boutons

#### Primary Button
```tsx
<button className="btn-primary">
  Label
</button>
```

**Specs:**
- Background: `bg-primary`
- Text: `text-white`
- Padding: `px-6 py-3`
- Border-radius: `rounded-lg` (8px)
- Hover: Scale 1.05 + Glow effect
- Transition: 300ms

#### Secondary Button
```tsx
<button className="btn-secondary">
  Label
</button>
```

**Specs:**
- Background: `transparent`
- Border: `2px solid primary`
- Text: `text-primary`
- Hover: Fill with primary + text white

### Cards

#### Standard Card
```tsx
<div className="card">
  Content
</div>
```

**Specs:**
- Background: `glass` (bg-dark-100/50 + backdrop-blur)
- Border: `border-dark-300/50`
- Padding: `p-6`
- Border-radius: `rounded-2xl` (16px)

#### Hoverable Card
```tsx
<div className="card card-hover">
  Content
</div>
```

**Hover Effect:**
- Scale: 1.02
- Border: `border-primary/30`
- Shadow: `shadow-glow-primary`

### Badges

#### Tech Badge
```tsx
<span className="px-3 py-1.5 text-xs font-mono bg-primary/10 text-primary border border-primary/20 rounded-full">
  Technology
</span>
```

#### Category Badge
```tsx
<span className="inline-block text-xs font-mono px-3 py-1.5 rounded-full bg-dark-200 text-text-muted border border-dark-300">
  Category
</span>
```

### Inputs

#### Text Input
```tsx
<input
  type="text"
  className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
/>
```

**Focus State:**
- Border: `border-primary`
- Ring: `ring-2 ring-primary/20`
- Outline: None

---

## 🎬 Animations

### Principes d'Animation

1. **Performance First**: Utiliser `transform` et `opacity` (GPU-accelerated)
2. **Durée Standard**: 300ms pour la plupart des transitions
3. **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` (ease-out)
4. **Subtilité**: Les animations renforcent, ne distraient pas

### Animations Principales

#### Fade In
```tsx
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
```

**Usage:** Révéler du contenu au scroll

#### Scale Hover
```tsx
whileHover={{ scale: 1.05 }}
transition={{ duration: 0.2 }}
```

**Usage:** Cards, boutons, éléments interactifs

#### Stagger Children
```tsx
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
```

**Usage:** Listes, grilles de projets

#### Glow Pulse
```css
@keyframes glow {
  0% { box-shadow: 0 0 5px rgba(10, 132, 255, 0.5); }
  100% { box-shadow: 0 0 20px rgba(10, 132, 255, 0.8); }
}
```

**Usage:** Éléments "live", CTA importants

### Timing Functions

```css
ease-out:      cubic-bezier(0, 0, 0.2, 1)     /* Défaut - transitions entrantes */
ease-in:       cubic-bezier(0.4, 0, 1, 1)     /* Transitions sortantes */
ease-in-out:   cubic-bezier(0.4, 0, 0.2, 1)   /* Mouvements bi-directionnels */
```

---

## 📐 Spacing & Layout

### Grid System

```css
/* Container principal */
max-width: 1280px (7xl)
padding-x: 3rem (12) sur desktop, 1.5rem (6) sur mobile

/* Section spacing */
padding-y: 8rem (32) desktop, 4rem (16) mobile
```

### Spacing Scale

```css
gap-1:   0.25rem (4px)
gap-2:   0.5rem (8px)
gap-3:   0.75rem (12px)
gap-4:   1rem (16px)     /* Spacing serré */
gap-6:   1.5rem (24px)   /* Spacing standard */
gap-8:   2rem (32px)     /* Spacing large */
gap-12:  3rem (48px)     /* Spacing section */
gap-16:  4rem (64px)     /* Spacing majeur */
```

### Breakpoints

```css
Mobile:      < 640px
Tablet:      640px - 1024px
Desktop:     > 1024px
Wide:        > 1280px
```

### Responsive Strategy

**Mobile First:**
- Design pour mobile en premier
- Ajouter complexité sur écrans plus grands
- Simplifier navigation, réduire densité

**Patterns:**
```css
/* Stack vertical sur mobile, horizontal sur desktop */
flex flex-col md:flex-row

/* Grid 1 colonne mobile, 2 colonnes tablet, 3 desktop */
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3

/* Cacher sur mobile, montrer sur desktop */
hidden md:block
```

---

## 🖼️ Effets Visuels

### Glass Morphism

```css
.glass {
  background: rgba(22, 27, 34, 0.5);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(45, 51, 59, 0.5);
}
```

**Usage:** Cards, navigation, modals

### Glow Effects

```css
.glow-primary {
  box-shadow: 
    0 0 20px rgba(10, 132, 255, 0.3),
    0 0 40px rgba(10, 132, 255, 0.1);
}
```

**Usage:** Hover states, active elements, CTA

### Gradients

```css
/* Text Gradient */
.gradient-text {
  background: linear-gradient(to right, #0A84FF, #00F5D4, #FF6B35);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Background Gradients */
from-primary to-accent-cyan
from-secondary to-accent-purple
from-accent-cyan to-accent-green
```

---

## 🎯 Iconographie

### Lucide React Icons

**Style:** Stroke-based, 24x24 default, weight: 2

**Usage Guidelines:**

| Contexte | Taille | Exemples |
|----------|--------|----------|
| Navigation | 24px | Menu, X |
| Section Headers | 32px | Code, Database |
| Cards | 20px | Github, ExternalLink |
| Boutons | 18px | Send, Download |
| Inline text | 16px | MapPin, Phone |

**Couleurs:**
- Par défaut: `text-text-secondary`
- Hover: `text-primary`
- Active: `text-accent-cyan`

---

## ✅ Checklist Design

### Avant de créer un nouveau composant:

- [ ] Utilise-t-il les couleurs du design system ?
- [ ] La typographie respecte-t-elle la hiérarchie ?
- [ ] Les espacements suivent-ils la scale (4, 6, 8, 12) ?
- [ ] Les animations sont-elles subtiles et performantes ?
- [ ] Le composant est-il responsive ?
- [ ] Les états hover/focus sont-ils définis ?
- [ ] L'accessibilité est-elle respectée (contraste, keyboard nav) ?

### Tests visuels:

- [ ] Test sur mobile (320px minimum)
- [ ] Test sur tablet (768px)
- [ ] Test sur desktop (1920px)
- [ ] Test avec contenu long
- [ ] Test avec contenu court
- [ ] Test dark mode (si applicable)

---

**Design System v1.0 - Dernière mise à jour: Février 2026**