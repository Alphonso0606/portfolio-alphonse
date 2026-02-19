import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        message: '',
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send the form data to a backend
        console.log('Form submitted:', formData);
        setIsSubmitted(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', company: '', message: '' });
        }, 3000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const contactInfo = [
        {
            icon: Mail,
            label: 'Email',
            value: 'eviningouaalphonsesorel@gmail.com',
            href: 'mailto:eviningouaalphonsesorel@gmail.com',
            color: 'text-primary',
        },
        {
            icon: Phone,
            label: 'Téléphone',
            value: '+212 774 110 753',
            href: 'tel:+212774110753',
            color: 'text-secondary',
        },
        {
            icon: Linkedin,
            label: 'LinkedIn',
            value: 'alphonse-sorel-evini-ngoua',
            href: 'https://www.linkedin.com/in/alphonse-sorel-evini-ngoua-0a62582aa/',
            color: 'text-accent-cyan',
        },
        {
            icon: MapPin,
            label: 'Localisation',
            value: 'Fès, Maroc',
            href: '#',
            color: 'text-accent-purple',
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
                    className="text-center mb-16"
                >
                    <div className="inline-block mb-4">
            <span className="font-mono text-sm text-primary px-4 py-2 bg-primary/10 rounded-full">
              &lt;Contact /&gt;
            </span>
                    </div>
                    <h2 className="text-display-md font-bold mb-6">
                        Discutons de votre <span className="gradient-text">projet</span>
                    </h2>
                    <p className="text-xl text-text-secondary max-w-2xl mx-auto">
                        Vous cherchez un ingénieur Full-Stack, Big Data ou systèmes distribués ?
                        Je suis disponible pour un stage PFE à partir de février 2026.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Left Column - Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="glass rounded-2xl p-8">
                            <h3 className="text-2xl font-bold text-text-primary mb-6">
                                Envoyer un message
                            </h3>

                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center justify-center py-12"
                                >
                                    <CheckCircle className="text-accent-green mb-4" size={64} />
                                    <p className="text-xl font-semibold text-text-primary mb-2">
                                        Message envoyé !
                                    </p>
                                    <p className="text-text-secondary text-center">
                                        Je vous répondrai dans les plus brefs délais.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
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
                                            className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                            placeholder="exemple"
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
                                            className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                            placeholder="exemple@company.com"
                                        />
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
                                            className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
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
                                            className="w-full px-4 py-3 rounded-lg bg-dark-200 border border-dark-300 text-text-primary placeholder-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                                            placeholder="Parlez-moi de votre projet..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full btn-primary flex items-center justify-center gap-2 group"
                                    >
                                        <Send className="group-hover:translate-x-1 transition-transform" size={20} />
                                        Envoyer le message
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Column - Contact Info & Availability */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {/* Contact Information */}
                        <div className="glass rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-text-primary mb-6">
                                Informations de contact
                            </h3>
                            <div className="space-y-4">
                                {contactInfo.map((info) => (
                                    <a
                                        key={info.label}
                                        href={info.href}
                                        target={info.href.startsWith('http') ? '_blank' : undefined}
                                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="flex items-center gap-4 p-4 rounded-lg bg-dark-200 hover:bg-dark-300 transition-all group"
                                    >
                                        <div className={`p-3 rounded-lg bg-dark-100 ${info.color} group-hover:scale-110 transition-transform`}>
                                            <info.icon size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-mono text-text-muted mb-1">
                                                {info.label}
                                            </p>
                                            <p className="text-sm font-medium text-text-primary">
                                                {info.value}
                                            </p>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Availability */}
                        <div className="glass rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-text-primary mb-6">
                                Disponibilité
                            </h3>
                            <div className="space-y-4">
                                {availability.map((item) => (
                                    <div
                                        key={item.label}
                                        className="flex justify-between items-center p-4 rounded-lg bg-dark-200"
                                    >
                    <span className="text-sm font-mono text-text-muted">
                      {item.label}
                    </span>
                                        <span className="text-sm font-semibold text-text-primary">
                      {item.value}
                    </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick CTA */}
                        <div className="glass rounded-2xl p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-primary/20">
                            <h3 className="text-lg font-bold text-text-primary mb-3">
                                Télécharger mon CV
                            </h3>
                            <p className="text-sm text-text-secondary mb-6">
                                Consultez mon parcours complet et mes compétences techniques détaillées.
                            </p>
                            <a
                                href="#"
                                download
                                className="btn-primary w-full flex items-center justify-center gap-2"
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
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