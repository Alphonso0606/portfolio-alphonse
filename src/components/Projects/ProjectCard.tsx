import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Github, TrendingUp, ArrowUpRight } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import {
    SiSpring, SiMysql, SiPostgresql, SiMongodb, SiDocker, SiReact, SiAngular,
    SiTypescript, SiPython, SiFastapi, SiFlask, SiDjango, SiNodedotjs,
    SiApachespark, SiApachehadoop, SiApachecassandra, SiStreamlit,
    SiJavascript, SiHtml5, SiCss3, SiTailwindcss, SiNextdotjs, SiVercel,
    SiFramer, SiThreedotjs, SiGit, SiCodeigniter, SiCisco,
    SiPhp, SiLangchain, SiTensorflow, SiKeras, SiNumpy, SiPandas,
    SiOpencv, SiScikitlearn, SiVmware,
} from 'react-icons/si';
import {
    FaDatabase, FaNetworkWired, FaShieldAlt, FaServer,
    FaCog, FaJava, FaWindows, FaTerminal,
} from 'react-icons/fa';

// ─── Types ────────────────────────────────────────────────────────────────────

interface Metric { label: string; value: string }

interface Project {
    id: number;
    title: string;
    category: string;
    description: string;
    longDescription: string;
    tech: string[];
    metrics: Metric[];
    impact: string;
    image: string;
    github?: string;
    demo?: string;
    color: string;
    featured?: boolean;
}

interface ProjectCardProps {
    project: Project;
    index: number;
    featured?: boolean;
}

// ─── Tech Registry ────────────────────────────────────────────────────────────

const techMeta: Record<string, { icon: any; color: string }> = {
    'Spring Boot':         { icon: SiSpring,          color: '#6DB33F' },
    'MySQL':               { icon: SiMysql,           color: '#4479A1' },
    'PostgreSQL':          { icon: SiPostgresql,      color: '#4169E1' },
    'MongoDB':             { icon: SiMongodb,         color: '#47A248' },
    'Docker':              { icon: SiDocker,          color: '#2496ED' },
    'React':               { icon: SiReact,           color: '#61DAFB' },
    'Angular':             { icon: SiAngular,         color: '#DD0031' },
    'TypeScript':          { icon: SiTypescript,      color: '#3178C6' },
    'Python':              { icon: SiPython,          color: '#3776AB' },
    'FastAPI':             { icon: SiFastapi,         color: '#009688' },
    'Flask':               { icon: SiFlask,           color: '#e2e2e2' },
    'Django':              { icon: SiDjango,          color: '#44B78B' },
    'Node.js':             { icon: SiNodedotjs,       color: '#339933' },
    'Apache Spark':        { icon: SiApachespark,     color: '#E25A1C' },
    'Hadoop HDFS':         { icon: SiApachehadoop,    color: '#FFD700' },
    'Cassandra':           { icon: SiApachecassandra, color: '#1287B1' },
    'Streamlit':           { icon: SiStreamlit,       color: '#FF4B4B' },
    'JavaScript':          { icon: SiJavascript,      color: '#F7DF1E' },
    'HTML5':               { icon: SiHtml5,           color: '#E34F26' },
    'CSS3':                { icon: SiCss3,            color: '#1572B6' },
    'Tailwind CSS':        { icon: SiTailwindcss,     color: '#06B6D4' },
    'Next.js 14':          { icon: SiNextdotjs,       color: '#e2e2e2' },
    'Vercel':              { icon: SiVercel,          color: '#e2e2e2' },
    'Framer Motion':       { icon: SiFramer,          color: '#BB4B96' },
    'Three.js':            { icon: SiThreedotjs,      color: '#e2e2e2' },
    'Git':                 { icon: SiGit,             color: '#F05032' },
    'CodeIgniter':         { icon: SiCodeigniter,     color: '#EF4223' },
    'Cisco Packet Tracer': { icon: SiCisco,           color: '#1BA0D7' },
    'Windows Server 2022': { icon: FaWindows,         color: '#0078D4' },
    'PowerShell':          { icon: FaTerminal,        color: '#5391FE' },
    'Java':                { icon: FaJava,            color: '#ED8B00' },
    'PHP':                 { icon: SiPhp,             color: '#777BB4' },
    'LangChain':           { icon: SiLangchain,       color: '#84cc16' },
    'Maven':               { icon: FaCog,             color: '#C71A36' },
    'GSAP':                { icon: FaCog,             color: '#88CE02' },
    'VLAN':                { icon: FaNetworkWired,    color: '#1BA0D7' },
    'ACL':                 { icon: FaShieldAlt,       color: '#FF6B6B' },
    'Firewall':            { icon: FaShieldAlt,       color: '#FF4444' },
    'ChromaDB':            { icon: FaDatabase,        color: '#FF6B35' },
    'Active Directory':    { icon: FaWindows,         color: '#0078D4' },
    'GPO':                 { icon: FaWindows,         color: '#0078D4' },
    'REST API':            { icon: FaServer,          color: '#8888a8' },
    'JWT':                 { icon: FaShieldAlt,       color: '#FB015B' },
    'DNS':                 { icon: FaServer,          color: '#8888a8' },
    'DHCP':                { icon: FaServer,          color: '#8888a8' },
    'DHCP/DNS':            { icon: FaServer,          color: '#8888a8' },
    'NAT':                 { icon: FaNetworkWired,    color: '#8888a8' },
    'WebSocket':           { icon: FaNetworkWired,    color: '#8888a8' },
    'Thymeleaf':           { icon: SiSpring,          color: '#6DB33F' },
    'Spring MVC':          { icon: SiSpring,          color: '#6DB33F' },
    'Ollama':              { icon: FaCog,             color: '#a0a0a0' },
    'Lenis':               { icon: FaCog,             color: '#a0a0a0' },
    'TensorFlow':          { icon: SiTensorflow,      color: '#FF6F00' },
    'Keras':               { icon: SiKeras,           color: '#D00000' },
    'NumPy':               { icon: SiNumpy,           color: '#4dabcf' },
    'Pandas':              { icon: SiPandas,          color: '#8b6fcb' },
    'Matplotlib':          { icon: SiPython,          color: '#3776AB' },
    'Seaborn':             { icon: SiPython,          color: '#3776AB' },
    'OpenCV':              { icon: SiOpencv,          color: '#5C3EE8' },
    'Scikit-learn':        { icon: SiScikitlearn,     color: '#F7931E' },
    'Wazuh':               { icon: FaShieldAlt,       color: '#00bcd4' },
    'Sysmon':              { icon: FaWindows,         color: '#0078D4' },
    'OpenSearch':          { icon: FaDatabase,        color: '#00F5D4' },
    'VMware':              { icon: SiVmware,          color: '#607078' },
    'SIEM':                { icon: FaShieldAlt,       color: '#9D4EDD' },
    'Blue Team':           { icon: FaShieldAlt,       color: '#06FFA5' },
};

