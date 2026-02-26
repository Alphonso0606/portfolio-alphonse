import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle, Download, Loader2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

// 🔑 Clés chargées depuis .env.local (ne jamais hardcoder ici !)
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: '',
    });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMsg('');

        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name: formData.name,           // {{name}} affiché dans le corps
                    email: formData.email,         // {{email}} utilisé comme Reply To
                    from_name: formData.name,      // {{from_name}} dans le Subject
                    company: formData.company || 'Non renseignée',
                    message: formData.message,     // {{message}} dans le corps
                },
                EMAILJS_PUBLIC_KEY
            );

            setStatus('success');
            setTimeout(() => {
                setStatus('idle');
                setFormData({ name: '', email: '', company: '', message: '' });
            }, 4000);
        } catch (error) {
            console.error('EmailJS error:', error);
            setStatus('error');
            setErrorMsg("Une erreur s'est produite. Réessayez ou contactez-moi directement par email.");
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'eviningouaalphonsesorel@gmail.com',
            href: 'mailto:eviningouaalphonsesorel@gmail.com',
            color: 'text-primary',
            bg: 'bg-primary/10',
        },
        {
            icon: Phone,
            label: 'Téléphone',
            value: '+212 774 110 753',
            href: 'tel:+212774110753',
            color: 'text-secondary',
            bg: 'bg-secondary/10',
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            value: 'alphonse-sorel-evini-ngoua',
            href: 'https://www.linkedin.com/in/alphonse-sorel-evini-ngoua-0a62582aa/',
            color: 'text-accent-cyan',
            bg: 'bg-accent-cyan/10',
        },
        {
            icon: MapPin,
            label: 'Localisation',
            value: 'Fès, Maroc',
            href: '#',
            color: 'text-accent-purple',
            bg: 'bg-accent-purple/10',
        },
    ];

    const availability = [
        { label: 'Disponibilité', value: 'Février 2026' },
        { label: 'Type de stage', value: 'Stage PFE (4-6 mois)' },
        { label: 'Mobilité', value: 'Maroc, Gabon, International' },
        { label: 'Domaines', value: 'Audit, Conseil, Finance, Big Data' },
    ];

    return (
        <section id="contact" className="section-padding relative">
            <div className="section-container">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 md:mb-16 px-4"
                >
                    <div className="inline-block mb-4">
                        <span className="font-mono text-sm text-primary px-4 py-2 bg-primary/10 rounded-full">
                            &lt;Contact /&gt;
                        </span>
                    </div>
                    <h2 className="text-3xl md:text-display-md font-bold mb-4 md:mb-6">
                        Discutons de votre <span className="gradient-text">projet</span>
                    </h2>
                    <p className="text-base md:text-xl text-text-secondary max-w-2xl mx-auto">
                        Vous cherchez un ingénieur Full-Stack, Big Data ou systèmes distribués ?
                        Je suis disponible pour un stage PFE à partir de février 2026.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-6 md:gap-12 max-w-6xl mx-auto">

                    {/* Left Column - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="glass rounded-2xl p-5 md:p-8">
                            <h3 className="text-xl md:text-2xl font-bold text-text-primary mb-5 md:mb-6">
                                Envoyer un message
                            </h3>

                            {/* Success State */}
                            {status === 'success' ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-12 text-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-accent-green/10 flex items-center justify-center mb-4">
                                        <CheckCircle className="text-accent-green" size={48} />
                                    </div>
                                    <p className="text-xl font-semibold text-text-primary mb-2">
                                        Message envoyé !
                                    </p>
                                    <p className="text-text-secondary text-sm">
                                        Je vous répondrai dans les plus brefs délais.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">

                                    {/* Error Banner */}
                                    {status === 'error' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex items-start gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400"
                                        >
                                            <AlertCircle size={18} className="shrink-0 mt-0.5" />
                                            <p className="text-sm">{errorMsg}</p>
                                        </motion.div>
                                    )}

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-mono text-text-secondary mb-2">
                                                Nom complet *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                required
                                                value={formData.name}
                                                onChange={handleChange}
                                                disabled={status === 'loading'}
                                                className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                                placeholder="Votre nom"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-mono text-text-secondary mb-2">
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                required
                                                value={formData.email}
                                                onChange={handleChange}
                                                disabled={status === 'loading'}
                                                className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                                placeholder="exemple@company.com"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="company" className="block text-sm font-mono text-text-secondary mb-2">
                                            Entreprise
                                        </label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleChange}
                                            disabled={status === 'loading'}
                                            className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                            placeholder="Votre entreprise"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-mono text-text-secondary mb-2">
                                            Message *
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={5}
                                            disabled={status === 'loading'}
                                            className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                                            placeholder="Parlez-moi de votre projet..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="w-full btn-primary flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2 size={18} className="animate-spin" />
                                                Envoi en cours...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="group-hover:translate-x-1 transition-transform" size={18} />
                                                Envoyer le message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-5 md:space-y-6"
                    >
                        {/* Contact Info */}
                        <div className="glass rounded-2xl p-5 md:p-8">
                            <h3 className="text-lg md:text-xl font-bold text-text-primary mb-4 md:mb-6">
                                Informations de contact
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                                {contactInfo.map((info) => (
                                    <a
                                        key={info.label}
                                        href={info.href}
                                        target={info.href.startsWith('http') ? '_blank' : undefined}
                                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="flex items-center gap-3 p-3 md:p-4 rounded-lg bg-dark-200 hover:bg-dark-300 transition-all group"
                                    >
                                        <div className={`p-2.5 rounded-lg ${info.bg} ${info.color} group-hover:scale-110 transition-transform shrink-0`}>
                                            <info.icon size={18} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-xs font-mono text-text-muted mb-0.5">{info.label}</p>
                                            <p className="text-sm font-medium text-text-primary truncate">{info.value}</p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Availability */}
                        <div className="glass rounded-2xl p-5 md:p-8">
                            <h3 className="text-lg md:text-xl font-bold text-text-primary mb-4 md:mb-6">
                                Disponibilité
                            </h3>
                            <div className="space-y-2 md:space-y-3">
                                {availability.map((item) => (
                                    <div key={item.label} className="flex justify-between items-center p-3 md:p-4 rounded-lg bg-dark-200 gap-4">
                                        <span className="text-xs md:text-sm font-mono text-text-muted shrink-0">{item.label}</span>
                                        <span className="text-xs md:text-sm font-semibold text-text-primary text-right">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CV Download */}
                        <div className="glass rounded-2xl p-5 md:p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
                            <h3 className="text-base md:text-lg font-bold text-text-primary mb-2">
                                Télécharger mon CV
                            </h3>
                            <p className="text-xs md:text-sm text-text-secondary mb-4">
                                Consultez mon parcours complet et mes compétences techniques détaillées.
                            </p>
                            <a
                                href="/cv_Alphonse_Sorel_Evini_Ngoua.pdf"
                                download="CV_Alphonse_Sorel_Evini_Ngoua.pdf"
                                className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
                            >
                                <Download size={18} />
                                Télécharger le CV (PDF)
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;