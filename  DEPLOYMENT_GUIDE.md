# 🚀 Guide de Déploiement et Personnalisation

Ce guide te permettra de personnaliser ton portfolio et le déployer rapidement.

## 📝 Étape 1 : Personnalisation du Contenu

### 1.1 Informations Personnelles

**Fichier: `src/components/Contact/Contact.tsx`**

```typescript
// Remplace ces informations par les tiennes
const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ton-email@example.com', // ← Modifier
    href: 'mailto:ton-email@example.com', // ← Modifier
  },
  {
    icon: Phone,
    label: 'Téléphone',
    value: '+212 XXX XXX XXX', // ← Modifier
    href: 'tel:+212XXXXXXXXX', // ← Modifier
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'ton-profil-linkedin', // ← Modifier
    href: 'https://linkedin.com/in/ton-profil', // ← Modifier
  },
]
```

### 1.2 Projets

**Fichier: `src/components/Projects/Projects.tsx`**

Pour ajouter un projet, ajoute un objet dans le tableau `projects` :

```typescript
{
  id: 6,
  title: 'Nom du Projet',
  category: 'Catégorie (ex: Full-Stack Development)',
  description: 'Description courte (1-2 lignes)',
  longDescription: 'Description détaillée pour featured projects',
  tech: ['Tech1', 'Tech2', 'Tech3'],
  metrics: [
    { label: 'Metric 1', value: '100+' },
    { label: 'Metric 2', value: '95%' },
    { label: 'Metric 3', value: '3' },
  ],
  impact: 'Impact business du projet',
  image: '/projects/image.jpg',
  github: 'https://github.com/username/repo',
  demo: 'https://demo-url.com',
  color: 'from-primary to-accent-cyan', // Gradient Tailwind
  featured: false, // true = grande carte, false = petite carte
}
```

### 1.3 Parcours (Timeline)

**Fichier: `src/components/About/About.tsx`**

Modifie le tableau `timeline` :

```typescript
{
  year: 'Dates',
  title: 'Poste/Formation',
  institution: 'Entreprise/École',
  location: 'Ville, Pays',
  icon: Briefcase, // ou GraduationCap, BookOpen, Code2, Award
  description: 'Description de l\'expérience',
  isFuture: false, // true = met en avant (stage recherché)
}
```

### 1.4 Certifications

**Fichier: `src/components/About/About.tsx`**

Modifie le tableau `certifications` :

```typescript
{ name: 'Nom de la Certification', year: '2025', issuer: 'Organisme' }
```

## 🎨 Étape 2 : Personnalisation du Design

### 2.1 Couleurs

**Fichier: `tailwind.config.js`**

```javascript
colors: {
  primary: {
    DEFAULT: '#0A84FF', // ← Modifier la couleur principale
    dark: '#0066CC',
    light: '#5DB0FF',
  },
  secondary: {
    DEFAULT: '#FF6B35', // ← Modifier la couleur secondaire
    dark: '#E54A1A',
    light: '#FF9571',
  },
  // ...
}
```

### 2.2 Polices de caractères

**Fichier: `src/styles/globals.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=TaPolice:wght@400;500;600;700&display=swap');
```

Puis dans `tailwind.config.js` :

```javascript
fontFamily: {
  mono: ['TaPolice', 'monospace'],
}
```

### 2.3 Logo / Initiales

**Fichier: `src/components/layout/Navigation.tsx`**

```typescript
<div className="font-mono text-lg font-bold text-text-primary">
  TES_INITIALES<span className="text-primary">_</span>
</div>
```

## 🖼️ Étape 3 : Ajouter des Images

### 3.1 Créer le dossier public

```bash
mkdir -p public/projects
```

### 3.2 Ajouter tes images

Place tes images de projets dans `public/projects/` :
- `bigdata-dashboard.jpg`
- `vlan-infrastructure.jpg`
- `microservices-recruitment.jpg`
- etc.

**Formats recommandés :**
- Format : WebP ou JPG optimisé
- Taille : 1200x800px (ratio 3:2)
- Poids : < 200KB

### 3.3 Optimiser les images

