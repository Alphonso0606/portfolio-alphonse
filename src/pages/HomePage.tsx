import Hero from '@components/Hero/Hero';
import Projects from '@components/Projects/Projects';
import About from '@components/About/About';
import Contact from '@components/Contact/Contact';

const HomePage = () => {
    return (
        <>
            <Hero />
            <Projects />
            <About />
            <Contact />
        </>
    );
};

export default HomePage;