// ─── Animated Counter ─────────────────────────────────────────────────────────

const AnimatedValue = ({ value }: { value: string }) => {
    const [display, setDisplay] = useState('—');
    const numericMatch = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);

    useEffect(() => {
        if (!numericMatch) { setDisplay(value); return; }
        const [, prefix, num, suffix] = numericMatch;
        const target = parseFloat(num);
        const ctrl = animate(0, target, {
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => {
                const rounded = Number.isInteger(target) ? Math.round(latest) : latest.toFixed(1);
                setDisplay(`${prefix}${rounded}${suffix}`);
            },
        });
        return () => ctrl.stop();
    }, [value]);

    return <>{display}</>;
};

// ─── Tech Badge ───────────────────────────────────────────────────────────────

const TechBadge = ({ tech }: { tech: string }) => {
    const meta = techMeta[tech];
    const Icon = meta?.icon;
    const color = meta?.color ?? '#8888a8';

    return (
        <motion.span
            whileHover={{ y: -2, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            className="group/badge relative flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-mono
                       rounded-md border cursor-default select-none overflow-hidden
                       bg-dark-200/60 border-dark-300/60 text-text-secondary
                       hover:border-primary/40 hover:text-text-primary transition-colors duration-200"
        >
            <span className="absolute inset-0 -translate-x-full group-hover/badge:translate-x-full
                             transition-transform duration-500 ease-in-out
                             bg-gradient-to-r from-transparent via-primary/8 to-transparent" />
            <span
                className="w-1.5 h-1.5 rounded-full shrink-0 opacity-80"
                style={{ background: color, boxShadow: `0 0 6px ${color}80` }}
            />
            {Icon && <Icon style={{ color, width: 11, height: 11, flexShrink: 0 }} />}
            <span className="truncate max-w-[100px] relative">{tech}</span>
        </motion.span>
    );
};

// ─── Metric Cell ──────────────────────────────────────────────────────────────

const MetricCell = ({ metric, i, inView }: { metric: Metric; i: number; inView: boolean }) => (
    <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.03 }}
        className="relative flex flex-col items-center justify-center text-center p-3 rounded-lg
                   bg-dark-200/50 border border-dark-300/60 overflow-hidden
                   hover:border-primary/30 hover:bg-dark-200/80 transition-all duration-200"
    >
        <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300
                        bg-[radial-gradient(ellipse_at_50%_80%,rgba(10,132,255,0.08),transparent_70%)]" />
        {/* Scan line animation */}
        <motion.div
            className="absolute left-0 right-0 h-px bg-primary/20 pointer-events-none"
            animate={inView ? { top: ['0%', '100%'] } : {}}
            transition={{ duration: 1.5, delay: 0.3 + i * 0.1, ease: 'linear', repeat: Infinity, repeatDelay: 4 }}
        />
        <p className="relative text-lg md:text-2xl font-bold text-primary truncate w-full leading-none mb-1">
            {inView ? <AnimatedValue value={metric.value} /> : '—'}
        </p>
        <p className="relative text-[9px] md:text-[10px] text-text-muted font-mono uppercase tracking-wide leading-tight break-words">
            {metric.label}
        </p>
    </motion.div>
);

