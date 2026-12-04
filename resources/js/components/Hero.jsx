import { motion } from 'framer-motion';
import { profile } from '../data/portfolioData';
import { EDITORIAL_EASE, MagneticButton, MaskReveal } from './MotionPrimitives';

export default function Hero() {
    return (
        <section className="st-hero" id="beranda" aria-label={`Profil ${profile.fullName}`}>
            <div className="st-container st-hero-inner">
                {/* Display Editorial Headline */}
                <h1 className="st-hero-headline">
                    <MaskReveal delay={0.08}>Aditya Bintang Zidan Pratama</MaskReveal>
                    <MaskReveal delay={0.18} className="st-hero-headline-sub">
                        Pengembang Web <em>Modern &amp; Presisi</em>
                    </MaskReveal>
                </h1>

                {/* Garis Pemisah dibawah Headline */}
                <motion.div
                    className="st-hero-divider"
                    aria-hidden="true"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.24, ease: EDITORIAL_EASE }}
                />

                {/* Bottom Architectural Split */}
                <div className="st-hero-bottom">
                    <motion.div
                        className="st-hero-intro"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.3, ease: EDITORIAL_EASE }}
                    >
                        <p className="st-lead">
                            Membangun website yang bersih, cepat, dan berkarakter dengan{' '}
                            <strong>Laravel</strong>, <strong>React JS</strong>, <strong>Next.js</strong>, dan{' '}
                            <strong>Tailwind CSS</strong>. Selain proyek custom, saya juga melayani{' '}
                            <strong>jasa undangan pernikahan web</strong> dan pembuatan website sesuai kebutuhan Anda.
                        </p>

                        <div className="st-hero-actions">
                            <MagneticButton as="a" href="#proyek" className="st-btn st-btn-primary">
                                <span>Lihat Contoh Karya</span>
                                <i className="fas fa-arrow-right" />
                            </MagneticButton>
                            <MagneticButton as="a" href="#jasa" className="st-btn st-btn-ghost">
                                <span>Layanan &amp; Jasa</span>
                            </MagneticButton>
                        </div>
                    </motion.div>

                    <motion.div
                        className="st-hero-ledger"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.75, delay: 0.42, ease: EDITORIAL_EASE }}
                    >
                        <div className="st-ledger-row">
                            <span className="st-ledger-label">PERAN UTAMA</span>
                            <strong className="st-ledger-val">{profile.role}</strong>
                        </div>
                        <div className="st-ledger-row">
                            <span className="st-ledger-label">FOKUS STACK</span>
                            <strong className="st-ledger-val">Laravel · React JS · Next.js</strong>
                        </div>
                        <div className="st-ledger-row">
                            <span className="st-ledger-label">LAYANAN</span>
                            <strong className="st-ledger-val">Undangan Web &amp; Custom Web</strong>
                        </div>
                        <div className="st-ledger-row">
                            <span className="st-ledger-label">DOMISILI</span>
                            <strong className="st-ledger-val">{profile.location}</strong>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
