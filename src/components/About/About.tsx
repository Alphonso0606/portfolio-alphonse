import { motion } from 'framer-motion';
import { Award, BookOpen, Briefcase, Code2, GraduationCap, MapPin } from 'lucide-react';

const About = () => {
    const timeline = [
        {
            year: '2021-2023',
            title: 'DUT Génie Informatique',
            institution: 'École Supérieure de Technologie de Laâyoune',
            location: 'Maroc',
            icon: BookOpen,
            description: 'Formation technique en développement web/mobile, administration systèmes et réseaux.',
        },
        {
            year: '2023-2026',
            title: 'Ingénieur d\'État en Génie Informatique',
            institution: 'Université Privée de Fès (UPF)',
            location: 'Fès, Maroc',
            icon: GraduationCap,
            description: 'Spécialisation en architectures distribuées, microservices, Big Data et cybersécurité.',
        },
        {
            year: 'Juil-Sept 2024',
            title: 'Stagiaire Développeur',
            institution: 'Cabinet Consulting Expro',
            location: 'Libreville, Gabon',
            icon: Briefcase,
            description: 'Développement d\'application mobile de location de voitures avec fonctionnalités avancées.',
        },
        {
            year: 'Juil-Sept 2025',
            title: 'Développeur Full Stack',
            institution: '2msynergy',
            location: 'Kénitra, Maroc',
            icon: Code2,
            description: 'Plateforme de réservation touristique avec architecture microservices et paiement sécurisé.',
        },
        {
            year: 'Fév 2026',
            title: 'Stage PFE',
            institution: 'À définir',
            location: 'Votre entreprise ?',
            icon: Award,
            description: 'Recherche d\'opportunité dans environnement structuré (audit, conseil, finance, secteur public).',
            isFuture: true,
        },
    ];

    const certifications = [
        { name: 'IBM AI Analyst Certificate', year: '2025', issuer: 'IBM' },
        { name: 'Intro to Cybersecurity', year: '2025', issuer: 'Cisco' },
        { name: 'Business Intelligence Expert', year: '2025', issuer: 'Coursera' },
        { name: 'Java Fundamentals', year: '2024', issuer: 'Coursera' },
    ];

    const values = [
        {
            title: 'Fiabilité',
            description: 'Systèmes robustes qui fonctionnent en production, pas seulement en démo.',
            color: 'from-primary to-accent-cyan',
        },
        {
            title: 'Scalabilité',
            description: 'Architectures pensées pour grandir avec les besoins métier.',
            color: 'from-secondary to-accent-purple',
        },
        {
            title: 'Sécurité',
            description: 'Protection des données et des accès au cœur de chaque décision technique.',
            color: 'from-accent-cyan to-accent-green',
        },
    ];

    return (
        <section id="about" className="section-padding relative">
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
              &lt;About /&gt;
            </span>
                    </div>
                    <h2 className="text-display-md font-bold mb-6">
                        Ingénieur <span className="gradient-text">Infrastructure</span>
                    </h2>
                </motion.div>

                {/* Philosophy */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass rounded-2xl p-8 md:p-12 mb-16 max-w-4xl mx-auto"
                >
                    <div className="prose prose-invert max-w-none">
                        <p className="text-lg text-text-secondary leading-relaxed mb-6">
                            Je ne code pas juste des applications — <span className="text-primary font-semibold">je conçois des systèmes</span>.
                            Mon approche ingénieur me pousse à toujours penser : scalabilité, sécurité, maintenabilité.
                        </p>
                        <p className="text-lg text-text-secondary leading-relaxed mb-6">
                            Formé à l'architecture distribuée et aux infrastructures critiques, je cherche à contribuer à
                            des projets où la robustesse technique n'est pas une option, mais une <span className="text-secondary font-semibold">exigence</span> :
                            audit IT, conseil en transformation digitale, systèmes financiers, infrastructures publiques.
                        </p>
                        <p className="text-lg text-text-primary font-medium">
                            Actuellement en recherche de <span className="gradient-text">stage PFE (février 2026)</span> pour
                            mettre mes compétences au service d'un environnement exigeant.
                        </p>
                    </div>
                </motion.div>

                {/* Core Values */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-6 mb-16"
                >
                    {values.map((value, index) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass rounded-xl p-6 hover:shadow-glow-primary transition-all duration-300 group"
                        >
                            <div className={`w-full h-1 bg-gradient-to-r ${value.color} rounded-full mb-4`} />
                            <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors">
                                {value.title}
                            </h3>
                            <p className="text-text-secondary text-sm">
                                {value.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Timeline */}
                <div className="mb-16">
                    <h3 className="text-2xl font-bold text-text-primary mb-8 text-center">
                        Parcours
                    </h3>
                    <div className="relative max-w-4xl mx-auto">
                        {/* Vertical Line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent-cyan" />

                        {/* Timeline Items */}
                        <div className="space-y-8">
                            {timeline.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-20"
                                >
                                    {/* Icon */}
                                    <div className={`absolute left-4 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center ${
                                        item.isFuture
                                            ? 'bg-gradient-to-br from-secondary to-accent-purple'
                                            : 'bg-gradient-to-br from-primary to-accent-cyan'
                                    } shadow-lg`}>
                                        <item.icon size={16} className="text-white" />
                                    </div>

                                    {/* Content */}
                                    <div className={`glass rounded-xl p-6 hover:shadow-glow-primary transition-all duration-300 ${
                                        item.isFuture ? 'border-2 border-secondary/50' : ''
                                    }`}>
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="font-mono text-sm text-primary font-bold">
                        {item.year}
                      </span>
                                            {item.isFuture && (
                                                <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30">
                          Disponible
                        </span>
                                            )}
                                        </div>
                                        <h4 className="text-xl font-bold text-text-primary mb-2">
                                            {item.title}
                                        </h4>
                                        <div className="flex items-center gap-2 text-text-secondary mb-3">
                                            <span className="font-medium">{item.institution}</span>
                                            <span className="text-text-muted">•</span>
                                            <div className="flex items-center gap-1">
                                                <MapPin size={14} />
                                                <span className="text-sm">{item.location}</span>
                                            </div>
                                        </div>
                                        <p className="text-text-secondary text-sm">
                                            {item.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Certifications */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <h3 className="text-2xl font-bold text-text-primary mb-8 text-center">
                        Certifications
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={cert.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass rounded-lg p-4 flex items-center gap-4 hover:shadow-glow-primary transition-all duration-300"
                            >
                                <div className="p-3 rounded-lg bg-primary/10">
                                    <Award className="text-primary" size={24} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-text-primary text-sm mb-1">
                                        {cert.name}
                                    </h4>
                                    <div className="flex items-center gap-2 text-xs text-text-secondary">
                                        <span>{cert.issuer}</span>
                                        <span className="text-text-muted">•</span>
                                        <span className="text-primary font-mono">{cert.year}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;