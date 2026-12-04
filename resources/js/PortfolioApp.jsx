import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import { ScrollProgressRule } from './components/MotionPrimitives';

export default function PortfolioApp() {
    const [theme, setTheme] = useState(() => {
        if (typeof window === 'undefined') return 'dark';
        return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    });
    const [activeSection, setActiveSection] = useState('beranda');
    const [selectedItem, setSelectedItem] = useState(null);
    const [orderPrefill, setOrderPrefill] = useState(null);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio-theme', theme);
    }, [theme]);

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 140;

            sections.forEach((section) => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');

                if (id && scrollPos >= top && scrollPos < top + height) {
                    setActiveSection(id);
                }
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    };

    const handleOrder = ({ subject, message }) => {
        setOrderPrefill({ subject, message, timestamp: Date.now() });
        const contactEl = document.getElementById('kontak');
        if (contactEl) {
            contactEl.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <MotionConfig reducedMotion="user">
            <div className="st-page">
                <ScrollProgressRule />
                <Header
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    activeSection={activeSection}
                />
                <main>
                    <Hero />
                    <AboutSection />
                    <SkillsSection />
                    <ServicesSection onOrder={handleOrder} />
                    <ProjectsSection onSelectProject={setSelectedItem} />
                    <ContactSection prefill={orderPrefill} />
                </main>
                <Footer />
                <ProjectModal
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                    onOrder={handleOrder}
                />
            </div>
        </MotionConfig>
    );
}
