import { profile, projects } from '../data/portfolioData';
import { FadeUp, MagneticButton } from './MotionPrimitives';
import MiniPreview from './MiniPreviews';

export default function ProjectsSection({ onSelectProject }) {
    return (
        <section className="st-section" id="proyek" aria-label="Contoh yang Sudah Saya Buat">
            <div className="st-container">
                <FadeUp className="st-section-head st-section-head--split">
                    <div>
                        <span className="st-kicker">04 / CONTOH KARYA</span>
                        <h2 className="st-heading">
                            Contoh yang <em>sudah saya buat</em> dan aktif digunakan.
                        </h2>
                    </div>
                    <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="st-inline-link"
                    >
                        <span>Lihat Repositori GitHub</span>
                        <i className="fas fa-arrow-right" />
                    </a>
                </FadeUp>

                <div className="st-projects-list">
                    {projects.map((project) => (
                        <FadeUp key={project.id} className="st-case-card">
                            <div
                                className="st-case-visual"
                                role="button"
                                tabIndex={0}
                                aria-label={`Lihat detail studi kasus ${project.title}`}
                                onClick={() => onSelectProject(project)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        onSelectProject(project);
                                    }
                                }}
                            >
                                <MiniPreview type={project.previewType} large />
                            </div>

                            <div className="st-case-body">
                                <div className="st-case-meta">
                                    <span className="st-kicker">{project.kicker}</span>
                                    <span className="st-case-year">{project.year}</span>
                                </div>

                                <h3 className="st-case-title">{project.title}</h3>
                                <p className="st-body">{project.summary}</p>

                                <div className="st-case-specs">
                                    {project.tech.map((t) => (
                                        <span key={t} className="st-tag">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <div className="st-case-actions">
                                    <MagneticButton
                                        as="a"
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="st-btn st-btn-primary"
                                    >
                                        <span>Kunjungi {project.domain}</span>
                                        <i className="fas fa-arrow-up-right-from-square" />
                                    </MagneticButton>
                                    <button
                                        type="button"
                                        className="st-btn st-btn-ghost"
                                        onClick={() => onSelectProject(project)}
                                    >
                                        <span>Detail Proyek</span>
                                    </button>
                                </div>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
