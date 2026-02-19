# Portfolio - Alphonse Sorel Evini Ngoua

**Infrastructure Engineer & System Architect**

Portfolio moderne et interactif construit avec React, TypeScript, Tailwind CSS et Framer Motion.

![Portfolio Preview](public/preview.png)

## 🎯 Concept

Portfolio technique orienté **infrastructure et systèmes distribués**, conçu pour se démarquer des portfolios génériques. L'approche met l'accent sur :

- **Vision système complète** : du réseau à l'application
- **Architecture thinking** : schémas, métriques, impact business
- **Design distinctif** : palette cyber-infrastructure, animations subtiles, typographie technique
- **Performance** : optimisé pour le web, animations fluides, responsive design

## 🚀 Technologies

### Core Stack
- **React 18** - Framework UI moderne
- **TypeScript** - Typage statique pour la fiabilité
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Utility-first CSS framework

### Animations & Effects
- **Framer Motion** - Animations déclaratives et fluides
- **Lucide React** - Icônes modernes et légères

### Fonts
- **JetBrains Mono** - Police monospace pour les éléments techniques
- **Inter** - Police sans-serif moderne pour le corps de texte
- **Space Grotesk** - Police display pour les titres

## 📁 Structure du Projet

```
portfolio-alphonse/
├── src/
│   ├── components/
│   │   ├── Hero/
│   │   │   └── Hero.tsx           # Section d'accueil avec terminal animé
│   │   ├── Projects/
│   │   │   ├── Projects.tsx       # Liste des projets
│   │   │   └── ProjectCard.tsx    # Carte projet avec métriques
│   │   ├── About/
│   │   │   └── About.tsx          # Timeline et philosophie
│   │   ├── Contact/
│   │   │   └── Contact.tsx        # Formulaire de contact
│   │   ├── layout/
│   │   │   ├── Layout.tsx         # Layout principal
│   │   │   ├── Navigation.tsx     # Barre de navigation
│   │   │   └── Footer.tsx         # Pied de page
│   │   └── common/                # Composants réutilisables (à ajouter)
│   ├── pages/
│   │   └── HomePage.tsx           # Page principale
│   ├── styles/
│   │   └── globals.css            # Styles globaux et variables CSS
│   ├── utils/                     # Fonctions utilitaires
│   ├── hooks/                     # Hooks React personnalisés
│   ├── App.tsx                    # Composant racine
│   └── main.tsx                   # Point d'entrée
├── public/                        # Assets statiques
├── index.html                     # HTML template
├── package.json
├── tailwind.config.js             # Configuration Tailwind
├── tsconfig.json                  # Configuration TypeScript
├── vite.config.ts                 # Configuration Vite
└── README.md
```

## 🎨 Design System

### Palette de Couleurs

```css
Primary Blue:     #0A84FF (Bleu électrique)
Secondary Orange: #FF6B35 (Orange énergique)
Dark Background:  #0D1117 (Noir GitHub)
Accent Cyan:      #00F5D4 (Cyan néon)
Accent Purple:    #9D4EDD
Accent Green:     #06FFA5
```

### Typographie

- **Titres techniques** : JetBrains Mono (bold)
- **Corps de texte** : Inter (regular, medium, semibold)
- **Code snippets** : Fira Code

### Animations

- **Durée standard** : 300ms
- **Easing** : cubic-bezier pour des transitions naturelles
- **Micro-interactions** : Hover effects, scroll reveals, staggered animations

## 🛠️ Installation

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation des dépendances

```bash
# Cloner le repository
git clone https://github.com/alphonse-evini/portfolio.git
cd portfolio-alphonse

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

Le portfolio sera accessible sur `http://localhost:5173`

## 📦 Build & Déploiement

### Build de production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Preview du build

```bash
npm run preview
```

### Déploiement

Le portfolio peut être déployé sur :

- **Vercel** (recommandé)
  ```bash
  npm install -g vercel
  vercel
  ```

- **Netlify**
  ```bash
  npm install -g netlify-cli
  netlify deploy
  ```

- **GitHub Pages**
    - Configurer le workflow GitHub Actions
    - Push vers la branche `main`

## 🎯 Sections du Portfolio

### 1. Hero Section
- Animation terminal avec texte dynamique
- Tech stack icons avec hover effects
- Stats bar avec métriques clés
- Scroll indicator animé

### 2. Projects Section
- **Featured Projects** : Cartes larges avec métriques détaillées
- **Compact Cards** : Projets secondaires en grid
- Filtres par catégorie (à implémenter)
- Liens GitHub & démos

### 3. About Section
- Philosophie ingénieur
- Timeline interactive du parcours
- Valeurs fondamentales
- Certifications

### 4. Contact Section
- Formulaire de contact avec validation
- Informations de contact
- Disponibilité et mobilité
- Download CV

## 🔧 Personnalisation

### Modifier les couleurs

Éditer `tailwind.config.js` :

```javascript
colors: {
  primary: {
    DEFAULT: '#0A84FF',
    // Vos couleurs personnalisées
  }
}
```

### Ajouter des projets

Éditer `src/components/Projects/Projects.tsx` :

```typescript
const projects = [
  {
    id: 6,
    title: 'Votre Projet',
    category: 'Catégorie',
    description: 'Description courte',
    // ...
  }
]
```

### Modifier le contenu

Tous les textes sont dans les composants respectifs. Pas de CMS, édition directe du code pour un contrôle total.

## 📱 Responsive Design

- **Mobile First** : optimisé pour tous les écrans
- **Breakpoints Tailwind** : sm, md, lg, xl, 2xl
- **Navigation mobile** : menu hamburger avec animation fluide

## ⚡ Performance

- **Lazy loading** : images et composants chargés à la demande
- **Code splitting** : chunks optimisés par Vite
- **Animations GPU** : utilisation de `transform` et `opacity`
- **Optimisation images** : formats modernes (WebP, AVIF)

## 🔐 Sécurité

- **CSP Headers** : à configurer sur le serveur
- **HTTPS** : obligatoire en production
- **Validation formulaire** : côté client et serveur (backend à implémenter)

## 📝 TODO / Améliorations Futures

- [ ] Implémenter le backend pour le formulaire de contact
- [ ] Ajouter des tests (Jest + React Testing Library)
- [ ] Intégrer Google Analytics ou Plausible
- [ ] Ajouter un blog technique
- [ ] Créer une section "Skills" avec visualisation hexagonale
- [ ] Implémenter le mode clair/sombre
- [ ] Ajouter des animations Three.js pour le background
- [ ] Créer des diagrammes d'architecture interactifs
- [ ] Internationalisation (FR/EN)

## 📄 License

MIT License - Libre d'utilisation avec attribution

## 👨‍💻 Auteur

**Alphonse Sorel Evini Ngoua**
- Email: eviningouaalphonsesorel@gmail.com
- LinkedIn: [alphonse-sorel-evini-ngoua](https://linkedin.com/in/alphonse-sorel-evini-ngoua)
- Téléphone: +212 774 110 753

---

**Built with ❤️ using React, TypeScript & Tailwind CSS**

Inspiré par les meilleures pratiques de développement moderne et le design thinking orienté infrastructure.