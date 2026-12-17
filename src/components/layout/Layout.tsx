import { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

const Layout = ({ children }: { children: ReactNode }) => (
    <div className="min-h-screen bg-ink">
        <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold focus:text-ink focus:px-3 focus:py-2"
        >
            Aller au contenu
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
    </div>
);

export default Layout;