// ─── Corner ornaments ─────────────────────────────────────────────────────────

const Corners = ({ color = 'rgba(10,132,255,0.35)', size = 10 }: { color?: string; size?: number }) => (
    <>
        {([
            ['top-0 left-0',     'border-t border-l'],
            ['top-0 right-0',    'border-t border-r'],
            ['bottom-0 left-0',  'border-b border-l'],
            ['bottom-0 right-0', 'border-b border-r'],
        ] as const).map(([pos, borders]) => (
            <span
                key={pos}
                className={`absolute ${pos} ${borders} pointer-events-none`}
                style={{ width: size, height: size, borderColor: color }}
            />
        ))}
    </>
);

// ─── Featured Card ────────────────────────────────────────────────────────────

const FeaturedCard = ({ project, index }: { project: Project; index: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);
    const glowX = useTransform(mouseX, [0, 1], ['0%', '100%']);
    const glowY = useTransform(mouseY, [0, 1], ['0%', '100%']);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) setInView(true); },
            { threshold: 0.15 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mouseX.set((e.clientX - r.left) / r.width);
        mouseY.set((e.clientY - r.top) / r.height);
    };
    const handleMouseLeave = () => { mouseX.set(0.5); mouseY.set(0.5); };

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="group relative overflow-hidden rounded-2xl glass border border-dark-300/50
                       hover:border-primary/30 transition-colors duration-500"
        >
            {/* Cursor-tracked glow */}
            <motion.div
                className="absolute -inset-px rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(400px circle at ${glowX} ${glowY}, rgba(10,132,255,0.07), transparent 70%)`,
                }}
            />

            {/* Top gradient bar */}
            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.color}`} />

            {/* Corner brackets */}
            <Corners color="rgba(10,132,255,0.35)" size={12} />

            {/* ID watermark */}
            <div className="absolute top-5 right-5 font-mono text-[10px] text-text-muted/25 tracking-[0.2em] select-none">
                PRJ·{String(project.id).padStart(3, '0')}
            </div>

            <div className="relative z-10 p-6 md:p-8 grid md:grid-cols-2 gap-6 md:gap-10">

                {/* ── LEFT ── */}
                <div className="flex flex-col gap-5">

                    {/* Category pill */}
                    <div className="flex items-center gap-3">
                        <motion.span
                            initial={{ opacity: 0, x: -8 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5
                                       rounded-full bg-primary/5 text-primary border border-primary/20"
                        >
                            <motion.span
                                className="w-1.5 h-1.5 rounded-full bg-primary"
                                animate={{ opacity: [1, 0.2, 1] }}
                                transition={{ duration: 1.8, repeat: Infinity }}
                            />
                            {project.category}
                        </motion.span>
                        <motion.div
                            className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent"
                            initial={{ scaleX: 0, originX: 0 }}
                            animate={inView ? { scaleX: 1 } : {}}
                            transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </div>

                    {/* Title */}
                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.25, duration: 0.55 }}
                        className="text-2xl md:text-3xl font-bold leading-tight"
                    >
                        <span className="bg-gradient-to-r from-text-primary via-primary to-accent-cyan
                                         bg-clip-text text-transparent
                                         group-hover:from-primary group-hover:via-accent-cyan group-hover:to-text-primary
                                         transition-all duration-700">
                            {project.title}
                        </span>
                    </motion.h3>

                    {/* Description */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.3 }}
                        className="relative pl-4 border-l-2 border-dark-300 group-hover:border-primary/40 transition-colors duration-500"
                    >
                        <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                            {project.longDescription}
                        </p>
                    </motion.div>

                    {/* Tech stack */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">Stack</span>
                            <div className="h-px flex-1 bg-gradient-to-r from-dark-300 to-transparent" />
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t, i) => (
                                <motion.div
                                    key={t}
                                    initial={{ opacity: 0, scale: 0.85 }}
                                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.35 + i * 0.04, type: 'spring', stiffness: 300, damping: 20 }}
                                >
                                    <TechBadge tech={t} />
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3 pt-1 mt-auto">
                        {project.github && project.github !== '#' && (
                            <motion.a
                                href={project.github}
                                target="_blank" rel="noopener noreferrer"
                                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                className="group/link relative flex items-center gap-2 px-4 py-2.5 rounded-lg
                                           bg-dark-200/50 backdrop-blur-sm text-text-secondary
                                           border border-dark-300/60 hover:border-primary/50
                                           hover:text-text-primary transition-all text-sm overflow-hidden"
                            >
                                <span className="absolute inset-0 -translate-x-full group-hover/link:translate-x-full
                                                 transition-transform duration-500
                                                 bg-gradient-to-r from-transparent via-primary/8 to-transparent" />
                                <Github size={15} className="relative group-hover/link:rotate-12 transition-transform duration-300" />
                                <span className="relative font-mono text-xs tracking-wide">Code source</span>
                                <ArrowUpRight
                                    size={12}
                                    className="relative opacity-0 -translate-x-1 group-hover/link:opacity-100
                                               group-hover/link:translate-x-0 transition-all duration-200"
                                />
                            </motion.a>
                        )}
                        {project.demo && project.demo !== '#' && (
                            <motion.a
                                href={project.demo}
                                target="_blank" rel="noopener noreferrer"
                                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                className="group/link relative flex items-center gap-2 px-4 py-2.5 rounded-lg
                                           bg-primary/10 backdrop-blur-sm text-primary
                                           border border-primary/25 hover:bg-primary hover:text-white
                                           transition-all text-sm overflow-hidden"
                            >
                                <span className="absolute inset-0 -translate-x-full group-hover/link:translate-x-full
                                                 transition-transform duration-500
                                                 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                                <ArrowUpRight
                                    size={15}
                                    className="relative group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                                />
                                <span className="relative font-mono text-xs tracking-wide">Demo live</span>
                            </motion.a>
                        )}
                    </div>
                </div>

                {/* ── RIGHT ── */}
                <div className="flex flex-col gap-5">

                    {/* Metrics */}
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-[10px] font-mono text-text-muted uppercase tracking-widest">Métriques</span>
                            <div className="h-px flex-1 bg-gradient-to-r from-dark-300 to-transparent" />
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            {project.metrics.map((m, i) => (
                                <MetricCell key={m.label} metric={m} i={i} inView={inView} />
                            ))}
                        </div>
                    </div>

                    {/* Impact */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.45, duration: 0.5 }}
                        className="relative p-5 rounded-xl overflow-hidden
                                   bg-gradient-to-br from-primary/5 to-accent-cyan/5
                                   border border-primary/10 hover:border-primary/25 transition-colors duration-300"
                    >
                        <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-primary to-accent-cyan rounded-r-full" />
                        <Corners color="rgba(10,132,255,0.2)" size={7} />
                        <div className="flex items-start gap-3">
                            <div className="p-1.5 rounded-lg bg-primary/10 shrink-0">
                                <TrendingUp className="text-primary" size={16} />
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-[10px] font-mono text-text-muted uppercase tracking-widest mb-1.5">
                                    Impact business
                                </h4>
                                <p className="text-sm text-text-primary font-medium leading-relaxed">
                                    {project.impact}
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="relative flex-1 min-h-[140px] rounded-xl overflow-hidden
                                   border border-dark-300/50 group-hover:border-primary/25 transition-colors duration-500"
                    >
                        {project.image ? (
                            <>
                                <img
                                    src={project.image} alt={project.title}
                                    className="w-full h-full object-cover opacity-75
                                               group-hover:opacity-95 group-hover:scale-[1.04] transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent" />
                                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 mix-blend-overlay`} />
                            </>
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-dark-200/30 backdrop-blur-sm">
                                <div className="text-center space-y-2 opacity-50">
                                    <div className="w-10 h-10 mx-auto rounded-full bg-gradient-to-br from-primary/30 to-accent-cyan/30 flex items-center justify-center">
                                        <motion.div
                                            className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-accent-cyan"
                                            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                    </div>
                                    <p className="text-[10px] font-mono text-text-muted tracking-widest uppercase">Aperçu indisponible</p>
                                </div>
                            </div>
                        )}
                        {/* Scanlines */}
                        <div
                            className="absolute inset-0 pointer-events-none opacity-[0.035]"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.15) 2px, rgba(255,255,255,0.15) 3px)',
                            }}
                        />
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
};

