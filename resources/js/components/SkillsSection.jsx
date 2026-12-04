import { skills } from '../data/portfolioData';
import { FadeUp } from './MotionPrimitives';

export default function SkillsSection() {
    return (
        <section className="st-section" id="keahlian" aria-label="Keahlian dan Teknologi">
            <div className="st-container">
                <FadeUp className="st-section-head st-section-head--split">
                    <div>
                        <span className="st-kicker">02 / KEAHLIAN</span>
                        <h2 className="st-heading">
                            Teknologi yang menjadi <em>fondasi</em> setiap proyek.
                        </h2>
                    </div>
                    <p className="st-head-note">
                        Memilih stack modern yang teruji agar website mudah dirawat, cepat dibuka di jaringan seluler,
                        dan siap dikembangkan kapan saja.
                    </p>
                </FadeUp>

                <div className="st-skills-grid">
                    {skills.map((skill, idx) => (
                        <FadeUp key={skill.id} delay={idx * 0.08} className="st-skill-item">
                            <div className="st-skill-top">
                                <span className="st-mono-idx">{skill.index}</span>
                                <span className="st-skill-cat">{skill.category}</span>
                            </div>
                            <h3 className="st-skill-name">{skill.name}</h3>
                            <p className="st-skill-desc">{skill.description}</p>
                            <div className="st-skill-foot">{skill.meta}</div>
                        </FadeUp>
                    ))}
                </div>
            </div>
        </section>
    );
}
