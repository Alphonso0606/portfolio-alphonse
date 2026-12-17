import { motion } from 'framer-motion';
import SectionHead from '../SectionHead';
import { certifications, skills, timeline } from '../../data/profile';

const About = () => (
    <section id="parcours" className="py-24 md:py-32">
        <div className="page">
            <SectionHead index="03" kicker="Parcours" title={<>Les <em className="text-gold">fondations</em></>}>
                Une formation d'ingénieur en génie informatique, des stages au Gabon et au Maroc, et une
                curiosité qui va de la couche réseau jusqu'aux modèles d'IA.
            </SectionHead>

            <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
                {/* Chronologie */}
                <ol className="relative border-l border-violet-line">
                    {timeline.map((t, i) => (
                        <motion.li
                            key={t.title + t.period}
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{ duration: 0.5, delay: i * 0.05 }}
                            className="relative pb-12 pl-8 last:pb-0"
                        >
                            <span
                                className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] ${t.kind === 'xp' ? 'bg-gold' : 'border border-blue bg-ink'}`}
                                aria-hidden="true"
                            />
                            <p className="label">
                                {t.period} <span className="mx-2 text-paper-faint/50">/</span> {t.place}
                            </p>
                            <h3 className="mt-2 font-display text-2xl leading-snug">{t.title}</h3>
                            <p className="mt-1 text-paper">{t.org}</p>
                            <p className="mt-3 leading-relaxed text-paper-muted">{t.text}</p>
                        </motion.li>
                    ))}
                </ol>

                <div className="space-y-14">
                    <div>
                        <h3 className="label mb-6 !text-gold">Boîte à outils</h3>
                        <dl className="space-y-5">
                            {skills.map((s) => (
                                <div key={s.group} className="border-t border-violet-line pt-4">
                                    <dt className="font-display text-lg">{s.group}</dt>
                                    <dd className="mt-1.5 text-sm leading-relaxed text-paper-muted">{s.items.join(' · ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div>
                        <h3 className="label mb-6 !text-gold">Certifications</h3>
                        <ul className="space-y-3">
                            {certifications.map((c) => (
                                <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-violet-line/60 pb-3 text-sm">
                                    <span>
                                        {c.name} <span className="text-paper-faint">· {c.issuer}</span>
                                    </span>
                                    <span className="font-mono text-xs text-paper-faint">{c.year}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default About;
