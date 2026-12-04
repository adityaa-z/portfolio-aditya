import { buildWhatsAppUrl, navLinks, profile } from '../data/portfolioData';

export default function Footer() {
    return (
        <footer className="st-footer">
            <div className="st-container st-footer-inner">
                <div className="st-footer-top">
                    <div className="st-footer-brand">
                        <div className="st-footer-wordmark">
                            {profile.brandName} <em>Studio</em>
                        </div>
                        <p className="st-footer-note">
                            Portofolio resmi {profile.fullName} — {profile.role} &amp; Jasa Undangan Pernikahan Web.
                        </p>
                    </div>

                    <div className="st-footer-cols">
                        <div>
                            <h4 className="st-footer-heading">NAVIGASI</h4>
                            <ul className="st-footer-list">
                                {navLinks.map((item) => (
                                    <li key={item.id}>
                                        <a href={`#${item.id}`}>{item.label}</a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="st-footer-heading">KONTAK &amp; TAUTAN</h4>
                            <ul className="st-footer-list">
                                <li>
                                    <a
                                        href={buildWhatsAppUrl('Halo Aditya, saya ingin bertanya seputar jasa / proyek.')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <i className="fab fa-whatsapp" />
                                        <span>{profile.whatsappDisplay}</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={`mailto:${profile.email}`}>
                                        <i className="fas fa-envelope" />
                                        <span>{profile.email}</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-github" />
                                        <span>{profile.githubHandle}</span>
                                    </a>
                                </li>
                                <li>
                                    <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer">
                                        <i className="fab fa-instagram" />
                                        <span>{profile.instagramHandle}</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="st-footer-bottom">
                    <span>&copy; 2026 {profile.fullName.toUpperCase()}</span>
                    <span>{profile.location.toUpperCase()} · {profile.monogram}</span>
                </div>
            </div>
        </footer>
    );
}
