import { Monogram } from './Navigation';

const Footer = () => (
    <footer className="border-t border-violet-line">
        <div className="page flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
                <Monogram className="h-10 w-10" />
                <div>
                    <p className="font-display text-lg">Alphonse Sorel Evini Ngoua</p>
                    <p className="label">Think · Design · Build</p>
                </div>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper-muted">
                <a className="hover:text-paper" href="https://github.com/Alphonso0606" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="hover:text-paper" href="https://www.linkedin.com/in/alphonse-sorel-evini-ngoua-0a62582aa/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="hover:text-paper" href="mailto:eviningouaalphonsesorel@gmail.com">Email</a>
                <span className="text-paper-faint">© {new Date().getFullYear()}</span>
            </div>
        </div>
    </footer>
);

export default Footer;
