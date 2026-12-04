import { useEffect, useRef, useState } from 'react';

function LiveSitePreview({ url, label, interactive = false }) {
    const viewportRef = useRef(null);
    const [scale, setScale] = useState(0.45);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const el = viewportRef.current;
        if (!el) return undefined;

        const updateScale = () => {
            const width = el.clientWidth || 560;
            setScale(width / 1280);
        };

        updateScale();

        if (typeof ResizeObserver !== 'undefined') {
            const observer = new ResizeObserver(updateScale);
            observer.observe(el);
            return () => observer.disconnect();
        }

        window.addEventListener('resize', updateScale);
        return () => window.removeEventListener('resize', updateScale);
    }, []);

    return (
        <div className="mp-live-browser">
            <div className="mp-browser-bar">
                <span className="mp-dot" />
                <span className="mp-dot" />
                <span className="mp-dot" />
                <span className="mp-url">{label}</span>
                <span className="mp-cupang-pill mp-live-badge">LIVE</span>
            </div>
            <div className="mp-live-viewport" ref={viewportRef}>
                {!loaded && (
                    <div className="mp-live-loading">
                        <span>Memuat pratinjau {label}...</span>
                    </div>
                )}
                <iframe
                    src={url}
                    title={`Pratinjau langsung ${label}`}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    className={`mp-live-iframe ${loaded ? 'is-loaded' : ''} ${interactive ? 'is-interactive' : ''}`}
                    style={{
                        width: 1280,
                        height: 860,
                        transform: `scale(${scale})`,
                    }}
                />
            </div>
        </div>
    );
}

export default function MiniPreview({ type, large = false }) {
    const sizeClass = large ? 'mp-frame mp-frame--large' : 'mp-frame';

    switch (type) {
        case 'wedding-ivory':
            return (
                <div className={`${sizeClass} mp-ivory`}>
                    <div className="mp-wedding-arch">
                        <span className="mp-kicker">THE WEDDING OF</span>
                        <div className="mp-serif-names">
                            Raka <em>&amp;</em> Clara
                        </div>
                        <span className="mp-date-line">14 · 08 · 2026</span>
                        <div className="mp-mini-pill">Buka Undangan</div>
                    </div>
                </div>
            );

        case 'wedding-noir':
            return (
                <div className={`${sizeClass} mp-noir`}>
                    <div className="mp-noir-grid">
                        <div className="mp-noir-top">
                            <span>UNDANGAN DIGITAL</span>
                            <span>NO. 02</span>
                        </div>
                        <div className="mp-noir-center">
                            <div className="mp-serif-names mp-serif-names--light">
                                Dimas <em>&amp;</em> Nadia
                            </div>
                            <span className="mp-noir-sub">SABTU · 22 NOVEMBER 2026</span>
                        </div>
                        <div className="mp-noir-bar">
                            <span>RSVP</span>
                            <span>MAPS</span>
                            <span>AMPLOP</span>
                        </div>
                    </div>
                </div>
            );

        case 'portfolio-dark':
            return (
                <div className={`${sizeClass} mp-studio-dark`}>
                    <div className="mp-browser-bar">
                        <span className="mp-dot" />
                        <span className="mp-dot" />
                        <span className="mp-url">studio.dev</span>
                    </div>
                    <div className="mp-studio-body">
                        <span className="mp-kicker-light">FRONT-END DEVELOPER</span>
                        <div className="mp-studio-title">
                            Crafting <em>Refined</em> Web
                        </div>
                        <div className="mp-studio-ledger">
                            <div>
                                <span>PERAN</span>
                                <strong>Developer</strong>
                            </div>
                            <div>
                                <span>STATUS</span>
                                <strong>Tersedia</strong>
                            </div>
                        </div>
                    </div>
                </div>
            );

        case 'portfolio-warm':
            return (
                <div className={`${sizeClass} mp-atelier`}>
                    <div className="mp-atelier-head">
                        <span>ATELIER</span>
                        <span>2026</span>
                    </div>
                    <div className="mp-atelier-grid">
                        <div className="mp-atelier-col">
                            <div className="mp-atelier-title">
                                Visual <em>&amp;</em> Direction
                            </div>
                            <div className="mp-atelier-line" />
                            <div className="mp-atelier-line mp-atelier-line--short" />
                        </div>
                        <div className="mp-atelier-card">
                            <span>01</span>
                        </div>
                    </div>
                </div>
            );

        case 'catalog-store':
            return (
                <div className={`${sizeClass} mp-catalog`}>
                    <div className="mp-browser-bar">
                        <span className="mp-dot" />
                        <span className="mp-dot" />
                        <span className="mp-url">toko.id/katalog</span>
                    </div>
                    <div className="mp-catalog-grid">
                        <div className="mp-catalog-item">
                            <div className="mp-catalog-thumb">
                                <span className="mp-live-dot" />
                            </div>
                            <div className="mp-catalog-meta">
                                <span>Produk A</span>
                                <strong>Rp 120k</strong>
                            </div>
                        </div>
                        <div className="mp-catalog-item">
                            <div className="mp-catalog-thumb">
                                <span className="mp-live-dot" />
                            </div>
                            <div className="mp-catalog-meta">
                                <span>Produk B</span>
                                <strong>Rp 185k</strong>
                            </div>
                        </div>
                    </div>
                </div>
            );

        case 'link-bio':
            return (
                <div className={`${sizeClass} mp-bio`}>
                    <div className="mp-phone">
                        <div className="mp-phone-avatar" />
                        <span className="mp-phone-handle">@brand.anda</span>
                        <div className="mp-phone-btn mp-phone-btn--solid">Katalog Produk</div>
                        <div className="mp-phone-btn">Pesan WhatsApp</div>
                        <div className="mp-phone-btn">Instagram</div>
                    </div>
                </div>
            );

        case 'project-cupang':
            return (
                <LiveSitePreview
                    url="https://www.cupangklaten.my.id/"
                    label="cupangklaten.my.id"
                    interactive={false}
                />
            );

        default:
            return null;
    }
}
