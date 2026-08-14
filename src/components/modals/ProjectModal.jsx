import { useLanguage } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { projectData, modalLabels } from '../../data/modalContent';

function localized(value, lang) {
    return typeof value === 'object' ? value[lang] || value.en : value;
}

export default function ProjectModal() {
    const { lang } = useLanguage();
    const { projectId, closeProject } = useModal();
    const project = projectId ? projectData[projectId] : null;
    const labels = modalLabels[lang] || modalLabels.en;

    return (
        <div className="modal-overlay" style={{ display: project ? 'flex' : 'none' }} onClick={closeProject}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={closeProject}>&times;</span>
                {project && (
                    <div>
                        <h2>{project.title}</h2>
                        <p className="modal-description">{localized(project.description, lang)}</p>

                        <div className="modal-section">
                            <h3>{labels.role}</h3>
                            <p className="role-badge">{localized(project.role, lang)}</p>
                        </div>

                        <div className="modal-section">
                            <h3>{labels.responsibilities}</h3>
                            <ul className="responsibilities-list">
                                {(project.responsibilities[lang] || project.responsibilities.en).map((resp) => (
                                    <li key={resp}>{resp}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="modal-section">
                            <h3>{labels.technologies}</h3>
                            <div className="tech-tags">
                                {project.technologies.map((tech) => (
                                    <span className="tech-tag" key={tech}>{tech}</span>
                                ))}
                            </div>
                        </div>

                        <div className="modal-section">
                            <h3>{labels.impact}</h3>
                            <p>{localized(project.impact, lang)}</p>
                        </div>

                        <div className="modal-section">
                            <h3>{labels.links}</h3>
                            <div className="project-links">
                                {project.links.map((link) => (
                                    <a href={link.url} target="_blank" rel="noopener noreferrer" className="modal-link" key={link.url}>
                                        {localized(link.text, lang)}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
