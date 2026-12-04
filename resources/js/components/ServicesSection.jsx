import { buildWhatsAppUrl, services } from '../data/portfolioData';
import { FadeUp, MagneticButton } from './MotionPrimitives';

export default function ServicesSection({ onOrder }) {
    return (
        <section className="st-section st-section--elevated" id="jasa" aria-label="Layanan dan Jasa">
            <div className="st-container">
                <FadeUp className="st-section-head st-section-head--split">
                    <div>
                        <span className="st-kicker">03 / LAYANAN &amp; JASA</span>
                        <h2 className="st-heading">
                            Jasa Undangan Pernikahan Web &amp; <em>Pembuatan Website</em>.
                        </h2>
                    </div>
                    <p className="st-head-note">
                        Pemesanan praktis langsung lewat WhatsApp atau email. Desain disesuaikan dengan kebutuhan acara
                        maupun identitas brand Anda.
                    </p>
                </FadeUp>

                <div className="st-services-grid">
                    {services.map((service, idx) => (
                        <FadeUp key={service.id} delay={idx * 0.1} className="st-service-card">
                            <div className="st-service-meta">
                                <span className="st-mono-idx">{service.index}</span>
                                <span className="st-tag">{service.tag}</span>
                                <span className="st-service-turnaround">{service.turnaround}</span>
                            </div>

                            <div className="st-service-header">
                                <h3 className="st-service-title">{service.title}</h3>
                                <div className="st-service-price">{service.price}</div>
                            </div>

                            <p className="st-body">{service.summary}</p>

                            <ul className="st-checklist">
                                {service.features.map((feat) => (
                                    <li key={feat}>
                                        <span className="st-check-mark" aria-hidden="true">
                                            —
                                        </span>
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="st-service-actions">
                                <MagneticButton
                                    as="a"
                                    href={buildWhatsAppUrl(service.orderMessage)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="st-btn st-btn-wa"
                                >
                                    <i className="fab fa-whatsapp" />
                                    <span>Pesan via WhatsApp</span>
                                </MagneticButton>

                                <button
                                    type="button"
                                    className="st-btn st-btn-ghost"
                                    onClick={() =>
                                        onOrder({
                                            subject: service.orderSubject,
                                            message: service.orderMessage,
                                        })
                                    }
                                >
                                    <span>Kirim via Email</span>
                                </button>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