Utilise un outil comme [Squoosh](https://squoosh.app/) pour compresser tes images.

## 📦 Étape 4 : Déploiement sur Vercel (Recommandé)

### 4.1 Créer un compte Vercel

1. Va sur [vercel.com](https://vercel.com)
2. Inscris-toi avec GitHub

### 4.2 Déployer le projet

**Option 1 : Via GitHub (recommandé)**

```bash
# 1. Initialiser Git
git init
git add .
git commit -m "Initial commit"

# 2. Créer un repo GitHub
# Crée un nouveau repository sur github.com

# 3. Push vers GitHub
git remote add origin https://github.com/ton-username/ton-repo.git
git branch -M main
git push -u origin main

# 4. Sur Vercel
# - Clique "New Project"
# - Importe ton repo GitHub
# - Clique "Deploy"
```

**Option 2 : Via CLI Vercel**

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer
vercel

# Pour la production
vercel --prod
```

### 4.3 Configuration Vercel

Le fichier `vercel.json` (optionnel) :

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### 4.4 Nom de domaine personnalisé

1. Va dans les settings du projet sur Vercel
2. Section "Domains"
3. Ajoute ton domaine (ex: `alphonse-evini.dev`)
4. Configure les DNS chez ton registrar

## 🌐 Étape 5 : Déploiement sur Netlify (Alternative)

### 5.1 Via interface web

1. Va sur [netlify.com](https://netlify.com)
2. "New site from Git"
3. Connecte ton repo GitHub
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

### 5.2 Via CLI

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Déployer
netlify deploy

# Production
netlify deploy --prod
```

## 🔧 Étape 6 : Configurations Avancées

### 6.1 Formulaire de Contact Fonctionnel

**Option A : Netlify Forms**

Dans `src/components/Contact/Contact.tsx` :

```html
<form 
  name="contact" 
  method="POST" 
  data-netlify="true"
  onSubmit={handleSubmit}
>
  <input type="hidden" name="form-name" value="contact" />
  {/* ... champs du formulaire */}
</form>
```

**Option B : Formspree**

1. Inscris-toi sur [formspree.io](https://formspree.io)
2. Crée un formulaire
3. Utilise l'endpoint dans ton code :

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  await fetch('https://formspree.io/f/TON_ID', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' }
  });
};
```

### 6.2 Analytics

**Option A : Plausible (Privacy-friendly)**

```html
<!-- Dans index.html -->
<script defer data-domain="ton-domaine.com" src="https://plausible.io/js/script.js"></script>
```

**Option B : Google Analytics**

```bash
npm install react-ga4
```

```typescript
// src/utils/analytics.ts
import ReactGA from "react-ga4";

export const initGA = () => {
  ReactGA.initialize("G-XXXXXXXXXX");
};

export const logPageView = () => {
  ReactGA.send({ hitType: "pageview", page: window.location.pathname });
};
```

### 6.3 SEO

Créer `public/robots.txt` :

```
User-agent: *
Allow: /

Sitemap: https://ton-domaine.com/sitemap.xml
```

Créer `public/sitemap.xml` :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ton-domaine.com/</loc>
    <lastmod>2026-02-04</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

## ✅ Checklist Avant Déploiement

- [ ] Toutes les informations personnelles sont à jour
- [ ] Les liens GitHub/LinkedIn/Email fonctionnent
- [ ] Les images de projets sont ajoutées et optimisées
- [ ] Le CV est téléchargeable (lien mis à jour)
- [ ] Les couleurs et le design te correspondent
- [ ] Le portfolio est responsive (testé sur mobile)
- [ ] Les animations sont fluides
- [ ] Le formulaire de contact fonctionne
- [ ] Le build passe sans erreurs (`npm run build`)
- [ ] Les métadonnées SEO sont configurées (title, description)
- [ ] Le portfolio est testé sur différents navigateurs

## 🐛 Dépannage

### Erreur de build

```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Problème d'import

```typescript
// Utilise les alias de chemin
import Hero from '@components/Hero/Hero';
// au lieu de
import Hero from '../../components/Hero/Hero';
```

### Animations qui lagguent

```css
/* Forcer l'accélération GPU */
.element {
  will-change: transform;
  transform: translateZ(0);
}
```

## 📞 Support

Si tu rencontres des problèmes :

1. Vérifie la console du navigateur (F12)
2. Vérifie les logs de build sur Vercel/Netlify
3. Regarde la documentation officielle :
    - [React](https://react.dev)
    - [Vite](https://vitejs.dev)
    - [Tailwind](https://tailwindcss.com)
    - [Framer Motion](https://www.framer.com/motion/)

---

**Bon courage pour ton portfolio ! 🚀**