import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl, navLinks, profile } from '../data/portfolioData';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function Header({ theme, onToggleTheme, activeSection }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') setMobileOpen(false);
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    const isDark = theme === 'dark';

    return (
        <header className="st-header">
            <div className="st-container st-header-inner">
                <a className="st-brand" href="#beranda">
                    <span className="st-brand-mark" aria-hidden="true">
                        {profile.initials}
                    </span>
                    <span className="st-brand-text">
                        {profile.brandName}
                        <em> · {profile.brandSub}</em>
                    </span>
                </a>

                <nav className="st-nav-desktop" aria-label="Navigasi Utama">
                    {navLinks.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`st-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                        >
                            <span>{item.label}</span>
                            {activeSection === item.id && (
                                <motion.span
                                    layoutId="navActiveDot"
                                    className="st-nav-dot"
                                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                />
                            )}
                        </a>
                    ))}
                </nav>

                <div className="st-header-actions">
                    <button
                        type="button"
                        className="st-icon-btn"
                        onClick={onToggleTheme}
                        aria-label={isDark ? 'Ubah ke Tema Terang' : 'Ubah ke Tema Gelap'}
                        title={isDark ? 'Tema Terang' : 'Tema Gelap'}
                    >
                        <i className={isDark ? 'fas fa-sun' : 'fas fa-moon'} />
                    </button>

                    <a
                        href={buildWhatsAppUrl('Halo Aditya, saya ingin bertanya seputar proyek / jasa website.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="st-header-wa"
                    >
                        <i className="fab fa-whatsapp" />
                        <span>WhatsApp</span>
                    </a>

                    <button
                        type="button"
                        className="st-icon-btn st-mobile-toggle"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        aria-label="Toggle Menu"
                        aria-expanded={mobileOpen}
                    >
                        <i className={mobileOpen ? 'fas fa-times' : 'fas fa-bars'} />
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.nav
                        className="st-mobile-drawer"
                        aria-label="Menu Mobile"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                    >
                        <div className="st-container st-mobile-drawer-inner">
                            {navLinks.map((item, idx) => (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    className={`st-mobile-link ${activeSection === item.id ? 'is-active' : ''}`}
                                    onClick={() => setMobileOpen(false)}
                                >
                                    <span className="st-mono-idx">0{idx + 1}</span>
                                    <span>{item.label}</span>
                                </a>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}
