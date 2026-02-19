import { ReactNode } from 'react';
import Navigation from './Navigation.tsx';
import Footer from './Footer.tsx';

interface LayoutProps {
    children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="min-h-screen bg-dark relative overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="fixed inset-0 network-bg opacity-30 pointer-events-none" />

            {/* Animated Gradient Orbs */}
            <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-pulse-slow pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px] animate-pulse-slow delay-1000 pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10">
                <Navigation />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default Layout;