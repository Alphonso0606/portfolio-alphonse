import { motion } from 'framer-motion';
import { ExternalLink, Github, TrendingUp } from 'lucide-react';
import {
    SiSpring, SiMysql, SiPostgresql, SiMongodb, SiDocker, SiReact, SiAngular,
    SiTypescript, SiPython, SiFastapi, SiFlask, SiDjango, SiNodedotjs,
    SiApachespark, SiApachehadoop, SiApachecassandra, SiStreamlit,
    SiJavascript, SiHtml5, SiCss3, SiTailwindcss, SiNextdotjs, SiVercel,
    SiFramer, SiThreedotjs, SiGit,
    SiCodeigniter, SiCisco,
    SiPhp, SiLangchain,
    SiTensorflow, SiKeras, SiNumpy, SiPandas, SiOpencv,SiScikitlearn
} from 'react-icons/si';
import { FaDatabase, FaNetworkWired, FaShieldAlt, FaServer, FaCog, FaJava, FaWindows, FaTerminal } from 'react-icons/fa';

interface Metric {
    label: string;
    value: string;
}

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

const techColors: Record<string, string> = {
    'Spring Boot': '#6DB33F', 'MySQL': '#4479A1', 'PostgreSQL': '#4169E1',
    'MongoDB': '#47A248', 'Docker': '#2496ED', 'React': '#61DAFB',
    'Angular': '#DD0031', 'TypeScript': '#3178C6', 'Python': '#3776AB',
    'FastAPI': '#009688', 'Flask': '#ffffff', 'Django': '#092E20',
    'Node.js': '#339933', 'Apache Spark': '#E25A1C', 'Hadoop HDFS': '#FFD700',
    'Cassandra': '#1287B1', 'Streamlit': '#FF4B4B', 'JavaScript': '#F7DF1E',
    'HTML5': '#E34F26', 'CSS3': '#1572B6', 'Tailwind CSS': '#06B6D4',
    'Next.js 14': '#ffffff', 'Vercel': '#ffffff', 'Framer Motion': '#BB4B96',
    'Three.js': '#ffffff', 'Git': '#F05032', 'CodeIgniter': '#EF4223',
    'Cisco Packet Tracer': '#1BA0D7', 'Windows Server 2022': '#0078D4',
    'PowerShell': '#5391FE', 'Java': '#ED8B00', 'PHP': '#777BB4',
    'LangChain': '#1C3C3C', 'GSAP': '#88CE02', 'JWT': '#FB015B',
    'REST API': '#6D6D6D', 'Active Directory': '#0078D4', 'GPO': '#0078D4',
    'Maven': '#C71A36', 'VLAN': '#1BA0D7', 'ACL': '#FF6B6B',
    'Firewall': '#FF4444', 'ChromaDB': '#FF6B35',
};

const getTechIcon = (tech: string) => {
    const iconMap: Record<string, any> = {
        'Spring Boot': SiSpring, 'MySQL': SiMysql, 'PostgreSQL': SiPostgresql,
        'MongoDB': SiMongodb, 'Docker': SiDocker, 'React': SiReact,
        'Angular': SiAngular, 'TypeScript': SiTypescript, 'Python': SiPython,
        'FastAPI': SiFastapi, 'Flask': SiFlask, 'Django': SiDjango,
        'Node.js': SiNodedotjs, 'Apache Spark': SiApachespark,
        'Hadoop HDFS': SiApachehadoop, 'Cassandra': SiApachecassandra,
        'Streamlit': SiStreamlit, 'JavaScript': SiJavascript, 'HTML5': SiHtml5,
        'CSS3': SiCss3, 'Tailwind CSS': SiTailwindcss, 'Next.js 14': SiNextdotjs,
        'Vercel': SiVercel, 'Framer Motion': SiFramer, 'Three.js': SiThreedotjs,
        'Maven': FaCog, 'Git': SiGit, 'CodeIgniter': SiCodeigniter,
        'Cisco Packet Tracer': SiCisco, 'Windows Server 2022': FaWindows,
        'PowerShell': FaTerminal, 'Java': FaJava, 'PHP': SiPhp,
        'LangChain': SiLangchain, 'GSAP': FaCog, 'Thymeleaf': SiSpring,
        'Spring MVC': SiSpring, 'JWT': FaShieldAlt, 'REST API': FaServer,
        'VLAN': FaNetworkWired, 'ACL': FaShieldAlt, 'NAT': FaNetworkWired,
        'Firewall': FaShieldAlt, 'DHCP/DNS': FaServer, 'DNS': FaServer,
        'DHCP': FaServer, 'Active Directory': FaWindows, 'GPO': FaWindows,
        'ChromaDB': FaDatabase, 'Ollama': FaCog, 'WebSocket': FaNetworkWired,
        'Lenis': FaCog,
        'TensorFlow': SiTensorflow,
        'Keras': SiKeras,
        'NumPy': SiNumpy,
        'Pandas': SiPandas,
        'Matplotlib': SiPython,
        'Seaborn': SiPython,
        'OpenCV': SiOpencv,
        'Scikit-learn': SiScikitlearn,
    };
    const Icon = iconMap[tech];
    const color = techColors[tech];
    return Icon ? <Icon className="w-3 h-3 shrink-0" style={{ color }} /> : null;
};

