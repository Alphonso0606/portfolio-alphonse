import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';

const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => (
    <section id="top" className="relative overflow-hidden pt-16">
        {/* Trame de plan, estompée vers les bords */}
        <div
            className="blueprint pointer-events-none absolute inset-0"
            style={{ maskImage: 'radial-gradient(ellipse 80% 70% at 60% 40%, #000 30%, transparent 80%)', WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 60% 40%, #000 30%, transparent 80%)' }}
            aria-hidden="true"
        />
        <div className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-violet opacity-60 blur-3xl" aria-hidden="true" />

        <div className="page relative grid min-h-[calc(100svh-4rem)] items-center gap-12 py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
                <motion.p {...rise(0)} className="label mb-8 flex items-center gap-3">
                    <span className="h-px w-10 bg-gold" />
                    Ingénieur d'État en génie informatique
                </motion.p>

                <motion.h1 {...rise(0.08)} className="font-display text-[clamp(2.8rem,7.5vw,6rem)] font-light leading-[0.95] tracking-[-0.02em]">
                    Alphonse Sorel
                    <br />
                    <span className="font-semibold">Evini Ngoua</span>
                </motion.h1>

                <motion.p {...rise(0.16)} className="mt-6 font-display text-2xl italic text-gold md:text-3xl">
                    L'Architecte.
                </motion.p>

                <motion.p {...rise(0.24)} className="mt-6 max-w-xl text-lg leading-relaxed text-paper-muted">
                    Je ne veux pas seulement savoir utiliser une technologie : je veux comprendre comment elle
                    fonctionne, comment ses composants s'articulent, puis <span className="text-paper">concevoir les systèmes
                    qui la font tourner</span>. IA et RAG, data, microservices, réseaux et sécurité.
                </motion.p>

                <motion.div {...rise(0.32)} className="mt-10 flex flex-col gap-3 sm:flex-row">
                    <a href="#projets" className="btn-gold">
                        Voir les réalisations <ArrowDown size={16} />
                    </a>
                    <a href="/cv_Alphonse_Sorel_Evini_Ngoua.pdf" download="CV_Alphonse_Sorel_Evini_Ngoua.pdf" className="btn-line">
                        <Download size={16} /> Télécharger le CV
                    </a>
                </motion.div>

                <motion.dl {...rise(0.4)} className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-violet-line pt-6">
                    {[
                        ['Base', 'Fès, Maroc'],
                        ['Formation', 'UPF · EST Laâyoune'],
                        ['Mobilité', 'Maroc · Gabon · Intl.'],
                    ].map(([k, v]) => (
                        <div key={k}>
                            <dt className="label">{k}</dt>
                            <dd className="mt-1.5 text-sm text-paper">{v}</dd>
                        </div>
                    ))}
                </motion.dl>
            </div>

            {/* Portrait encadré comme une planche */}
            <motion.figure
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto w-full max-w-[22rem] lg:max-w-none"
            >
                <div className="mb-3 flex items-center gap-2 text-paper-faint" aria-hidden="true">
                    <span className="h-2 w-px bg-paper-faint" />
                    <span className="h-px flex-1 bg-paper-faint/50" />
                    <span className="font-mono text-[10px]">PL. 01</span>
                    <span className="h-px flex-1 bg-paper-faint/50" />
                    <span className="h-2 w-px bg-paper-faint" />
                </div>
                <div className="corners border border-violet-line bg-violet/40 p-3">
                    <img
                        src="/profile-photo.jpeg"
                        alt="Portrait d'Alphonse Sorel Evini Ngoua"
                        className="aspect-[4/5] w-full object-cover"
                    />
                </div>
                <figcaption className="mt-3 flex justify-between font-mono text-[11px] text-paper-faint">
                    <span>Think · Design · Build</span>
                    <span className="text-gold">#2B104D</span>
                </figcaption>
            </motion.figure>
        </div>
    </section>
);

export default Hero;
