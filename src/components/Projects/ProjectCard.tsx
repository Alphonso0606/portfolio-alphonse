import { motion } from 'framer-motion';
import { ExternalLink, Github, TrendingUp } from 'lucide-react';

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

const ProjectCard = ({ project, index, featured = false }: ProjectCardProps) => {
    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                delay: index * 0.1,
            },
        },
    };

    if (featured) {
        return (
            <motion.div
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl glass p-8 hover:shadow-glow-primary transition-all duration-500"
            >
                {/* Gradient Accent */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`} />

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Left Column - Info */}
                    <div className="space-y-6">
                        {/* Category Badge */}
                        <div className="inline-block">
              <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                {project.category}
              </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-3xl font-bold text-text-primary group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>

                        {/* Description */}
                        <p className="text-text-secondary leading-relaxed">
                            {project.longDescription}
                        </p>

                        {/* Tech Stack */}
                        <div>
                            <h4 className="text-sm font-mono text-text-muted mb-3">Stack Technique</h4>
                            <div className="flex flex-wrap gap-2">
                                {project.tech.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1.5 text-xs font-mono bg-dark-200 text-text-secondary rounded-lg border border-dark-300 hover:border-primary/50 transition-colors"
                                    >
                    {tech}
                  </span>
                                ))}
                            </div>
                        </div>

                        {/* Links */}
                        <div className="flex gap-4 pt-4">
                            {project.github && (
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-200 text-text-secondary hover:text-text-primary hover:bg-dark-300 transition-all group/link"
                                >
                                    <Github size={18} className="group-hover/link:rotate-12 transition-transform" />
                                    <span className="text-sm font-mono">Code</span>
                                </a>
                            )}
                            {project.demo && (
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all group/link"
                                >
                                    <ExternalLink size={18} className="group-hover/link:translate-x-1 transition-transform" />
                                    <span className="text-sm font-mono">Demo</span>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Right Column - Metrics & Impact */}
                    <div className="space-y-6">
                        {/* Metrics Grid */}
                        <div className="grid grid-cols-3 gap-4">
                            {project.metrics.map((metric, i) => (
                                <motion.div
                                    key={metric.label}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                    className="text-center p-4 rounded-xl bg-dark-200 border border-dark-300 hover:border-primary/30 transition-colors"
                                >
                                    <p className="text-2xl font-bold text-primary mb-1">{metric.value}</p>
                                    <p className="text-xs text-text-muted font-mono">{metric.label}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Impact Card */}
                        <div className="p-6 rounded-xl bg-gradient-to-br from-primary/5 to-accent-cyan/5 border border-primary/20">
                            <div className="flex items-start gap-3">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    <TrendingUp className="text-primary" size={20} />
                                </div>
                                <div>
                                    <h4 className="text-sm font-mono text-text-muted mb-2">Impact Business</h4>
                                    <p className="text-text-primary font-medium">{project.impact}</p>
                                </div>
                            </div>
                        </div>

                        {/* Project Image */}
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
                                        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent-cyan/20 flex items-center justify-center">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent-cyan animate-pulse" />
                                        </div>
                                        <p className="text-sm font-mono text-text-muted">No image</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    }

    // Compact Card for non-featured projects
    return (
        <motion.div
            variants={cardVariants}
            className="group relative overflow-hidden rounded-xl glass p-6 hover:shadow-glow-primary transition-all duration-500 hover:scale-[1.02]"
        >
            {/* Gradient Accent */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`} />

            {/* Category */}
            <span className="inline-block text-xs font-mono px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 mb-4">
        {project.category}
      </span>

            {/* Title */}
            <h3 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors mb-3">
                {project.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                {project.description}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 4).map((tech) => (
                    <span
                        key={tech}
                        className="px-2 py-1 text-xs font-mono bg-dark-200 text-text-muted rounded border border-dark-300"
                    >
            {tech}
          </span>
                ))}
                {project.tech.length > 4 && (
                    <span className="px-2 py-1 text-xs font-mono text-text-muted">
            +{project.tech.length - 4}
          </span>
                )}
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-2 mb-4">
                {project.metrics.map((metric) => (
                    <div key={metric.label} className="text-center p-2 rounded bg-dark-200">
                        <p className="text-lg font-bold text-primary">{metric.value}</p>
                        <p className="text-[10px] text-text-muted font-mono">{metric.label}</p>
                    </div>
                ))}
            </div>

            {/* Links */}
            <div className="flex gap-2">
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-dark-200 text-text-secondary hover:text-text-primary hover:bg-dark-300 transition-all text-sm"
                    >
                        <Github size={16} />
                        Code
                    </a>
                )}
                {project.demo && (
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all text-sm"
                    >
                        <ExternalLink size={16} />
                        Demo
                    </a>
                )}
            </div>
        </motion.div>
    );
};

export default ProjectCard;