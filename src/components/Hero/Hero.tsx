import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Code, Database, Network, Shield, Cpu } from 'lucide-react';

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

    const nodes = [
        { x: '10%', y: '20%' }, { x: '85%', y: '15%' }, { x: '50%', y: '10%' },
        { x: '25%', y: '70%' }, { x: '75%', y: '60%' }, { x: '90%', y: '80%' },
        { x: '5%',  y: '50%' }, { x: '60%', y: '85%' }, { x: '35%', y: '40%' },
        { x: '70%', y: '30%' },
    ];

    const techStack = [
        { icon: Code,     label: 'Full-Stack',     color: 'text-primary' },
        { icon: Database, label: 'Big Data',       color: 'text-secondary' },
        { icon: Network,  label: 'Infrastructure', color: 'text-accent-cyan' },
        { icon: Shield,   label: 'Security',       color: 'text-accent-purple' },
        { icon: Cpu,      label: 'AI & ML',        color: 'text-accent-green' },
    ];

    const stats = [
        { label: 'Projets',        value: '10+', icon: Code },
        { label: 'Technologies',   value: '20+', icon: Database },
        { label: 'Certifications', value: '4',   icon: Shield },
        { label: "Années d'étude", value: '5',   icon: Network },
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
                        transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                ))}
            </div>

            {/* Main Content */}
            <div className="flex-1 flex items-center justify-center relative z-10 pt-24 pb-8 md:py-20">
                <div className="section-container w-full">
                    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                        {/* Photo — en haut sur mobile, à gauche sur desktop */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex justify-center order-1 lg:order-1"
                        >
                            <div className="relative group">
                                {/* Glow */}
                                <div className="absolute -inset-4 bg-gradient-to-r from-primary via-accent-cyan to-secondary rounded-full opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500" />

                                {/* Photo container — plus petit sur mobile */}
                                <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500" />
                                    <div className="absolute inset-0 glass rounded-2xl overflow-hidden border-2 border-primary/30 group-hover:border-primary/50 transition-all duration-500">
                                        <img
                                            src="/profile-photo.jpeg"
                                            alt="Alphonse Sorel Evini Ngoua"
                                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60" />
                                    </div>

                                    {/* Badge */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 1 }}
                                        className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass px-3 py-1.5 rounded-full border border-primary/30 whitespace-nowrap"
                                    >
                                        <span className="text-xs sm:text-sm font-mono text-primary font-semibold">
                                            Infrastructure Engineer
                                        </span>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-center lg:text-left order-2 lg:order-2 mt-6 lg:mt-0"
                        >
                            {/* Terminal Badge */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="inline-block mb-4 md:mb-6"
                            >
                                <div className="glass rounded-lg px-3 py-1.5 md:px-4 md:py-2 font-mono text-xs md:text-sm text-accent-cyan">
                                    <span className="text-accent-green">→</span> system.initialize()
                                </div>
                            </motion.div>

                            {/* Name */}
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4"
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
                                className="mb-5 md:mb-6"
                            >
                                <h2 className="text-sm sm:text-base md:text-xl font-mono font-semibold text-text-secondary mb-3">
                                    Infrastructure Engineer & System Architect
                                </h2>
                                <div className="h-1 w-24 md:w-32 bg-gradient-to-r from-primary via-accent-cyan to-secondary mx-auto lg:mx-0 rounded-full" />
                            </motion.div>

                            {/* Terminal Tagline — masqué sur très petit mobile */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="glass rounded-xl p-3 md:p-5 mb-5 md:mb-8"
                            >
                                <div className="flex items-center gap-2 mb-2 md:mb-3">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500" />
                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-500" />
                                        <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500" />
                                    </div>
                                    <span className="font-mono text-xs text-text-muted">terminal</span>
                                </div>
                                <p className="font-mono text-xs md:text-sm text-text-primary text-left mb-2 md:mb-3">
                                    <span className="text-accent-green">$ </span>
                                    {terminalText}
                                    <span className="animate-pulse">|</span>
                                </p>
                                <p className="text-text-secondary text-left text-xs md:text-sm">
                                    Systèmes distribués robustes — avec une obsession :{' '}
                                    <span className="text-primary font-semibold">fiabilité</span>,{' '}
                                    <span className="text-secondary font-semibold">scalabilité</span>,{' '}
                                    <span className="text-accent-cyan font-semibold">sécurité</span>.
                                </p>
                            </motion.div>

                            {/* Tech Stack Icons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                                className="flex flex-wrap justify-center lg:justify-start gap-3 md:gap-4 mb-6 md:mb-8"
                            >
                                {techStack.map((tech, index) => (
                                    <motion.div
                                        key={tech.label}
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 1.1 + index * 0.1 }}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="flex flex-col items-center gap-1 group cursor-pointer"
                                    >
                                        <div className={`p-2 md:p-3 rounded-xl glass group-hover:shadow-glow-primary transition-all duration-300 ${tech.color}`}>
                                            <tech.icon size={20} />
                                        </div>
                                        <span className="text-[9px] md:text-[10px] font-mono text-text-secondary group-hover:text-text-primary transition-colors">
                                            {tech.label}
                                        </span>
                                    </motion.div>
                                ))}
                            </motion.div>

                            {/* CTA Buttons */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.3 }}
                                className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 md:gap-4"
                            >
                                <button onClick={scrollToProjects} className="btn-primary w-full sm:w-auto">
                                    Explorer mes systèmes
                                </button>
                                <a href="#contact" className="btn-secondary w-full sm:w-auto text-center">
                                    Discutons
                                </a>
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.8 }}
                        className="flex justify-center mt-10 md:mt-16"
                    >
                        <motion.button
                            onClick={scrollToProjects}
                            animate={{ y: [0, 8, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-text-secondary hover:text-primary transition-colors"
                        >
                            <ChevronDown size={24} />
                        </motion.button>
                    </motion.div>
                </div>
            </div>

            {/* Stats Bar */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="relative z-10 glass border-t border-dark-300/50"
            >
                <div className="section-container">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 py-4 md:py-5">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.6 + index * 0.1 }}
                                className="text-center group cursor-default py-1"
                            >
                                <div className="flex items-center justify-center gap-1.5 mb-0.5">
                                    <stat.icon className="text-primary group-hover:text-accent-cyan transition-colors" size={15} />
                                    <p className="text-xl md:text-2xl font-bold text-text-primary group-hover:text-primary transition-colors">
                                        {stat.value}
                                    </p>
                                </div>
                                <p className="text-[10px] md:text-xs text-text-secondary font-mono">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;