import { motion } from 'framer-motion';
import SectionHead from '../SectionHead';

const steps = [
    {
        n: '01',
        verb: 'Think',
        title: 'Comprendre le système',
        text: "Avant d'écrire une ligne, je démonte le problème : quels flux, quelles données, quelles contraintes. Je veux savoir pourquoi un outil marche, pas seulement comment l'appeler.",
    },
    {
        n: '02',
        verb: 'Design',
        title: "Dessiner l'architecture",
        text: 'Découpage en services, contrats d\'API, stockage, sécurité, réseau. Le plan vient avant le chantier, et il doit tenir quand la charge ou le périmètre grandit.',
    },
    {
        n: '03',
        verb: 'Build',
        title: 'Livrer du concret',
        text: "Un système qui tourne vaut plus qu'une maquette. Je construis, je conteneurise, je mesure, et j'itère jusqu'à ce que ça fonctionne vraiment.",
    },
];

/** Schéma d'architecture type, dessiné comme un plan. */
const Diagram = () => {
    const box = 'fill-ink-100 stroke-violet-line';
    return (
        <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label="Schéma d'une architecture : client, passerelle, services, données et IA">
            <defs>
                <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                    <path d="M0 0 L8 4 L0 8 z" fill="#1677FF" />
                </marker>
            </defs>
            <g className="font-mono" fontSize="11">
                {/* client */}
                <rect x="10" y="125" width="90" height="50" className={box} />
                <text x="55" y="154" textAnchor="middle" fill="#EFEAF6">Client</text>
                {/* gateway */}
                <rect x="150" y="115" width="100" height="70" fill="#2B104D" stroke="#D4A52C" />
                <text x="200" y="146" textAnchor="middle" fill="#EFEAF6">API</text>
                <text x="200" y="162" textAnchor="middle" fill="#EFEAF6">Gateway</text>
                {/* services */}
                {[
                    [30, 'Auth'],
                    [125, 'Métier'],
                    [220, 'IA / RAG'],
                ].map(([y, t]) => (
                    <g key={t as string}>
                        <rect x="300" y={y as number} width="100" height="46" className={box} />
                        <text x="350" y={(y as number) + 27} textAnchor="middle" fill="#EFEAF6">{t}</text>
                        <path d={`M250 150 C 275 150, 275 ${(y as number) + 23}, 298 ${(y as number) + 23}`} fill="none" stroke="#1677FF" strokeWidth="1.2" markerEnd="url(#arr)" />
                    </g>
                ))}
                {/* data */}
                <path d="M440 70 v-14 a30 8 0 0 1 60 0 v28 a30 8 0 0 1 -60 0 z M440 56 a30 8 0 0 0 60 0" fill="#150B26" stroke="#3A2459" />
                <text x="470" y="108" textAnchor="middle" fill="#A99FBD">SQL</text>
                <path d="M440 238 v-14 a30 8 0 0 1 60 0 v28 a30 8 0 0 1 -60 0 z M440 224 a30 8 0 0 0 60 0" fill="#150B26" stroke="#3A2459" />
                <text x="470" y="276" textAnchor="middle" fill="#A99FBD">Vecteurs</text>
                <path d="M400 53 H436" stroke="#1677FF" strokeWidth="1.2" markerEnd="url(#arr)" />
                <path d="M400 243 H436" stroke="#1677FF" strokeWidth="1.2" markerEnd="url(#arr)" />
                <path d="M100 150 H146" stroke="#1677FF" strokeWidth="1.2" markerEnd="url(#arr)" />
                {/* cotes */}
                <path d="M10 205 V215 M10 210 H250 M250 205 V215" stroke="#6E6386" />
                <text x="130" y="228" textAnchor="middle" fill="#6E6386" fontSize="10">périmètre exposé</text>
                <text x="10" y="18" fill="#D4A52C" fontSize="10">FIG. 02 · ARCHITECTURE TYPE</text>
            </g>
        </svg>
    );
};

const Method = () => (
    <section id="methode" className="border-y border-violet-line bg-violet/25 py-24 md:py-32">
        <div className="page">
            <SectionHead index="02" kicker="Méthode" title={<>Think. Design. <em className="text-gold">Build.</em></>}>
                Le surnom vient d'une façon de travailler : comprendre le système dans son ensemble,
                le dessiner, puis le construire pour de vrai.
            </SectionHead>

            <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">
                <ol className="space-y-10">
                    {steps.map((s, i) => (
                        <motion.li
                            key={s.n}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.6, delay: i * 0.08 }}
                            className="grid grid-cols-[3.5rem_1fr] gap-4"
                        >
                            <span className="font-mono text-sm text-gold">{s.n}</span>
                            <div>
                                <p className="label !text-blue-light">{s.verb}</p>
                                <h3 className="mt-1 font-display text-2xl">{s.title}</h3>
                                <p className="mt-3 leading-relaxed text-paper-muted">{s.text}</p>
                            </div>
                        </motion.li>
                    ))}
                </ol>
                <div className="corners border border-violet-line bg-ink/60 p-4 md:p-6">
                    <Diagram />
                </div>
            </div>
        </div>
    </section>
);

export default Method;