const ProjectCard = ({ project, index, featured = false }: ProjectCardProps) => {
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1, y: 0,
            transition: { duration: 0.6, delay: index * 0.1 },
        },
    };

    if (featured) {
        return (
            <motion.div
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl glass p-5 md:p-8 hover:shadow-glow-primary transition-all duration-500"
            >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`} />

                {/* Sur mobile : colonne unique. Sur md+ : 2 colonnes */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">

                    {/* Colonne gauche */}
                    <div className="space-y-4 md:space-y-6 min-w-0">
                        <span className="inline-block text-xs font-mono px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                            {project.category}
                        </span>

                        <h3 className="text-xl md:text-3xl font-bold text-text-primary group-hover:text-primary transition-colors leading-tight">
                            {project.title}
                        </h3>

                        <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                            {project.longDescription}
                        </p>

                        {/* Tech Stack */}
                        <div>
                            <h4 className="text-xs font-mono text-text-muted mb-2">Stack Technique</h4>
                            <div className="flex flex-wrap gap-1.5">
                                {project.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="flex items-center gap-1 px-2 py-1 text-xs font-mono bg-dark-200 text-text-secondary rounded-lg border border-dark-300 hover:border-primary/50 transition-colors max-w-full"
                                    >
                                        {getTechIcon(tech)}
                                        <span className="truncate">{tech}</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Liens */}
                        <div className="flex gap-3 pt-2">
                            {project.github && project.github !== '#' && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-dark-200 text-text-secondary hover:text-text-primary hover:bg-dark-300 transition-all group/link text-sm"
                                >
                                    <Github size={16} className="group-hover/link:rotate-12 transition-transform" />
                                    <span className="font-mono">Code</span>
                                </a>
                            )}
                            {project.demo && project.demo !== '#' && (
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all group/link text-sm"
                                >
                                    <ExternalLink size={16} className="group-hover/link:translate-x-1 transition-transform" />
                                    <span className="font-mono">Demo</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Colonne droite */}
                    <div className="space-y-4 md:space-y-6 min-w-0">
                        {/* Métriques — responsive */}
                        <div className="grid grid-cols-3 gap-2 md:gap-4">
                            {project.metrics.map((metric, i) => (
                                <motion.div
                                    key={metric.label}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    className="text-center p-2 md:p-4 rounded-xl bg-dark-200 border border-dark-300 hover:border-primary/30 transition-colors overflow-hidden"
                                >
                                    <p className="text-base md:text-2xl font-bold text-primary mb-0.5 truncate">{metric.value}</p>
                                    <p className="text-[10px] md:text-xs text-text-muted font-mono leading-tight break-words">{metric.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Impact */}
                        <div className="p-4 md:p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent-cyan/5 border border-primary/20">
                            <div className="flex items-start gap-3">
                                <div className="p-1.5 md:p-2 rounded-lg bg-primary/10 shrink-0">
                                    <TrendingUp className="text-primary" size={18} />
                                </div>
                                <div className="min-w-0">
                                    <h4 className="text-xs font-mono text-text-muted mb-1">Impact Business</h4>
                                    <p className="text-sm md:text-base text-text-primary font-medium">{project.impact}</p>
                                </div>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative aspect-video rounded-xl bg-dark-200 border border-dark-300 overflow-hidden group-hover:border-primary/30 transition-colors">
                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center space-y-2">
                                        <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent-cyan/20 flex items-center justify-center">
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-accent-cyan animate-pulse" />
                                        </div>
                                        <p className="text-xs font-mono text-text-muted">No image</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    // Compact Card
    return (
        <motion.div
            variants={cardVariants}
            className="group relative overflow-hidden rounded-xl glass p-5 md:p-6 hover:shadow-glow-primary transition-all duration-500 hover:scale-[1.02]"
        >
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`} />

            <span className="inline-block text-xs font-mono px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 mb-3">
                {project.category}
            </span>

            <h3 className="text-lg md:text-xl font-bold text-text-primary group-hover:text-primary transition-colors mb-2 leading-tight">
                {project.title}
            </h3>

            <p className="text-xs md:text-sm text-text-secondary mb-4 line-clamp-2">
                {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tech.slice(0, 4).map((tech) => (
                    <span
                        key={tech}
                        className="flex items-center gap-1 px-2 py-1 text-xs font-mono bg-dark-200 text-text-muted rounded border border-dark-300"
                    >
                        {getTechIcon(tech)}
                        <span className="truncate max-w-[80px]">{tech}</span>
                    </span>
                ))}
                {project.tech.length > 4 && (
                    <span className="px-2 py-1 text-xs font-mono text-text-muted">
                        +{project.tech.length - 4}
                    </span>
                )}
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
                {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center p-2 rounded bg-dark-200 overflow-hidden">
                        <p className="text-base md:text-lg font-bold text-primary truncate">{metric.value}</p>
                        <p className="text-[9px] md:text-[10px] text-text-muted font-mono leading-tight break-words">{metric.label}</p>
                    </div>
                ))}
            </div>

            <div className="flex gap-2">
                {project.github && project.github !== '#' && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-dark-200 text-text-secondary hover:text-text-primary hover:bg-dark-300 transition-all text-sm"
                    >
                        <Github size={15} />
                        Code
                    </a>
                )}
                {project.demo && project.demo !== '#' && (
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all text-sm"
                    >
                        <ExternalLink size={15} />
                        Demo
                    </a>
                )}
            </div>
        </motion.div>
    );
};

export default ProjectCard;