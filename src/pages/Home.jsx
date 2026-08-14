import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroNetwork from '../components/HeroNetwork';
import AboutMe from '../components/AboutMe';
import Process from '../components/Process';
import Experience from '../components/Experience';
import Values from '../components/Values';
import Services from '../components/Services';
import FinalCta from '../components/FinalCta';
import Contact from '../components/Contact';

const HEADER_OFFSET = 70;

export default function Home() {
    const location = useLocation();

    useEffect(() => {
        if (!location.hash) return;
        const id = location.hash.slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - HEADER_OFFSET;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }, [location]);

    return (
        <>
            <HeroNetwork />
            <AboutMe />
            <Process />
            <Experience />
            <Values />
            <Services />
            <FinalCta />
            <Contact />
        </>
    );
}
