import { useState } from 'react';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import SectionHead from '../SectionHead';

// Clés chargées depuis .env.local
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const channels = [
    { label: 'Email', value: 'eviningouaalphonsesorel@gmail.com', href: 'mailto:eviningouaalphonsesorel@gmail.com' },
    { label: 'Téléphone', value: '+212 774 110 753', href: 'tel:+212774110753' },
    { label: 'LinkedIn', value: 'alphonse-sorel-evini-ngoua', href: 'https://www.linkedin.com/in/alphonse-sorel-evini-ngoua-0a62582aa/' },
    { label: 'GitHub', value: 'Alphonso0606', href: 'https://github.com/Alphonso0606' },
];

const empty = { name: '', email: '', company: '', message: '' };

const Contact = () => {
    const [form, setForm] = useState(empty);
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name: form.name,
                    email: form.email,
                    from_name: form.name,
                    company: form.company || 'Non renseignée',
                    message: form.message,
                },
                EMAILJS_PUBLIC_KEY,
            );
            setStatus('success');
            setForm(empty);
        } catch (error) {
            console.error('EmailJS error:', error);
            setStatus('error');
        }
    };

    const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const busy = status === 'loading';

    return (
        <section id="contact" className="py-24 md:py-32">
            <div className="page">
                <SectionHead index="04" kicker="Contact" title={<>Un système à <em className="text-gold">concevoir</em>&nbsp;?</>}>
                    Stage, poste, mission ou simple échange technique : écrivez-moi, je réponds rapidement.
                </SectionHead>

                <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
                    <div>
                        <ul className="divide-y divide-violet-line border-y border-violet-line">
                            {channels.map((c) => (
                                <li key={c.label}>
                                    <a
                                        href={c.href}
                                        target={c.href.startsWith('http') ? '_blank' : undefined}
                                        rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="group flex items-center justify-between gap-4 py-5"
                                    >
                                        <span>
                                            <span className="label block">{c.label}</span>
                                            <span className="mt-1 block break-all text-paper transition-colors group-hover:text-blue-light">{c.value}</span>
                                        </span>
                                        <ArrowUpRight size={18} className="shrink-0 text-paper-faint transition-colors group-hover:text-gold" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-sm text-paper-muted">
                            Basé à Fès, Maroc. Mobile au Maroc, au Gabon et à l'international.
                        </p>
                    </div>

                    <form onSubmit={submit} className="corners space-y-5 border border-violet-line bg-violet/20 p-6 md:p-8">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="block">
                                <span className="label mb-2 block">Nom *</span>
                                <input name="name" required value={form.name} onChange={change} disabled={busy} className="field" autoComplete="name" />
                            </label>
                            <label className="block">
                                <span className="label mb-2 block">Email *</span>
                                <input type="email" name="email" required value={form.email} onChange={change} disabled={busy} className="field" autoComplete="email" />
                            </label>
                        </div>
                        <label className="block">
                            <span className="label mb-2 block">Entreprise</span>
                            <input name="company" value={form.company} onChange={change} disabled={busy} className="field" autoComplete="organization" />
                        </label>
                        <label className="block">
                            <span className="label mb-2 block">Message *</span>
                            <textarea name="message" required rows={5} value={form.message} onChange={change} disabled={busy} className="field resize-none" />
                        </label>

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm" role="status" aria-live="polite">
                                {status === 'success' && <span className="text-gold">Message envoyé. Merci, je reviens vers vous vite.</span>}
                                {status === 'error' && (
                                    <span className="text-[#ff8a9a]">
                                        L'envoi a échoué. Écrivez-moi directement à{' '}
                                        <a className="link" href="mailto:eviningouaalphonsesorel@gmail.com">mon adresse email</a>.
                                    </span>
                                )}
                            </p>
                            <button type="submit" disabled={busy} className="btn-gold shrink-0 disabled:opacity-60">
                                {busy ? <><Loader2 size={16} className="animate-spin" /> Envoi…</> : 'Envoyer'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
