import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
    { n: '01', name: 'Projets', href: '#projets' },
    { n: '02', name: 'Méthode', href: '#methode' },
    { n: '03', name: 'Parcours', href: '#parcours' },
    { n: '04', name: 'Contact', href: '#contact' },
];

export const Monogram = ({ className = '' }: { className?: string }) => (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect x="0.5" y="0.5" width="39" height="39" fill="#2B104D" stroke="#D4A52C" />
        {/* « A » tracé comme une ferme de charpente */}
        <path d="M9 31 L20 9 L31 31 M13.5 22 H26.5" fill="none" stroke="#EFEAF6" strokeWidth="2.2" strokeLinejoin="miter" />
        <circle cx="20" cy="9" r="1.8" fill="#D4A52C" />
        <path d="M9 34.5 H31" stroke="#1677FF" strokeWidth="1" />
    </svg>
);

const Navigation = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
    }, [open]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
                scrolled || open ? 'bg-ink/95 border-b border-violet-line backdrop-blur' : 'bg-transparent'
            }`}
        >
            <nav className="page flex h-16 items-center justify-between" aria-label="Navigation principale">
                <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                    <Monogram className="h-9 w-9" />
                    <span className="leading-tight">
                        <span className="block font-display text-[17px] font-semibold">Alphonse Evini</span>
                        <span className="label block !text-[10px]">L'Architecte</span>
                    </span>
                </a>

                <ul className="hidden items-center gap-8 md:flex">
                    {links.map((l) => (
                        <li key={l.href}>
                            <a href={l.href} className="group text-sm text-paper-muted transition-colors hover:text-paper">
                                <span className="mr-1.5 font-mono text-[11px] text-gold">{l.n}</span>
                                {l.name}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a href="/cv_Alphonse_Sorel_Evini_Ngoua.pdf" download className="btn-line !px-4 !py-2">
                            CV
                        </a>
                    </li>
                </ul>

                <button
                    className="p-2 md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                    aria-expanded={open}
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {open && (
                <div className="page h-[calc(100dvh-4rem)] border-t border-violet-line pt-8 md:hidden">
                    <ul className="space-y-6">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 font-display text-3xl">
                                    <span className="font-mono text-xs text-gold">{l.n}</span>
                                    {l.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <a href="/cv_Alphonse_Sorel_Evini_Ngoua.pdf" download className="btn-gold mt-10 w-full">
                        Télécharger le CV
                    </a>
                </div>
            )}
        </header>
    );
};

export default Navigation;
