import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Code, Database, Network, Shield } from 'lucide-react';

const Hero = () => {
    const [terminalText, setTerminalText] = useState('');
    const fullText = 'Building resilient distributed systems...';

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setTerminalText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 80);
        return () => clearInterval(timer);
    }, []);

    // Positions fixes pour éviter window.innerWidth (problème SSR/hydration)
    const nodes = [
        { x: '10%', y: '20%' }, { x: '85%', y: '15%' }, { x: '50%', y: '10%' },
        { x: '25%', y: '70%' }, { x: '75%', y: '60%' }, { x: '90%', y: '80%' },
        { x: '5%',  y: '50%' }, { x: '60%', y: '85%' }, { x: '35%', y: '40%' },
        { x: '70%', y: '30%' },
    ];

    const techStack = [
        { icon: Code,     label: 'Full-Stack',     color: 'text-primary' },
        { icon: Database, label: 'Big Data',        color: 'text-secondary' },
        { icon: Network,  label: 'Infrastructure',  color: 'text-accent-cyan' },
        { icon: Shield,   label: 'Security',        color: 'text-accent-purple' },
    ];

    const stats = [
        { label: 'Projets',          value: '10+', icon: Code },
        { label: 'Technologies',     value: '20+', icon: Database },
        { label: 'Certifications',   value: '4',   icon: Shield },
        { label: "Années d'étude",   value: '5',   icon: Network },
    ];

    const scrollToProjects = () => {
        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="hero" className="relative flex flex-col min-h-screen overflow-hidden">
            {/* Background Nodes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {nodes.map((pos, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-primary/20 rounded-full"
                        style={{ left: pos.x, top: pos.y }}
                        animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.4, 1] }}
                        transition={{
                            duration: 3 + i * 0.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            {/* Main Content — flex-1 pour prendre l'espace sans chevauchement */}
            <div className="flex-1 flex items-center justify-center relative z-10 py-20">
                <div className="section-container w-full max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        {/* Terminal Badge */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block mb-6"
                        >
                            <div className="glass rounded-lg px-4 py-2 font-mono text-sm text-accent-cyan">
                                <span className="text-accent-green">→</span> system.initialize()
                            </div>
                        </motion.div>

                        {/* Name */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-display-md md:text-display-lg font-bold mb-4"
                        >
                            <span className="text-text-primary">Alphonse Sorel</span>
                            <br />
                            <span className="gradient-text">Evini Ngoua</span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="mb-8"
                        >
                            <h2 className="text-xl md:text-2xl font-mono font-semibold text-text-secondary mb-3">
                                Infrastructure Engineer & System Architect
                            </h2>
                            <div className="h-1 w-32 bg-gradient-to-r from-primary via-accent-cyan to-secondary mx-auto rounded-full" />
                        </motion.div>

                        {/* Terminal Tagline */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="glass rounded-xl p-6 max-w-2xl mx-auto mb-10"
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                </div>
                                <span className="font-mono text-xs text-text-muted">terminal</span>
                            </div>
                            <p className="font-mono text-base md:text-lg text-text-primary text-left">
                                <span className="text-accent-green">$ </span>
                                {terminalText}
                                <span className="animate-pulse">|</span>
                            </p>
                            <p className="text-text-secondary mt-3 text-left text-sm">
                                Systèmes distribués robustes pour environnements critiques — avec une obsession :
                                <span className="text-primary font-semibold"> fiabilité</span>,{' '}
                                <span className="text-secondary font-semibold">scalabilité</span>,{' '}
                                <span className="text-accent-cyan font-semibold">sécurité</span>.
                            </p>
                        </motion.div>

                        {/* Tech Stack */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                            className="flex flex-wrap justify-center gap-6 mb-10"
                        >
                            {techStack.map((tech, index) => (
                                <motion.div
                                    key={tech.label}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.1 + index * 0.1 }}
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="flex flex-col items-center gap-2 group cursor-pointer"
                                >
                                    <div className={`p-3 rounded-xl glass group-hover:shadow-glow-primary transition-all duration-300 ${tech.color}`}>
                                        <tech.icon size={28} />
                                    </div>
                                    <span className="text-xs font-mono text-text-secondary group-hover:text-text-primary transition-colors">
                                        {tech.label}
                                    </span>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.3 }}
                            className="flex flex-wrap justify-center gap-4 mb-10"
                        >
                            <button onClick={scrollToProjects} className="btn-primary">
                                Explorer mes systèmes
                            </button>
                            <a href="#contact" className="btn-secondary">
                                Discutons de votre projet
                            </a>
                        </motion.div>

                        {/* Scroll Indicator */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.8 }}
                            onClick={scrollToProjects}
                        >
                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-text-secondary hover:text-primary transition-colors"
                            >
                                <ChevronDown size={28} />
                            </motion.div>
                        </motion.button>
                    </motion.div>
                </div>
            </div>

            {/* Stats Bar — en bas, dans le flux normal (plus de absolute) */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="relative z-10 glass border-t border-dark-300/50"
            >
                <div className="section-container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-5">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.6 + index * 0.1 }}
                                className="text-center group cursor-default"
                            >
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <stat.icon className="text-primary group-hover:text-accent-cyan transition-colors" size={18} />
                                    <p className="text-2xl font-bold text-text-primary group-hover:text-primary transition-colors">
                                        {stat.value}
                                    </p>
                                </div>
                                <p className="text-xs text-text-secondary font-mono">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;