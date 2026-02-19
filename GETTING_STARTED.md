# 🚀 Getting Started - Portfolio Alphonse Evini

Bienvenue dans ton portfolio Infrastructure Engineer ! Ce guide te permettra de démarrer rapidement.

## 📋 Pré-requis

Avant de commencer, assure-toi d'avoir installé :

- **Node.js** (version 18 ou supérieure) - [Télécharger](https://nodejs.org/)
- **npm** ou **yarn** (npm est inclus avec Node.js)
- Un éditeur de code (recommandé: **VS Code**)
- **Git** pour le versioning

### Vérifier l'installation

```bash
node --version   # Doit afficher v18.x.x ou supérieur
npm --version    # Doit afficher v9.x.x ou supérieur
git --version    # Doit afficher git version x.x.x
```

## 🎯 Installation Rapide

### Étape 1: Installer les dépendances

```bash
# Naviguer dans le dossier du projet
cd portfolio-alphonse

# Installer toutes les dépendances
npm install
```

Cette commande va installer :
- React & React DOM
- TypeScript
- Vite (build tool)
- Tailwind CSS
- Framer Motion
- Lucide React (icônes)
- Et toutes les dépendances de développement

### Étape 2: Lancer le serveur de développement

```bash
npm run dev
```

Ton portfolio sera accessible sur **http://localhost:5173**

Le serveur de dev offre :
- ✅ Hot Module Replacement (HMR) - les changements apparaissent instantanément
- ✅ Fast Refresh - préserve l'état de l'application
- ✅ TypeScript checking en temps réel

## 🎨 Premiers Pas de Personnalisation

### 1. Informations Personnelles (5 min)

**Fichier:** `src/components/Contact/Contact.tsx`

Remplace ligne 10-30 :
```typescript
const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'TON_EMAIL@example.com',      // ← Change ici
    href: 'mailto:TON_EMAIL@example.com', // ← Et ici
  },
  // ... même chose pour Phone, LinkedIn, etc.
];
```

### 2. Mettre à Jour le Hero (10 min)

**Fichier:** `src/components/Hero/Hero.tsx`

**Ligne 47-50 (Nom):**
```typescript
<span className="text-text-primary">Ton Prénom</span>
<br />
<span className="gradient-text">Ton Nom</span>
```

**Ligne 61-65 (Description):**
```typescript
<p className="text-text-secondary mt-4 text-left text-sm md:text-base">
  Ta description personnalisée ici...
</p>
```

### 3. Ajouter Tes Projets (15 min)

**Fichier:** `src/components/Projects/Projects.tsx`

Trouve le tableau `projects` (ligne 8) et ajoute ton projet :

```typescript
{
  id: 6,  // Incrémente l'ID
  title: 'Mon Super Projet',
  category: 'Full-Stack Development',
  description: 'Description courte en 1-2 lignes',
  longDescription: 'Description détaillée pour les featured projects',
  tech: ['React', 'Node.js', 'PostgreSQL'],
  metrics: [
    { label: 'Users', value: '1000+' },
    { label: 'Uptime', value: '99.9%' },
    { label: 'Performance', value: 'A+' },
  ],
  impact: 'Augmentation de 50% de la productivité',
  image: '/projects/mon-projet.jpg',
  github: 'https://github.com/ton-username/ton-repo',
  demo: 'https://demo.com',
  color: 'from-primary to-accent-cyan',
  featured: true,  // true = grande carte, false = petite
}
```

### 4. Timeline & Certifications (10 min)

**Fichier:** `src/components/About/About.tsx`

**Timeline (ligne 8):**
```typescript
{
  year: '2024-2025',
  title: 'Ton Expérience',
  institution: 'Nom Entreprise',
  location: 'Ville, Pays',
  icon: Briefcase,
  description: 'Ce que tu as fait',
  isFuture: false,
}
```

**Certifications (ligne 45):**
```typescript
{ name: 'Nom Certification', year: '2025', issuer: 'Organisme' }
```

## 🎨 Personnalisation Avancée

### Changer les Couleurs Principales

**Fichier:** `tailwind.config.js` (ligne 14-24)

```javascript
primary: {
  DEFAULT: '#0A84FF',  // ← Change cette couleur
  dark: '#0066CC',
  light: '#5DB0FF',
},
secondary: {
  DEFAULT: '#FF6B35',  // ← Et celle-ci
  // ...
}
```

### Modifier le Logo/Initiales

**Fichier:** `src/components/layout/Navigation.tsx` (ligne 55)

```typescript
<div className="font-mono text-lg font-bold text-text-primary">
  TES_INITIALES<span className="text-primary">_</span>
</div>
```

## 🖼️ Ajouter des Images de Projets

1. Crée un dossier `public/projects/`
2. Ajoute tes images (format recommandé: WebP, JPG)
3. Nomme-les de façon descriptive: `mon-projet.jpg`
4. Référence-les dans le code: `image: '/projects/mon-projet.jpg'`

**Optimisation images:**
- Taille recommandée: 1200x800px
- Poids: < 200KB
- Utilise [Squoosh.app](https://squoosh.app) pour compresser

## 📦 Build pour Production

Quand tu es prêt à déployer :

```bash
# Créer un build optimisé
npm run build

# Tester le build localement
npm run preview
```

Le build sera dans le dossier `dist/` - prêt à être déployé !

## 🌐 Déploiement (5 min)

### Option 1: Vercel (Recommandé)

1. Crée un compte sur [vercel.com](https://vercel.com)
2. Connecte ton repo GitHub
3. Clique "Import" → Sélectionne ton repo
4. Clique "Deploy" - **C'est tout !**

### Option 2: Netlify

1. Crée un compte sur [netlify.com](https://netlify.com)
2. Drag & drop le dossier `dist/` sur Netlify
3. Ou connecte ton repo GitHub pour auto-deploy

**⏱️ Temps total de déploiement: ~3 minutes**

## 🛠️ Outils Recommandés

### Extensions VS Code

```bash
# Essentielles
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets

# Utiles
- Auto Rename Tag
- Auto Close Tag
- Color Highlight
- GitLens
```

### Raccourcis Utiles

```
Ctrl/Cmd + P    → Recherche fichier
Ctrl/Cmd + `    → Ouvrir terminal
Ctrl/Cmd + B    → Toggle sidebar
Ctrl/Cmd + /    → Commenter/décommenter
```

## 📚 Ressources Utiles

### Documentation
- [React Docs](https://react.dev) - Documentation officielle React
- [Tailwind CSS](https://tailwindcss.com) - Classes CSS
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Lucide Icons](https://lucide.dev) - Bibliothèque d'icônes

### Tutoriels Vidéo
- [React en 30 min](https://www.youtube.com/watch?v=Tn6-PIqc4UM)
- [Tailwind CSS Crash Course](https://www.youtube.com/watch?v=UBOj6rqRUME)
- [Framer Motion Tutorial](https://www.youtube.com/watch?v=2V1WK-3HQNk)

### Communautés
- [Stack Overflow](https://stackoverflow.com/questions/tagged/reactjs)
- [React Discord](https://discord.gg/react)
- [r/reactjs](https://reddit.com/r/reactjs)

## 🐛 Problèmes Fréquents

### "npm install" échoue
```bash
# Nettoyer le cache npm
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 déjà utilisé
```bash
# Tuer le processus sur le port
lsof -ti:5173 | xargs kill -9

# Ou utiliser un autre port
npm run dev -- --port 3000
```

### Changements CSS non visibles
```bash
# Ctrl+Shift+R pour hard refresh
# Ou vide le cache du navigateur
```

### Build échoue
```bash
# Vérifie les erreurs TypeScript
npm run build

# Regarde les logs détaillés
npm run build --verbose
```

## ✅ Checklist Première Utilisation

- [ ] Node.js installé (v18+)
- [ ] Dépendances installées (`npm install`)
- [ ] Serveur dev lancé (`npm run dev`)
- [ ] Portfolio visible sur localhost:5173
- [ ] Informations personnelles modifiées
- [ ] Au moins 1 projet ajouté
- [ ] Images ajoutées dans `/public/projects`
- [ ] Timeline mise à jour
- [ ] Build de production testé (`npm run build`)
- [ ] Portfolio déployé sur Vercel/Netlify

## 🎯 Prochaines Étapes

1. **Jour 1**: Personnalise le contenu (infos, projets, timeline)
2. **Jour 2**: Ajoute tes images et ajuste les couleurs
3. **Jour 3**: Teste le responsive design (mobile, tablet)
4. **Jour 4**: Build et déploie sur Vercel
5. **Jour 5**: Partage ton portfolio ! 🎉

## 💡 Tips Productivité

- **Utilise Git** dès le début pour tracker tes changements
- **Commit souvent** avec des messages clairs
- **Teste sur mobile** régulièrement (Ctrl+Shift+M dans Chrome)
- **Prends des screenshots** de ta progression
- **Demande des feedbacks** à des pairs

## 📞 Besoin d'Aide ?

Si tu bloques :

1. Vérifie la console du navigateur (F12)
2. Lis les messages d'erreur attentivement
3. Google l'erreur exacte
4. Consulte la documentation officielle
5. Pose des questions sur Stack Overflow

## 🎉 C'est Parti !

Tu as maintenant tout ce qu'il faut pour créer un portfolio professionnel et distinctif.

**Prochain objectif:** Personnalise ton Hero section en 10 minutes ! ⚡

```bash
# Lance le serveur
npm run dev

# Ouvre ton éditeur
code .

# Let's build! 🚀
```

---

**Questions ? Feedback ?** N'hésite pas à itérer et expérimenter.
Le meilleur portfolio est celui qui **te ressemble** ! 🎨