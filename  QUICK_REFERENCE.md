# ⚡ Quick Reference - Portfolio

## 🚀 Commandes Essentielles

```bash
# Installation
npm install

# Développement
npm run dev              # Lance le serveur de dev sur http://localhost:5173

# Build
npm run build            # Build de production dans /dist
npm run preview          # Preview du build

# Lint
npm run lint            # Vérifier le code
```

## 📂 Architecture Rapide

```
src/
├── components/         # Tous les composants React
│   ├── Hero/          # Section d'accueil
│   ├── Projects/      # Liste des projets
│   ├── About/         # À propos + timeline
│   ├── Contact/       # Formulaire de contact
│   └── layout/        # Navigation + Footer
├── pages/             # Pages de l'app
├── styles/            # CSS global
└── App.tsx            # Composant racine
```

## 🎨 Classes Tailwind Utiles

### Couleurs
```css
text-primary          /* Bleu électrique */
text-secondary        /* Orange */
text-accent-cyan      /* Cyan néon */
bg-dark              /* Fond noir */
bg-dark-100          /* Fond légèrement plus clair */
```

### Effets
```css
glass                /* Effet verre morphique */
glow-primary         /* Effet glow bleu */
gradient-text        /* Texte dégradé */
card                 /* Style carte de base */
btn-primary          /* Bouton principal */
btn-secondary        /* Bouton secondaire */
```

### Layout
```css
section-container    /* Container de section avec padding */
section-padding      /* Padding vertical de section */
```

## 🎭 Animations Framer Motion

### Fade In
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
```

### Stagger Children
```typescript
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

<motion.div variants={container} initial="hidden" animate="visible">
  {items.map(item => <motion.div variants={itemVariant} />)}
</motion.div>
```

### Hover Effect
```typescript
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
```

### Scroll Reveal
```typescript
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
>
```

## 🔧 Snippets Utiles

### Nouveau Composant
```typescript
import { motion } from 'framer-motion';

interface Props {
  // props ici
}

const ComponentName = ({ }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-xl p-6"
    >
      {/* contenu */}
    </motion.div>
  );
};

export default ComponentName;
```

### Card avec Hover
```typescript
<motion.div
  whileHover={{ scale: 1.02 }}
  className="glass rounded-xl p-6 card-hover"
>
  <h3 className="text-xl font-bold text-text-primary mb-3">
    Titre
  </h3>
  <p className="text-text-secondary">
    Description
  </p>
</motion.div>
```

### Bouton avec Icon
```typescript
import { ArrowRight } from 'lucide-react';

<button className="btn-primary flex items-center gap-2 group">
  <span>Texte</span>
  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
</button>
```

### Section Template
```typescript
<section id="section-name" className="section-padding relative">
  <div className="section-container">
    {/* Header */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <span className="font-mono text-sm text-primary px-4 py-2 bg-primary/10 rounded-full">
        &lt;Section /&gt;
      </span>
      <h2 className="text-display-md font-bold mt-6 mb-4">
        Titre <span className="gradient-text">Gradient</span>
      </h2>
      <p className="text-xl text-text-secondary max-w-3xl mx-auto">
        Description
      </p>
    </motion.div>

    {/* Content */}
    <div>
      {/* ton contenu ici */}
    </div>
  </div>
</section>
```

## 🎯 Palette de Couleurs (Hex)

```css
Primary Blue:     #0A84FF
Primary Dark:     #0066CC
Primary Light:    #5DB0FF

Secondary Orange: #FF6B35
Secondary Dark:   #E54A1A
Secondary Light:  #FF9571

Dark Background:  #0D1117
Dark-100:         #161B22
Dark-200:         #1C2128
Dark-300:         #2D333B

Accent Cyan:      #00F5D4
Accent Purple:    #9D4EDD
Accent Green:     #06FFA5

Text Primary:     #E6EDF3
Text Secondary:   #9198A1
Text Muted:       #6E7681
```

## 🔍 Icônes Lucide React

```typescript
import {
  // Navigation
  Menu, X, ChevronDown, ArrowRight,
  
  // Tech
  Code, Code2, Terminal, Database, Network, Server,
  
  // Social
  Github, Linkedin, Mail, Phone, MapPin,
  
  // Actions
  Download, ExternalLink, Send, CheckCircle,
  
  // Info
  Award, Briefcase, GraduationCap, BookOpen,
  
  // UI
  Shield, TrendingUp, Sparkles, Zap
} from 'lucide-react';
```

## 📱 Breakpoints Tailwind

```css
sm:   640px   /* Small devices */
md:   768px   /* Medium devices */
lg:   1024px  /* Large devices */
xl:   1280px  /* Extra large devices */
2xl:  1536px  /* 2X Extra large devices */
```

## 🎬 Animation Delays

```typescript
// Dans Framer Motion
transition={{ delay: 0.2 }}

// Avec Tailwind (CSS)
className="delay-200"  // 200ms
className="delay-300"  // 300ms
className="delay-400"  // 400ms
```

## 🔗 Liens Importants

- **React Docs**: https://react.dev
- **Framer Motion**: https://www.framer.com/motion/
- **Tailwind CSS**: https://tailwindcss.com
- **Lucide Icons**: https://lucide.dev
- **Vite**: https://vitejs.dev

## 🐛 Debug Rapide

### Voir les props d'un composant
```typescript
console.log('Props:', props);
```

### Vérifier le render
```typescript
useEffect(() => {
  console.log('Component rendered');
}, []);
```

### Voir l'état
```typescript
const [state, setState] = useState(initial);
useEffect(() => {
  console.log('State changed:', state);
}, [state]);
```

## 📦 Ajouter une Dépendance

```bash
# Production
npm install package-name

# Dev only
npm install -D package-name

# Exemples
npm install react-hook-form        # Formulaires
npm install @react-three/fiber     # 3D (Three.js)
npm install zustand               # State management
```

## 🚀 Performance Tips

```typescript
// Lazy loading d'images
<img loading="lazy" src="..." alt="..." />

// Memo pour éviter re-renders
const MemoizedComponent = React.memo(Component);

// useCallback pour fonctions
const handleClick = useCallback(() => {
  // action
}, [deps]);

// useMemo pour valeurs calculées
const value = useMemo(() => expensiveCalc(), [deps]);
```

## ✨ Tips Design

### Espacements cohérents
```css
gap-4    /* 16px - Petit */
gap-6    /* 24px - Moyen */
gap-8    /* 32px - Large */
gap-12   /* 48px - XL */
```

### Tailles de texte
```css
text-sm      /* 14px */
text-base    /* 16px */
text-lg      /* 18px */
text-xl      /* 20px */
text-2xl     /* 24px */
```

### Coins arrondis
```css
rounded      /* 4px */
rounded-lg   /* 8px */
rounded-xl   /* 12px */
rounded-2xl  /* 16px */
```

---

**Keep this reference nearby! 📌**