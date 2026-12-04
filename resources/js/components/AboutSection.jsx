import { profile } from '../data/portfolioData';
import { FadeUp } from './MotionPrimitives';

export default function AboutSection() {
    return (
        <section className="st-section" id="tentang" aria-label="Tentang Saya">
            <div className="st-container">
                <FadeUp className="st-section-head">
                    <span className="st-kicker">01 / TENTANG SAYA</span>
                    <h2 className="st-heading">
                        Menciptakan pengalaman digital yang <em>terasa rapi</em> dan fungsional.
                    </h2>
                </FadeUp>

                <div className="st-about-grid">
                    <FadeUp delay={0.08} className="st-about-narrative">
                        <p className="st-body">
                            Halo, saya <strong>{profile.fullName}</strong> — seorang front-end developer yang
                            berfokus pada detail antarmuka, keterbacaan tipografi, dan performa website. Saya percaya
                            desain yang baik tidak perlu ramai; cukup jelas, cepat, dan nyaman dipakai di setiap layar.
                        </p>
                        <p className="st-body">
                            Berangkat dari kecintaan pada kode bersih, saya membantu klien dan individu mewujudkan
                            website modern — mulai dari katalog usaha, portofolio profesional, hingga undangan
                            pernikahan berbasis web yang elegan.
                        </p>
                    </FadeUp>

                    <FadeUp delay={0.16} className="st-spec-card">
                        <div className="st-spec-card-head">
                            <span>PROFIL SINGKAT</span>
                            <span>{profile.monogram}</span>
                        </div>
                        <div className="st-spec-grid">
                            <div className="st-spec-cell">
                                <span>NAMA LENGKAP</span>
                                <strong>{profile.fullName}</strong>
                            </div>
                            <div className="st-spec-cell">
                                <span>PERAN</span>
                                <strong>{profile.role}</strong>
                            </div>
                            <div className="st-spec-cell">
                                <span>DOMISILI</span>
                                <strong>{profile.location}</strong>
                            </div>
                            <div className="st-spec-cell">
                                <span>STATUS</span>
                                <strong className="st-ok-inline">
                                    <span className="st-pulse-dot st-pulse-dot--sm" /> {profile.status}
                                </strong>
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
