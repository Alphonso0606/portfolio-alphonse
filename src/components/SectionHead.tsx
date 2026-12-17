import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
    index: string;
    kicker: string;
    title: ReactNode;
    children?: ReactNode;
}

const SectionHead = ({ index, kicker, title, children }: Props) => (
    <motion.header
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1fr_1fr] md:items-end"
    >
        <div>
            <p className="label mb-4 flex items-center gap-3">
                <span className="text-gold">{index}</span>
                <span className="h-px w-8 bg-violet-line" />
                {kicker}
            </p>
            <h2 className="font-display text-4xl font-light leading-[1.05] tracking-[-0.01em] md:text-6xl">{title}</h2>
        </div>
        {children && <p className="max-w-md leading-relaxed text-paper-muted md:justify-self-end">{children}</p>}
    </motion.header>
);

export default SectionHead;
