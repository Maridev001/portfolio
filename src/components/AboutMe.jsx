import { useLanguage } from '../context/LanguageContext';
import { useFadeIn } from '../hooks/useFadeIn';

const TOOLS = ['Agile & Scrum', 'Kanban', 'Gantt', 'Notion', 'Asana', 'Odoo', 'Google Workspace', 'GitHub', 'GitLab'];

export default function AboutMe() {
    const { t } = useLanguage();
    const cardRef = useFadeIn();

    return (
        <section id="about" className="about-me">
            <div className="about-me-card fade-in" ref={cardRef}>
                <div className="about-me-photo-wrap">
                    <img
                        src="/Foto profesional.jpg"
                        alt="Marianna Álvarez, project manager in Barcelona"
                        className="about-me-photo"
                    />
                </div>
                <div className="about-me-text">
                    <span className="about-me-badge">{t('about-badge')}</span>
                    <h2>Marianna Álvarez</h2>
                    <blockquote className="about-me-hook">{t('about-hook')}</blockquote>
                    <p className="about-me-desc">{t('about-desc')}</p>
                    <div className="about-me-stats">
                        <span className="about-me-stat">{t('trust-item1')}</span>
                        <span className="about-me-stat">{t('trust-item2')}</span>
                        <span className="about-me-stat">{t('trust-item4')}</span>
                        <span className="about-me-stat about-me-stat-open">{t('trust-item5')}</span>
                    </div>
                    <p className="about-me-tools">
                        <span className="about-me-tools-label">{t('about-tools-label')}:</span> {TOOLS.join(' · ')}
                    </p>
                </div>
            </div>
        </section>
    );
}
