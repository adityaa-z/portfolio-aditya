import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { buildWhatsAppUrl } from '../data/portfolioData';
import { EDITORIAL_EASE } from './MotionPrimitives';
import MiniPreview from './MiniPreviews';

export default function ProjectModal({ item, onClose, onOrder }) {
    useEffect(() => {
        if (!item) return undefined;

        document.body.style.overflow = 'hidden';
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') onClose();
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [item, onClose]);

    const isTemplate = Boolean(item?.orderSubject);

    return (
        <AnimatePresence>
            {item && (
                <motion.div
                    className="st-modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modalTitle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onClick={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    <motion.div
                        className="st-modal-dialog"
                        initial={{ opacity: 0, y: 20, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.98 }}
                        transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                    >
                        <div className="st-modal-preview">
                            <MiniPreview type={item.previewType} large />
                            <button
                                type="button"
                                className="st-modal-close"
                                onClick={onClose}
                                aria-label="Tutup pratinjau"
                            >
                                <i className="fas fa-times" />
                            </button>
                            <span className="st-preview-code">{item.code}</span>
                        </div>

                        <div className="st-modal-body">
                            <div className="st-modal-head">
                                <span className="st-kicker">
                                    {item.modalKicker || `KATALOG TEMPLATE · ${item.categoryLabel?.toUpperCase()}`}
                                </span>
                                <h3 className="st-modal-title" id="modalTitle">
                                    {item.title}
                                </h3>
                                {item.price && <div className="st-modal-price">{item.price}</div>}
                            </div>

                            <p className="st-body">{item.detail}</p>

                            <div className="st-spec-grid st-spec-grid--modal">
                                {item.specs.map((spec) => (
                                    <div key={spec.label} className="st-spec-cell">
                                        <span>{spec.label.toUpperCase()}</span>
                                        <strong className={spec.isOk ? 'st-ok-inline' : undefined}>
                                            {spec.isOk && <span className="st-pulse-dot st-pulse-dot--sm" />}
                                            {spec.value}
                                        </strong>
                                    </div>
                                ))}
                            </div>

                            {isTemplate ? (
                                <div className="st-modal-actions">
                                    <a
                                        href={buildWhatsAppUrl(item.orderMessage)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="st-btn st-btn-wa st-btn-full"
                                    >
                                        <i className="fab fa-whatsapp" />
                                        <span>Pesan via WhatsApp</span>
                                    </a>
                                    <button
                                        type="button"
                                        className="st-btn st-btn-ghost st-btn-full"
                                        onClick={() => {
                                            onClose();
                                            onOrder({
                                                subject: item.orderSubject,
                                                message: item.orderMessage,
                                            });
                                        }}
                                    >
                                        <span>Atau Isi Form Email</span>
                                    </button>
                                </div>
                            ) : (
                                <a
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="st-btn st-btn-primary st-btn-full"
                                >
                                    <span>Kunjungi {item.domain}</span>
                                    <i className="fas fa-arrow-up-right-from-square" />
                                </a>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
