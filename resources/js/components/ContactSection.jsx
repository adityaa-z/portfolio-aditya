import { useEffect, useState } from 'react';
import { contactChannels, profile } from '../data/portfolioData';
import { FadeUp, MagneticButton } from './MotionPrimitives';

const INITIAL_FORM = {
    name: '',
    email: '',
    subject: '',
    message: '',
};

export default function ContactSection({ prefill }) {
    const [form, setForm] = useState(INITIAL_FORM);
    const [sent, setSent] = useState(false);

    useEffect(() => {
        if (!prefill) return;
        setForm((prev) => ({
            ...prev,
            subject: prefill.subject || prev.subject,
            message: prefill.message || prev.message,
        }));
    }, [prefill]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const subject = form.subject.trim() || 'Pesan dari Portofolio';
        const body = `Nama: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nPesan:\n${form.message.trim()}`;
        const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;
        setSent(true);

        setTimeout(() => {
            setSent(false);
            setForm(INITIAL_FORM);
        }, 3000);
    };

    return (
        <section className="st-section st-section--elevated" id="kontak" aria-label="Hubungi Saya">
            <div className="st-container">
                <FadeUp className="st-section-head">
                    <span className="st-kicker">05 / KONTAK &amp; PEMESANAN</span>
                    <h2 className="st-heading">
                        Siap berdiskusi untuk <em>proyek atau pesanan</em> Anda?
                    </h2>
                </FadeUp>

                <div className="st-contact-grid">
                    <FadeUp delay={0.08} className="st-contact-col">
                        <p className="st-body">
                            Untuk respon tercepat — baik pemesanan <strong>jasa undangan pernikahan web</strong> maupun
                            kolaborasi pengembangan website — silakan hubungi langsung melalui WhatsApp atau kirim pesan
                            lewat formulir di samping.
                        </p>

                        <div className="st-channels">
                            {contactChannels.map((ch) => (
                                <a
                                    key={ch.label}
                                    href={ch.href}
                                    target={ch.external ? '_blank' : undefined}
                                    rel={ch.external ? 'noopener noreferrer' : undefined}
                                    className={`st-channel-row ${ch.accent === 'wa' ? 'st-channel-row--wa' : ''}`}
                                >
                                    <span className="st-channel-icon">
                                        <i className={ch.icon} />
                                    </span>
                                    <span className="st-channel-info">
                                        <span className="st-channel-label">{ch.label}</span>
                                        <strong className="st-channel-val">{ch.value}</strong>
                                    </span>
                                    <i className="fas fa-arrow-right st-channel-arrow" />
                                </a>
                            ))}
                        </div>
                    </FadeUp>

                    <FadeUp delay={0.16} className="st-form-card">
                        <div className="st-form-card-head">
                            <span>KIRIM PESAN EMAIL</span>
                            <span>{profile.email}</span>
                        </div>
                        <form className="st-form" onSubmit={handleSubmit}>
                            <div className="st-form-row">
                                <div className="st-field">
                                    <label htmlFor="formName">NAMA LENGKAP</label>
                                    <input
                                        type="text"
                                        id="formName"
                                        name="name"
                                        value={form.name}
                                        onChange={handleChange}
                                        placeholder="Nama Anda"
                                        required
                                    />
                                </div>
                                <div className="st-field">
                                    <label htmlFor="formEmail">EMAIL</label>
                                    <input
                                        type="email"
                                        id="formEmail"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        placeholder="nama@email.com"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="st-field">
                                <label htmlFor="formSubject">SUBJEK</label>
                                <input
                                    type="text"
                                    id="formSubject"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    placeholder="Misal: Pesan Jasa Undangan Pernikahan Web"
                                />
                            </div>

                            <div className="st-field">
                                <label htmlFor="formMessage">PESAN</label>
                                <textarea
                                    id="formMessage"
                                    name="message"
                                    value={form.message}
                                    onChange={handleChange}
                                    placeholder="Ceritakan kebutuhan, tanggal acara, atau template yang Anda minati..."
                                    rows={4}
                                    required
                                />
                            </div>

                            <MagneticButton
                                type="submit"
                                className={`st-btn st-btn-primary st-btn-full ${sent ? 'st-btn--sent' : ''}`}
                            >
                                <span>{sent ? 'Membuka Aplikasi Email...' : 'Kirim Pesan Sekarang'}</span>
                                <i className={sent ? 'fas fa-check' : 'fas fa-paper-plane'} />
                            </MagneticButton>
                        </form>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
