import { Github, Linkedin, Mail, Phone } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        {
            name: 'GitHub',
            icon: Github,
            href: 'https://github.com/Alphonso0606',
            color: 'hover:text-text-primary',
        },
        {
            name: 'LinkedIn',
            icon: Linkedin,
            href: 'https://www.linkedin.com/in/alphonse-sorel-evini-ngoua-0a62582aa/',
            color: 'hover:text-primary',
        },
        {
            name: 'Email',
            icon: Mail,
            href: 'mailto:eviningouaalphonsesorel@gmail.com',
            color: 'hover:text-secondary',
        },
        {
            name: 'Phone',
            icon: Phone,
            href: 'tel:+212774110753',
            color: 'hover:text-accent-cyan',
        },
    ];

    return (
        <footer className="relative border-t border-dark-300/50">
            <div className="section-container py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <h3 className="font-mono font-bold text-xl mb-2 gradient-text">
                            ASE_Infrastructure
                        </h3>
                        <p className="text-text-secondary text-sm">
                            Building resilient distributed systems from network to cloud.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-mono font-semibold mb-4 text-text-primary">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#projects" className="text-text-secondary hover:text-primary transition-colors">
                                    Projects
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="text-text-secondary hover:text-primary transition-colors">
                                    About
                                </a>
                            </li>
                            <li>
                                <a href="#contact" className="text-text-secondary hover:text-primary transition-colors">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-mono font-semibold mb-4 text-text-primary">Connect</h4>
                        <div className="flex gap-4">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`p-2 rounded-lg bg-dark-200 text-text-secondary ${link.color} transition-all duration-300 hover:scale-110`}
                                    aria-label={link.name}
                                >
                                    <link.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-dark-300/30">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary">
                        <p>
                            © {currentYear} Alphonse Sorel Evini Ngoua. All rights reserved.
                        </p>
                        <p className="font-mono">
                            Built with <span className="text-primary">React</span> +{' '}
                            <span className="text-secondary">TypeScript</span> +{' '}
                            <span className="text-accent-cyan">Tailwind</span>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;