import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import ProjectCard from './ProjectCard';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: 'Dashboard Big Data - Trafic Routier',
            category: 'Big Data & Analytics',
            description: 'Système de surveillance urbaine intelligent avec traitement distribué en temps réel.',
            longDescription: 'Chaîne Big Data complète pour l\'analyse du trafic urbain avec ingestion de données temps réel, traitement distribué, et visualisation interactive des KPI.',
            tech: ['Apache Spark', 'Hadoop HDFS', 'Cassandra', 'Flask', 'Streamlit', 'Docker'],
            metrics: [
                { label: 'Events/jour', value: '0+' },
                { label: 'Nodes Spark', value: '3' },
                { label: 'API Latency', value: '200ms' },
            ],
            impact: 'Réduction de 40% du temps d\'analyse des congestions',
            image: '/projects/bigdata-dashboard.png',
            github: '#',
            demo: 'https://www.linkedin.com/posts/alphonse-sorel-evini-ngoua-0a62582aa_bigdata-dataengineering-apachespark-activity-7413298811898486784-Z1W3?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpug34B2ttbubTWE9m-vDY3doU8IXZXxZ4',
            color: 'from-primary to-accent-cyan',
            featured: true,
        },
        {
            id: 2,
            title: 'Infrastructure Réseau VLAN Entreprise',
            category: 'Infrastructure & Security',
            description: 'Architecture réseau d\'entreprise sécurisée avec segmentation VLAN complète.',
            longDescription: 'Conception et déploiement d\'une infrastructure réseau multi-couches avec segmentation VLAN, routage inter-VLAN, et politiques de sécurité granulaires.',
            tech: ['Cisco Packet Tracer', 'VLAN', 'ACL', 'NAT', 'Firewall', 'DHCP/DNS'],
            metrics: [
                { label: 'VLANs', value: '5' },
                { label: 'Règles ACL', value: '20+' },
                { label: 'Uptime', value: '99.9%' },
            ],
            impact: 'Isolation complète des flux financiers sensibles',
            image: '/projects/vlan-infrastructure.png',
            github: '#',
            demo: 'https://www.linkedin.com/posts/alphonse-sorel-evini-ngoua-0a62582aa_networking-vlan-cisco-activity-7403148163613728768-hlMG?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpug34B2ttbubTWE9m-vDY3doU8IXZXxZ4',
            color: 'from-secondary to-accent-purple',
            featured: true,
        },
        {
            id: 3,
            title: 'Plateforme Microservices de Recrutement',
            category: 'Backend Architecture',
            description: 'Application de recrutement avec architecture microservices et matching intelligent.',
            longDescription: 'Plateforme distribuée avec services d\'authentification, gestion candidatures, matching automatique candidat-poste, et API REST complète.',
            tech: ['Spring Boot', 'MySQL', 'JWT', 'REST API', 'Maven', 'Git'],
            metrics: [
                { label: 'Services', value: '4+' },
                { label: 'Endpoints', value: '10+' },
                { label: 'Match Rate', value: '85%' },
            ],
            impact: 'Automatisation du processus de matching avec algorithme intelligent',
            image: '/projects/microservices-recruitment.png',
            github: 'https://github.com/Alphonso0606/recrute_backend.git',
            demo: '#',
            color: 'from-accent-cyan to-accent-green',
            featured: true,
        },
        {
            id: 4,
            title: 'Active Directory + GPO Windows Server',
            category: 'System Administration',
            description: 'Déploiement complet d\'Active Directory avec DNS, DHCP et politiques de groupe.',
            longDescription: 'Infrastructure Windows Server 2022 complète avec gestion centralisée des identités, déploiement automatisé via GPO, et sécurisation avancée.',
            tech: ['Windows Server 2022', 'Active Directory', 'DNS', 'DHCP', 'GPO', 'PowerShell'],
            metrics: [
                { label: 'Users', value: '0+' },
                { label: 'GPO Policies', value: '0+' },
                { label: 'OUs', value: '0+' },
            ],
            impact: 'Gestion centralisée et sécurisée de l\'infrastructure IT',
            image: '/projects/active-directory.jpg',
            demo: '#',
            color: 'from-accent-purple to-primary',
            featured: false,
        },
        {
            id: 5,
            title: 'Plateforme Touristique - 2msynergy',
            category: 'Full-Stack Development',
            description: 'Application web de réservation touristique avec paiement sécurisé intégré.',
            longDescription: 'Plateforme complète permettant la réservation d\'appartements, location de voitures et voyages organisés avec système de paiement sécurisé et dashboard admin.',
            tech: ['CodeIgniter', 'MySQL'],
            metrics: [
                { label: 'Modules', value: '3' },
                { label: 'Transactions', value: 'Sécurisé' },
                { label: 'Users', value: '0+' },
            ],
            impact: 'Digitalisation complète du processus de réservation touristique',
            image: '/projects/tourism-platform.jpg',
            github: '#',
            demo: '#',
            color: 'from-secondary to-primary',
            featured: false,
        },
        {
            id: 6,
            title: 'MemoClass - Assistant Pédagogique RAG',
            category: 'AI & Machine Learning',
            description: 'Assistant pédagogique intelligent qui transforme des documents de cours en base de connaissances interrogeable par IA.',
            longDescription: 'Architecture microservices dockerisée complète : upload de documents (PDF/Word/Excel), recherche vectorielle avec ChromaDB, génération de réponses via LLM local Ollama. Optimisation RAG passant de 2min à <30s par requête.',
            tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'LangChain', 'ChromaDB', 'Ollama', 'Docker', 'WebSocket', 'Node.js'],
            metrics: [
                { label: 'Latence', value: '<30s' },
                { label: 'Services', value: '4' },
                { label: 'Perf.', value: '-75%' },
            ],
            impact: 'Réduction de 75% du temps de requête grâce au chunking et optimisation du context window',
            image: '/projects/memoclass-rag.png',
            github: 'https://github.com/Alphonso0606/edu-rag-mcp.git',
            demo: 'https://www.linkedin.com/posts/alphonse-sorel-evini-ngoua-0a62582aa_machinelearning-rag-ai-activity-7418805010077159424-fZ59?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpug34B2ttbubTWE9m-vDY3doU8IXZXxZ4',
            color: 'from-accent-purple to-accent-cyan',
            featured: true,
        },
        {
            id: 7,
            title: 'Todo App - Spring Boot + Thymeleaf',
            category: 'Backend Architecture',
            description: 'Mini API de gestion de tâches avec architecture en couches : Model, Repository, Service, Controller et interface web Thymeleaf.',
            longDescription: 'Application web Java complète illustrant les piliers de Spring Boot : POO, injection de dépendances, annotations Spring, couche données en mémoire avec Optional et Stream API, et interface web rendue côté serveur avec Thymeleaf.',
            tech: ['Java', 'Spring Boot', 'Thymeleaf', 'Spring MVC', 'Maven'],
            metrics: [
                { label: 'Couches', value: '4' },
                { label: 'Endpoints', value: '4' },
                { label: 'Stack', value: 'MVC' },
            ],
            impact: 'Démonstration complète des patterns Spring Boot : DI, Repository pattern et rendu serveur avec Thymeleaf',
            image: '/projects/todo-spring.png',
            github: 'https://github.com/Alphonso0606/TODO.git',
            demo: 'https://todo-production-92e2.up.railway.app/',
            color: 'from-accent-green to-secondary',
            featured: true,
        },
        {
            id: 8,
            title: 'Portfolio Ingénieur Civil - Next.js 3D',
            category: 'Full-Stack Development',
            description: 'Portfolio professionnel avec visualisations 3D, animations Framer Motion et architecture prête pour CMS headless.',
            longDescription: 'Application Next.js 14 avec App Router, Three.js pour les modèles 3D interactifs, smooth scrolling Lenis, et abstraction API permettant de basculer entre données locales et CMS (Sanity/Strapi) sans modifier le code.',
            tech: ['Next.js 14', 'TypeScript', 'Three.js', 'Framer Motion', 'GSAP', 'Tailwind CSS', 'Lenis', 'Vercel'],
            metrics: [
                { label: 'Sections', value: '6' },
                { label: 'Stack', value: '3D' },
                { label: 'Deploy', value: 'Vercel' },
            ],
            impact: 'Architecture modulaire prête pour CMS headless avec bascule locale/API sans modification de code',
            image: '/projects/portfolio-civil.png',
            github: 'https://github.com/Alphonso0606/portefolio-user-tite.git',
            demo: 'https://portefolio-user-tite.vercel.app/',
            color: 'from-accent-cyan to-accent-green',
            featured: false,
        },
        {
            id: 9,
            title: 'CNN Classification MNIST - Deep Learning',
            category: 'AI & Machine Learning',
            description: 'Réseau de neurones convolutif (CNN) pour la reconnaissance de chiffres manuscrits avec TensorFlow/Keras.',
            longDescription: 'Modèle CNN avec 2 couches convolutives, max pooling, dropout et dense layers. Architecture optimisée : Conv2D(32) → MaxPooling → Conv2D(64) → MaxPooling → Flatten → Dense(128) → Dropout(0.5) → Softmax(10). Early stopping pour éviter le surapprentissage.',
            tech: ['TensorFlow', 'Keras', 'Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'OpenCV'],
            metrics: [
                { label: 'Accuracy', value: '98%+' },
                { label: 'Dataset', value: '70K' },
                { label: 'Epochs', value: '<20' },
            ],
            impact: 'Reconnaissance de chiffres manuscrits avec 98%+ de précision grâce à l\'architecture CNN optimisée',
            image: '/projects/cnn-mnist.png',
            github: 'https://colab.research.google.com/drive/1L3s030oZNCyL64MLnbkB8heYL8upJ9bb?usp=sharing',
            color: 'from-accent-purple to-primary',
            featured: true,
        },
        {
            id: 10,
            title: 'Détection de Tumeurs Cérébrales - CNN Médical',
            category: 'AI & Machine Learning',
            description: 'Classification automatisée de tumeurs cérébrales (gliome, méningiome, hypophyse) à partir d\'IRM avec deep learning.',
            longDescription: 'Système de diagnostic assisté par CNN pour classifier 4 types de tumeurs cérébrales à partir d\'images IRM. Pipeline complet : recadrage automatique, normalisation, augmentation de données, architecture CNN profonde (5 couches Conv2D), callbacks (EarlyStopping, ReduceLROnPlateau), évaluation avec courbes ROC multi-classes.',
            tech: ['TensorFlow', 'Keras', 'Python', 'OpenCV', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
            metrics: [
                { label: 'Accuracy', value: '95%+' },
                { label: 'Classes', value: '4' },
                { label: 'Images', value: '3K+' },
            ],
            impact: 'Diagnostic automatisé de tumeurs cérébrales avec 95%+ de précision pour assister les radiologues dans l\'analyse IRM',
            image: '/projects/brain-tumor-cnn-fixed.png',
            github: 'https://colab.research.google.com/drive/18epU57kBP_OWAPWbSAsm5D35PqMnRDXx?usp=sharing',
            demo: 'https://www.linkedin.com/posts/alphonse-sorel-evini-ngoua-0a62582aa_ia-deeplearning-santaez-activity-7334334049819283456-eAaH?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpug34B2ttbubTWE9m-vDY3doU8IXZXxZ4',
            color: 'from-secondary to-accent-purple',
            featured: true,
        },
        {
            id: 11,
            title: 'SOC Lab - Détection de Malware avec Wazuh & Sysmon',
            category: 'Cybersecurity & Monitoring',
            description: 'Architecture de détection de menaces comportementales avec SIEM Wazuh, télémétrie avancée Sysmon et corrélation d\'événements.',
            longDescription: 'Lab cybersécurité complet simulant un SOC : déploiement Wazuh Manager (Ubuntu) + Agent + Sysmon (Windows) sous VMware. Pipeline de détection : collecte logs avancés (création processus, connexions réseau, registre), analyse comportementale, corrélation multi-événements, alerting automatique (brute force, PowerShell suspect). Architecture agent → manager → indexer (OpenSearch).',
            tech: ['Wazuh', 'Sysmon', 'OpenSearch', 'VMware', 'Ubuntu', 'Windows Server', 'PowerShell', 'SIEM', 'Blue Team'],
            metrics: [
                { label: 'Detection Rate', value: '95%+' },
                { label: 'Log Sources', value: '10+' },
                { label: 'MTTR', value: '<5min' },
            ],
            impact: 'Détection comportementale de menaces avec corrélation automatique d\'événements et réduction du temps de réponse à <5min',
            image: '/projects/wazuh-soc.png',
            demo: 'https://www.linkedin.com/posts/alphonse-sorel-evini-ngoua-0a62582aa_cybersaezcuritaez-blueteam-soc-activity-7433320541085884416-QxwQ?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpug34B2ttbubTWE9m-vDY3doU8IXZXxZ4',
            color: 'from-accent-purple to-secondary',
            featured: true,
        },
        {
            id: 12,
            title: 'Pipeline ML - Détection de Malwares EMBER 2018',
            category: 'AI & Machine Learning',
            description: 'Pipeline complet de détection de malwares par analyse statique de fichiers PE, entraîné sur 600 000 samples réels du benchmark EMBER 2018.',
            longDescription: 'Pipeline end-to-end : extraction de 36 features PE (entropie, imports, sections, ratios dérivés), preprocessing sans data leakage, validation croisée stratifiée 5 folds, LightGBM avec threshold calibré par F2-score sous contrainte FPR, analyse SHAP pour l\'explainabilité. AUC-ROC 0.984, recall malwares 96%, 1.98% de faux négatifs sur 10 000 samples de test.',
            tech: ['Python', 'LightGBM', 'SHAP', 'Scikit-learn', 'Pandas', 'NumPy', 'Google Colab', 'EMBER 2018'],
            metrics: [
                { label: 'AUC-ROC', value: '0.984' },
                { label: 'Recall', value: '96%' },
                { label: 'Samples', value: '600K' },
            ],
            impact: 'Détection statique de malwares avec 96% de recall et pipeline production-ready avec calibration du threshold selon les contraintes métier SOC',
            image: '/projects/roc_curve.png',
            github: 'https://colab.research.google.com/drive/1qqyyw1_0NfpiyOQLIOUsvQbYe3_U7sxB?usp=sharing',
            demo: 'https://www.linkedin.com/posts/alphonse-sorel-evini-ngoua-0a62582aa_machinelearning-cybersecurity-malwaredetection-activity-7436305984085647360-G8fl?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEpug34B2ttbubTWE9m-vDY3doU8IXZXxZ4',
            color: 'from-accent-green to-accent-purple',
            featured: true,
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    return (
        <section id="projects" className="section-padding relative">
            <div className="section-container">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-4 py-2 bg-primary/10 rounded-full">
              &lt;Portfolio /&gt;
            </span>
                    </div>
                    <h2 className="text-display-md font-bold mb-6">
                        <span className="gradient-text">Systèmes</span> & Projets
                    </h2>
                    <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                        De l'infrastructure réseau aux applications distribuées,
                        découvrez comment je conçois des systèmes robustes et scalables.
                    </p>
                </motion.div>

                {/* Featured Projects */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-8 mb-16"
                >
                    {projects
                        .filter((p) => p.featured)
                        .map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} featured />
                        ))}
                </motion.div>

                {/* Other Projects Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {projects
                        .filter((p) => !p.featured)
                        .map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                </motion.div>

                {/* View All Projects CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="text-center mt-16"
                >
                    <a
                        href="https://github.com/Alphonso0606?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 btn-secondary group"
                    >
                        <Github className="group-hover:rotate-12 transition-transform" size={20} />
                        Voir tous les projets sur GitHub
                        <ExternalLink size={16} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;