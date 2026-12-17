import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHead from '../SectionHead';
import { DOMAINS, Domain, Project, projects } from '../../data/projects';

/** Vignette de remplacement : un plan coté, quand le projet n'a pas de capture. */
const PlanThumb = ({ project }: { project: Project }) => (
    <div className="blueprint relative flex h-full w-full items-center justify-center bg-ink-100">
        <svg viewBox="0 0 200 120" className="w-2/3 max-w-[16rem]" aria-hidden="true">
            <rect x="20" y="20" width="160" height="80" fill="none" stroke="#3A2459" />
            <rect x="35" y="35" width="50" height="50" fill="#2B104D" stroke="#D4A52C" />
            <rect x="100" y="35" width="65" height="22" fill="none" stroke="#1677FF" />
            <rect x="100" y="63" width="65" height="22" fill="none" stroke="#1677FF" />
            <path d="M85 60 H100" stroke="#1677FF" />
            <path d="M20 110 V114 M20 112 H180 M180 110 V114" stroke="#6E6386" />
        </svg>
        <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-paper-faint">
            {project.code}
        </span>
    </div>
);

const Thumb = ({ project, className = '' }: { project: Project; className?: string }) => (
    <div className={`overflow-hidden border border-violet-line bg-ink-100 ${className}`}>
        {project.image ? (
            <img
                src={project.image}
                alt={`Aperçu : ${project.title}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
        ) : (
            <PlanThumb project={project} />
        )}
    </div>
);

const Links = ({ project }: { project: Project }) =>
    project.links.length ? (
        <div className="flex flex-wrap gap-x-5 gap-y-2">
            {project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-blue-light hover:text-paper">
                    {l.label} <ArrowUpRight size={14} />
                </a>
            ))}
        </div>
    ) : null;

const Meta = ({ project }: { project: Project }) => (
    <p className="label flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-gold">{project.code}</span>
        <span>{project.year}</span>
        <span className="text-paper-faint/60">/</span>
        <span>{project.context}</span>
    </p>
);

const Featured = ({ project, flip }: { project: Project; flip: boolean }) => (
    <motion.article
        layout
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="group grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
        <Thumb project={project} className={`aspect-[16/10] ${flip ? 'lg:order-2' : ''}`} />
        <div>
            <Meta project={project} />
            <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{project.title}</h3>
            <p className="mt-4 leading-relaxed text-paper-muted">{project.summary}</p>
            <ul className="mt-5 space-y-2 text-sm text-paper-muted">
                {project.details.map((d) => (
                    <li key={d} className="grid grid-cols-[1rem_1fr] gap-2">
                        <span className="mt-[0.55rem] h-px w-3 bg-gold" />
                        <span>{d}</span>
                    </li>
                ))}
            </ul>
            {project.figures && (
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-violet-line pt-5">
                    {project.figures.map((f) => (
                        <div key={f.label}>
                            <dt className="label">{f.label}</dt>
                            <dd className="mt-1 font-display text-2xl text-gold">{f.value}</dd>
                        </div>
                    ))}
                </dl>
            )}
            <p className="mt-5 font-mono text-xs leading-relaxed text-paper-faint">{project.stack.join(' · ')}</p>
            <div className="mt-5">
                <Links project={project} />
            </div>
        </div>
    </motion.article>
);

const Compact = ({ project }: { project: Project }) => (
    <motion.article
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="group flex flex-col border border-violet-line bg-ink-100/60 p-4 transition-colors hover:border-violet-light"
    >
        <Thumb project={project} className="aspect-[16/9]" />
        <div className="flex flex-1 flex-col px-1 pt-5">
            <Meta project={project} />
            <h3 className="mt-2 font-display text-xl leading-snug">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-paper-muted">{project.summary}</p>
            {project.figures && (
                <p className="mt-4 flex flex-wrap gap-x-4 text-sm">
                    {project.figures.map((f) => (
                        <span key={f.label}>
                            <span className="text-gold">{f.value}</span> <span className="text-paper-faint">{f.label}</span>
                        </span>
                    ))}
                </p>
            )}
            <p className="mt-4 font-mono text-[11px] leading-relaxed text-paper-faint">{project.stack.join(' · ')}</p>
            <div className="mt-4">
                <Links project={project} />
            </div>
        </div>
    </motion.article>
);

const Projects = () => {
    const [domain, setDomain] = useState<Domain | 'all'>('all');
    const featured = projects.filter((p) => p.featured);
    const rest = useMemo(
        () => projects.filter((p) => !p.featured && (domain === 'all' || p.domain === domain)),
        [domain],
    );
    const counts = useMemo(() => {
        const c: Record<string, number> = { all: projects.filter((p) => !p.featured).length };
        projects.filter((p) => !p.featured).forEach((p) => (c[p.domain] = (c[p.domain] ?? 0) + 1));
        return c;
    }, []);

    return (
        <section id="projets" className="py-24 md:py-32">
            <div className="page">
                <SectionHead index="01" kicker="Réalisations" title={<>Ce que j'ai <em className="text-gold">construit</em></>}>
                    {projects.length} projets, de l'IA générative à l'infrastructure réseau. Chacun part de la même
                    question : comment le système fonctionne-t-il vraiment ?
                </SectionHead>

                <div className="space-y-24 md:space-y-32">
                    {featured.map((p, i) => (
                        <Featured key={p.slug} project={p} flip={i % 2 === 1} />
                    ))}
                </div>

                <div className="mt-28">
                    <div className="mb-10 flex flex-col gap-6 border-b border-violet-line pb-6 md:flex-row md:items-end md:justify-between">
                        <h3 className="font-display text-3xl">Autres réalisations</h3>
                        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrer par domaine">
                            {(['all', ...Object.keys(DOMAINS)] as (Domain | 'all')[]).filter((d) => counts[d]).map((d) => (
                                <button
                                    key={d}
                                    role="tab"
                                    aria-selected={domain === d}
                                    onClick={() => setDomain(d)}
                                    className={`border px-3 py-1.5 text-sm transition-colors ${
                                        domain === d
                                            ? 'border-gold bg-gold text-ink'
                                            : 'border-violet-line text-paper-muted hover:border-blue hover:text-paper'
                                    }`}
                                >
                                    {d === 'all' ? 'Tout' : DOMAINS[d]}
                                    <span className="ml-1.5 font-mono text-[11px] opacity-70">{counts[d]}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        <AnimatePresence mode="popLayout">
                            {rest.map((p) => (
                                <Compact key={p.slug} project={p} />
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    <p className="mt-12 text-sm text-paper-muted">
                        Code et notebooks sur{' '}
                        <a className="link" href="https://github.com/Alphonso0606?tab=repositories" target="_blank" rel="noopener noreferrer">
                            github.com/Alphonso0606
                        </a>
                        .
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Projects;
