export const DOMAINS = {
    ia: 'IA & Data',
    archi: 'Architecture logicielle',
    infra: 'Infra & sécurité',
    metier: 'Outils métier & BI',
    creatif: '3D & jeu',
} as const;

export type Domain = keyof typeof DOMAINS;

export interface Project {
    slug: string;
    code: string;
    title: string;
    domain: Domain;
    year: string;
    context: string;
    summary: string;
    details: string[];
    stack: string[];
    figures?: { label: string; value: string }[];
    image?: string;
    links: { label: string; href: string }[];
    featured?: boolean;
}

const li = (path: string) => `https://www.linkedin.com/posts/alphonse-sorel-evini-ngoua-0a62582aa_${path}`;

const list: Omit<Project, 'code'>[] = [
    // ─── Projets phares ────────────────────────────────────────────────
    {
        slug: 'ecia-assist',
        title: 'ECIA ASSIST : assistant IA d\'entreprise pour COMILOG',
        domain: 'ia',
        year: '2026',
        context: 'COMILOG · stage PFE et suite',
        summary:
            "Mon projet principal chez COMILOG. Au départ, c'est un chatbot RAG qui tourne entièrement en local pour les RH et la production. Il est ensuite devenu un assistant d'entreprise qui passe au cloud avec Dust, contrôle les accès par département et interroge aussi les données de pilotage.",
        details: [
            'Socle RAG local : Ollama avec Mistral, embeddings bge-m3, index ChromaDB, reranker et cache multi-niveaux, puis passage au cloud avec Dust.',
            "Sécurité : RBAC par département et authentification unique (SSO) via Entra ID / Active Directory.",
            'Chat vocal et voie analytique : questions sur le modèle sémantique Power BI et sur SharePoint, diagnostic de la chaîne de valeur.',
            'Intégration de la GMAO, tests en conditions réelles sur le site de Moanda, puis passation aux équipes.',
            'Pilotage du projet : cahier des charges, mandat de projet, planning Gantt et mémoire de fin d\'études.',
        ],
        stack: ['Ollama', 'Mistral', 'bge-m3', 'ChromaDB', 'Reranker', 'Dust', 'Entra ID / AD', 'Power BI', 'SharePoint'],
        links: [],
        featured: true,
    },
    {
        slug: 'moov-assist',
        title: 'Moov Assist : moteur RAG multilingue et vocal',
        domain: 'ia',
        year: '2026',
        context: 'SmartANDJ AI Technologies',
        summary:
            "Moteur RAG de l'assistant conversationnel Moov Assist, prototype destiné à Moov Money (Gabon). Il répond en français, en fang et en omyènè, deux langues surtout orales et peu dotées en données.",
        details: [
            'Recherche hybride : embeddings denses multilingual-e5-large et BM25 fusionnés dans Qdrant (RRF), puis reranking par cross-encoder Jina v2.',
            'Recherche en espace orthographique normalisé (mǒn → mon) pour encaisser les transcriptions vocales sans diacritiques, génération sur le texte original.',
            'Chaîne voix-à-voix : ASR Whisper → RAG → TTS. LLM interchangeable (Claude, GPT, Mistral, Ollama) par simple configuration.',
            'Embeddings et reranker en ONNX via FastEmbed : pas de PyTorch, démarrage rapide, vectorisation sans clé API.',
        ],
        stack: ['FastAPI', 'LlamaIndex', 'Qdrant', 'FastEmbed / ONNX', 'Whisper', 'Next.js', 'Docker'],
        links: [],
        featured: true,
    },
    {
        slug: 'ecia-memory',
        title: 'ECIA Memory : mémoire documentaire pour COMILOG',
        domain: 'ia',
        year: '2026',
        context: 'COMILOG · en cours',
        summary:
            "Assistant qui interroge les archives documentaires de l'entreprise et cite ses sources, incarné par une mascotte 3D animée. L'architecture a été validée avant la première ligne de code, et le projet avance phase par phase.",
        details: [
            'Back-end FastAPI en couches à dépendances à sens unique : api → services → sécurité, dépôts, RAG, LLM.',
            'LLMRouter : OpenAI en fournisseur principal, bascule automatique vers Anthropic sur échec technique (délai, 5xx, limitation de débit).',
            'Index vectoriel ChromaDB derrière une abstraction VectorIndex ; SQLite en développement, PostgreSQL en production via SQLAlchemy et Alembic.',
            'Front React 19 et React Three Fiber, avec la mascotte pilotée par état (repos, réflexion, joie…). Tests Playwright et Vitest.',
        ],
        stack: ['FastAPI', 'SQLAlchemy', 'ChromaDB', 'OpenAI', 'Anthropic', 'React 19', 'React Three Fiber', 'Playwright'],
        image: '/projects/ecia-memory.jpg',
        links: [],
        featured: true,
    },
    {
        slug: 'comilog-mascot',
        title: 'Mascotte IA COMILOG, modélisée par script',
        domain: 'creatif',
        year: '2026',
        context: 'COMILOG',
        summary:
            "À partir d'une simple illustration 2D, j'ai construit la mascotte 3D de l'assistant entièrement en Python dans Blender : modélisation, rig, expressions et lipsync, prête pour le web.",
        details: [
            'Analyse de la référence (proportions, palette mesurée au pixel), puis casque et tête générés et ajustés par scripts reproductibles.',
            'Rig de la mâchoire, des yeux, de la bouche et de la tête ; expressions et visèmes pour la synchronisation labiale.',
            'Chaque phase est documentée, auditée, sauvegardée et validée sur des planches de rendus avant de passer à la suivante.',
            "Export glTF intégré dans ECIA Memory : 19 animations et 11 morph targets.",
        ],
        stack: ['Blender 5.3', 'Python (bpy)', 'Rigging', 'Shape keys', 'glTF', 'Pillow'],
        figures: [
            { label: 'animations', value: '19' },
            { label: 'morph targets', value: '11' },
        ],
        image: '/projects/comilog-mascot.jpg',
        links: [],
        featured: true,
    },
    {
        slug: 'memoclass',
        title: 'MemoClass : assistant pédagogique RAG',
        domain: 'ia',
        year: '2026',
        context: 'Projet personnel',
        summary:
            'Transforme des supports de cours (PDF, Word, Excel) en base de connaissances interrogeable, avec un LLM qui tourne en local.',
        details: [
            'Microservices dockerisés : front React, back Node.js, service RAG en FastAPI, échanges temps réel par WebSocket.',
            'Recherche vectorielle ChromaDB et génération via Ollama, sans dépendance à une API externe.',
            "Travail sur le découpage des documents et la taille du contexte : le temps de réponse passe d'environ 2 minutes à moins de 30 secondes.",
        ],
        stack: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'LangChain', 'ChromaDB', 'Ollama', 'Docker'],
        figures: [
            { label: 'avant', value: '~2 min' },
            { label: 'après', value: '<30 s' },
        ],
        image: '/projects/memoclass-rag.png',
        links: [
            { label: 'Code', href: 'https://github.com/Alphonso0606/edu-rag-mcp' },
            { label: 'Présentation', href: li('machinelearning-rag-ai-activity-7418805010077159424-fZ59') },
        ],
        featured: true,
    },
    {
        slug: 'ember',
        title: 'Détection de malwares sur EMBER 2018',
        domain: 'ia',
        year: '2026',
        context: 'Projet personnel',
        summary:
            "Pipeline de détection de malwares par analyse statique de fichiers PE, entraîné sur les 600 000 échantillons du benchmark EMBER 2018.",
        details: [
            '36 caractéristiques PE (entropie, imports, sections, ratios dérivés) et preprocessing sans fuite de données.',
            'LightGBM, validation croisée stratifiée en 5 plis, seuil calibré au F2-score sous contrainte de faux positifs.',
            'Explicabilité avec SHAP pour justifier chaque alerte auprès d\'un analyste SOC.',
            'Modèle exposé par une API et couplé aux logs Wazuh pour analyser les fichiers remontés par le SOC.',
        ],
        stack: ['Python', 'LightGBM', 'SHAP', 'scikit-learn', 'Pandas', 'API REST', 'Wazuh'],
        figures: [
            { label: 'AUC-ROC', value: '0,984' },
            { label: 'rappel malwares', value: '96 %' },
            { label: 'échantillons', value: '600 k' },
        ],
        image: '/projects/roc_curve.png',
        links: [
            { label: 'Notebook', href: 'https://colab.research.google.com/drive/1qqyyw1_0NfpiyOQLIOUsvQbYe3_U7sxB?usp=sharing' },
            { label: 'Présentation', href: li('machinelearning-cybersecurity-malwaredetection-activity-7436305984085647360-G8fl') },
        ],
        featured: true,
    },
    {
        slug: 'bigdata-trafic',
        title: 'Big Data : analyse du trafic routier',
        domain: 'ia',
        year: '2026',
        context: 'Projet académique',
        summary:
            "Chaîne Big Data complète pour l'analyse du trafic urbain : ingestion, traitement distribué et tableau de bord des indicateurs.",
        details: [
            'Stockage HDFS, traitements Spark sur un cluster de 3 nœuds, persistance dans Cassandra.',
            'API Flask et tableau de bord Streamlit pour suivre les congestions.',
            "L'ensemble est conteneurisé avec Docker.",
        ],
        stack: ['Apache Spark', 'Hadoop HDFS', 'Cassandra', 'Flask', 'Streamlit', 'Docker'],
        image: '/projects/bigdata-dashboard.png',
        links: [{ label: 'Présentation', href: li('bigdata-dataengineering-apachespark-activity-7413298811898486784-Z1W3') }],
        featured: true,
    },

    // ─── Autres réalisations ───────────────────────────────────────────
    {
        slug: 'parc-lld',
        title: 'Rapport Power BI « Parc LLD »',
        domain: 'metier',
        year: '2026',
        context: 'COMILOG',
        summary:
            "Suivi des véhicules en location longue durée à partir de l'API de télématique Galooli. J'ai consolidé cinq fichiers de flotte en un seul référentiel et ajouté une page « Suivi par trajets » qui détecte les écarts de circulation nocturne.",
        details: [],
        stack: ['Power BI', 'Power Query', 'DAX', 'API Galooli'],
        figures: [
            { label: 'véhicules', value: '264' },
            { label: 'fichiers consolidés', value: '5' },
        ],
        links: [],
    },
    {
        slug: 'monitoring-instruments',
        title: 'Interface de monitoring des instruments',
        domain: 'metier',
        year: '2026',
        context: 'COMILOG',
        summary:
            "Interface de suivi des instruments de mesure sur trois sites : Okouma, Bangobé et Pointe A. L'ancienne section « Bassins » est devenue « Monitoring » et couvre désormais tous les instruments.",
        details: [],
        stack: ['Tableau de bord', 'Données capteurs'],
        figures: [{ label: 'sites', value: '3' }],
        links: [],
    },
    {
        slug: 'transcription-teams',
        title: 'Comptes rendus de réunions Teams automatisés',
        domain: 'ia',
        year: '2026',
        context: 'COMILOG',
        summary:
            "Transforme l'enregistrement d'une réunion Teams en compte rendu Word au format imposé par l'entreprise. Transcription et rédaction se font avec un modèle local, sur un serveur sans GPU.",
        details: [],
        stack: ['Transcription locale', 'LLM local', 'CPU uniquement', 'Word (.docx)', 'Microsoft Teams'],
        links: [],
    },
    {
        slug: 'ecia-data',
        title: 'ECIA Data : application de données interne',
        domain: 'archi',
        year: '2026',
        context: 'COMILOG',
        summary:
            "Application Django interne, hébergée sur un serveur de l'entreprise. Prochaines étapes : la brancher sur ECIA ASSIST / Dust et faire passer son cycle de développement sur Azure DevOps.",
        details: [],
        stack: ['Django', 'Python', 'Dust', 'Azure DevOps'],
        links: [],
    },
    {
        slug: 'ecia-workflow',
        title: 'ECIA Workflow : circuits de validation',
        domain: 'archi',
        year: '2026',
        context: 'COMILOG',
        summary:
            "Création de workflows et suivi des validations, étape par étape. J'ai aussi préparé la demande de compte de service Active Directory nécessaire à son intégration.",
        details: [],
        stack: ['Workflows', 'Active Directory', 'Compte de service'],
        links: [],
    },
    {
        slug: 'ecia-talent',
        title: 'ECIA Talent & Career : carrières et coaching par IA',
        domain: 'ia',
        year: '2026',
        context: 'COMILOG',
        summary:
            "Gestion des carrières des collaborateurs, avec un coaching assisté par IA. Comme pour ECIA Workflow, j'ai préparé la demande de compte de service Active Directory.",
        details: [],
        stack: ['IA générative', 'RH', 'Active Directory'],
        links: [],
    },
    {
        slug: 'archives-qui-parlent',
        title: '« Les archives qui parlent » : un RAG pour les archives',
        domain: 'ia',
        year: '2026',
        context: 'COMILOG · proposition',
        summary:
            "Idée d'assistant RAG pour le service des archives, branché sur les fonds EAS et StarsGED. Je l'ai présentée sous forme de pitch, aux couleurs du groupe Eramet.",
        details: [],
        stack: ['RAG', 'EAS', 'StarsGED', 'Pitch'],
        links: [],
    },
    {
        slug: 'qualite-air',
        title: 'Liste SharePoint « Qualité de l\'air »',
        domain: 'metier',
        year: '2026',
        context: 'COMILOG',
        summary:
            "Suivi des dépassements de seuils de qualité de l'air. Les restrictions du tenant m'ont obligé à créer les colonnes à la main plutôt que par script.",
        details: [],
        stack: ['SharePoint Online', 'Microsoft 365'],
        links: [],
    },
    {
        slug: 'chantiers-dsg',
        title: 'Architecture Entra ID + Graph et gouvernance des déploiements',
        domain: 'archi',
        year: '2026',
        context: 'COMILOG · en réflexion',
        summary:
            "Deux chantiers en cadrage. D'un côté, une nouvelle application bâtie sur Entra ID et Microsoft Graph, synchronisée avec SharePoint. De l'autre, une proposition de gouvernance du développement et du déploiement sur les serveurs de la DSG.",
        details: [],
        stack: ['Entra ID', 'Microsoft Graph', 'SharePoint', 'Gouvernance'],
        links: [],
    },
    {
        slug: 'ghi-fes',
        title: 'Prédiction du rayonnement solaire (GHI) à Fès',
        domain: 'ia',
        year: '2025',
        context: 'Projet académique',
        summary:
            "Application qui prédit le rayonnement global horizontal (GHI) à Fès. Elle compare trois modèles, Random Forest, XGBoost et LSTM, servis par une API FastAPI et affichés dans une interface React.",
        details: [],
        stack: ['FastAPI', 'React', 'Random Forest', 'XGBoost', 'LSTM'],
        figures: [{ label: 'modèles comparés', value: '3' }],
        links: [],
    },
    {
        slug: 'sgann',
        title: 'SGANN : actes de naissance numériques au Gabon',
        domain: 'archi',
        year: '2025',
        context: 'Concept',
        summary:
            "Concept de système de gestion numérique des actes de naissance au Gabon : une API NestJS, une base PostgreSQL gérée avec Prisma, une interface web React et une application de bureau Electron.",
        details: [],
        stack: ['NestJS', 'PostgreSQL', 'Prisma', 'React', 'Electron'],
        links: [],
    },
    {
        slug: 'recrutement',
        title: 'Plateforme de recrutement en microservices',
        domain: 'archi',
        year: '2025',
        context: 'Projet académique',
        summary:
            'Services d\'authentification, de gestion des candidatures et de rapprochement candidat-poste, exposés en API REST et consommés par un front Angular.',
        details: [],
        stack: ['Spring Boot', 'MySQL', 'JWT', 'Angular', 'Maven'],
        image: '/projects/microservices-recruitment.png',
        links: [
            { label: 'Back-end', href: 'https://github.com/Alphonso0606/recrute_backend' },
            { label: 'Front-end', href: 'https://github.com/Alphonso0606/recuitementFrontend' },
        ],
    },
    {
        slug: 'tourisme',
        title: 'Plateforme de réservation touristique',
        domain: 'archi',
        year: '2025',
        context: 'Stage · 2msynergy',
        summary:
            "Réservation d'appartements, location de voitures et voyages organisés, avec paiement sécurisé et back-office d'administration.",
        details: [],
        stack: ['CodeIgniter', 'PHP', 'MySQL'],
        links: [],
    },
    {
        slug: 'soc-wazuh',
        title: 'SOC lab : détection avec Wazuh et Sysmon',
        domain: 'infra',
        year: '2026',
        context: 'Projet personnel',
        summary:
            'Mini-SOC sous VMware : Wazuh Manager sur Ubuntu, agent et Sysmon sur Windows. Les règles corrèlent les événements pour lever des alertes sur le brute force ou un PowerShell suspect.',
        details: [],
        stack: ['Wazuh', 'Sysmon', 'OpenSearch', 'VMware', 'Ubuntu', 'Windows Server'],
        image: '/projects/wazuh-soc.png',
        links: [{ label: 'Présentation', href: li('cybersaezcuritaez-blueteam-soc-activity-7433320541085884416-QxwQ') }],
    },
    {
        slug: 'vlan',
        title: "Réseau d'entreprise segmenté en VLAN",
        domain: 'infra',
        year: '2025',
        context: 'Projet académique',
        summary:
            "Architecture réseau multi-couches : 5 VLAN, routage inter-VLAN, ACL, NAT, DHCP et DNS, avec isolation des flux sensibles.",
        details: [],
        stack: ['Cisco Packet Tracer', 'VLAN', 'ACL', 'NAT', 'DHCP / DNS'],
        image: '/projects/vlan-infrastructure.png',
        links: [{ label: 'Présentation', href: li('networking-vlan-cisco-activity-7403148163613728768-hlMG') }],
    },
    {
        slug: 'active-directory',
        title: 'Active Directory et GPO sous Windows Server',
        domain: 'infra',
        year: '2025',
        context: 'Projet académique',
        summary:
            "Gestion centralisée des identités sous Windows Server 2022 : AD DS, DNS, DHCP, unités d'organisation et stratégies de groupe automatisées en PowerShell.",
        details: [],
        stack: ['Windows Server 2022', 'Active Directory', 'GPO', 'PowerShell'],
        links: [],
    },
    {
        slug: 'tumeurs',
        title: 'Classification de tumeurs cérébrales sur IRM',
        domain: 'ia',
        year: '2025',
        context: 'Projet personnel',
        summary:
            'CNN profond pour distinguer gliome, méningiome, tumeur hypophysaire et absence de tumeur, avec recadrage automatique, augmentation de données et courbes ROC multi-classes.',
        details: [],
        stack: ['TensorFlow', 'Keras', 'OpenCV', 'scikit-learn'],
        figures: [
            { label: 'précision', value: '95 %+' },
            { label: 'classes', value: '4' },
        ],
        image: '/projects/brain-tumor-cnn-fixed.png',
        links: [
            { label: 'Notebook', href: 'https://colab.research.google.com/drive/18epU57kBP_OWAPWbSAsm5D35PqMnRDXx?usp=sharing' },
            { label: 'Présentation', href: li('ia-deeplearning-santaez-activity-7334334049819283456-eAaH') },
        ],
    },
    {
        slug: 'mnist',
        title: 'Reconnaissance de chiffres manuscrits (MNIST)',
        domain: 'ia',
        year: '2025',
        context: 'Projet personnel',
        summary: 'CNN à deux couches convolutives, dropout et early stopping, entraîné sur les 70 000 images de MNIST.',
        details: [],
        stack: ['TensorFlow', 'Keras', 'NumPy', 'Matplotlib'],
        figures: [{ label: 'précision', value: '98 %+' }],
        image: '/projects/cnn-mnist.png',
        links: [{ label: 'Notebook', href: 'https://colab.research.google.com/drive/1L3s030oZNCyL64MLnbkB8heYL8upJ9bb?usp=sharing' }],
    },
    {
        slug: 'cube-runner',
        title: 'Cube Runner, un jeu qui tourne dans Blender',
        domain: 'creatif',
        year: '2026',
        context: 'Projet personnel',
        summary:
            "Jeu d'arcade à trois voies codé en Python dans Blender, sans moteur de jeu : boucle de jeu dans un opérateur modal, collisions, sauts, difficulté progressive, HUD et record sauvegardé.",
        details: [],
        stack: ['Blender 5.3', 'Python (bpy)', 'bmesh', 'blf / gpu'],
        image: '/projects/cube-runner.jpg',
        links: [],
    },
    {
        slug: 'portfolio-civil',
        title: 'Portfolio 3D pour un ingénieur civil',
        domain: 'archi',
        year: '2026',
        context: 'Site vitrine',
        summary:
            'Site Next.js 14 avec modèles 3D interactifs, et une couche de données qui passe des fichiers locaux à un CMS headless sans toucher aux composants.',
        details: [],
        stack: ['Next.js', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS', 'Vercel'],
        image: '/projects/portfolio-civil.png',
        links: [
            { label: 'Site', href: 'https://portefolio-user-tite.vercel.app/' },
            { label: 'Code', href: 'https://github.com/Alphonso0606/portefolio-user-tite' },
        ],
    },
    {
        slug: 'todo-spring',
        title: 'Todo App en Spring Boot',
        domain: 'archi',
        year: '2025',
        context: 'Projet personnel',
        summary: 'Architecture en couches (modèle, dépôt, service, contrôleur), injection de dépendances et rendu serveur Thymeleaf. Déployée sur Railway.',
        details: [],
        stack: ['Java', 'Spring Boot', 'Spring MVC', 'Thymeleaf'],
        image: '/projects/todo-spring.png',
        links: [
            { label: 'Démo', href: 'https://todo-production-92e2.up.railway.app/' },
            { label: 'Code', href: 'https://github.com/Alphonso0606/TODO' },
        ],
    },
];

export const projects: Project[] = list.map((p, i) => ({ ...p, code: `P-${String(i + 1).padStart(2, '0')}` }));