// ─── Compact Card ─────────────────────────────────────────────────────────────

const CompactCard = ({ project, index }: { project: Project; index: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) setInView(true); },
            { threshold: 0.1 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            className="group relative overflow-hidden rounded-xl glass border border-dark-300/50
                       hover:border-primary/30 transition-colors duration-300"
        >
            {/* Top bar */}
            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${project.color}`} />

            {/* Hover glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                            bg-[radial-gradient(ellipse_at_50%_0%,rgba(10,132,255,0.06),transparent_70%)]" />

            {/* Corner brackets */}
            <Corners color="rgba(10,132,255,0.2)" size={8} />

            <div className="relative z-10 p-5 md:p-6 flex flex-col gap-4">

                {/* Category + ID */}
                <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5
                                     rounded-full bg-primary/5 text-primary border border-primary/20">
                        <motion.span
                            className="w-1 h-1 rounded-full bg-primary"
                            animate={{ opacity: [1, 0.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                        />
                        {project.category}
                    </span>
                    <span className="font-mono text-[9px] text-text-muted/25 tracking-[0.15em]">
                        #{String(project.id).padStart(3, '0')}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-bold text-text-primary group-hover:text-primary
                               transition-colors duration-300 leading-tight">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed line-clamp-2">
                    {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => <TechBadge key={t} tech={t} />)}
                    {project.tech.length > 4 && (
                        <span className="self-center text-[10px] font-mono text-primary/50 ml-0.5">
                            +{project.tech.length - 4}
                        </span>
                    )}
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2">
                    {project.metrics.map((m, i) => (
                        <MetricCell key={m.label} metric={m} i={i} inView={inView} />
                    ))}
                </div>

                {/* Divider */}
                <div className="h-px bg-dark-300/50 group-hover:bg-primary/15 transition-colors duration-300" />

                {/* Links */}
                <div className="flex gap-2">
                    {project.github && project.github !== '#' && (
                        <motion.a
                            href={project.github}
                            target="_blank" rel="noopener noreferrer"
                            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            className="flex-1 group/link relative flex items-center justify-center gap-1.5
                                       py-2 rounded-lg bg-dark-200/50 backdrop-blur-sm
                                       text-text-secondary border border-dark-300/60
                                       hover:border-primary/50 hover:text-text-primary
                                       transition-all text-xs font-mono overflow-hidden"
                        >
                            <span className="absolute inset-0 -translate-x-full group-hover/link:translate-x-full
                                             transition-transform duration-500
                                             bg-gradient-to-r from-transparent via-primary/8 to-transparent" />
                            <Github size={13} className="relative group-hover/link:rotate-12 transition-transform duration-300" />
                            <span className="relative tracking-wide">Code</span>
                        </motion.a>
                    )}
                    {project.demo && project.demo !== '#' && (
                        <motion.a
                            href={project.demo}
                            target="_blank" rel="noopener noreferrer"
                            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                            className="flex-1 group/link relative flex items-center justify-center gap-1.5
                                       py-2 rounded-lg bg-primary/10 backdrop-blur-sm text-primary
                                       border border-primary/25 hover:bg-primary hover:text-white
                                       transition-all text-xs font-mono overflow-hidden"
                        >
                            <span className="absolute inset-0 -translate-x-full group-hover/link:translate-x-full
                                             transition-transform duration-500
                                             bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                            <ArrowUpRight
                                size={13}
                                className="relative group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200"
                            />
                            <span className="relative tracking-wide">Demo</span>
                        </motion.a>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

// ─── Export ───────────────────────────────────────────────────────────────────

const ProjectCard = ({ project, index, featured = false }: ProjectCardProps) =>
    featured
        ? <FeaturedCard project={project} index={index} />
        : <CompactCard project={project} index={index} />;

export default ProjectCard;