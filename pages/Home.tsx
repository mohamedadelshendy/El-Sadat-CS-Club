import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Learning from '../components/sections/Learning';
import TechStack from '../components/sections/TechStack';
import Contact from '../components/sections/Contact';

export default function Home() {
    const location = useLocation();

    useEffect(() => {
        if (location.state && location.state.scrollTo) {
            const { scrollTo } = location.state;
            const element = document.getElementById(scrollTo);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        } else if (location.hash) {
            const id = location.hash.replace('#', '');
            const element = document.getElementById(id);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            }
        }
    }, [location]);

    return (
        <main className="w-full bg-background text-foreground">
            <section id="hero"><Hero /></section>
            <section id="about"><About /></section>
            <section id="learning"><Learning /></section>
            <section id="tech"><TechStack /></section>
            <section id="contact"><Contact /></section>
        </main>
    )
}
