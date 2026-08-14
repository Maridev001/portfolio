import { useLanguage } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { serviceData, modalLabels } from '../../data/modalContent';

function localized(value, lang) {
    return typeof value === 'object' ? value[lang] || value.en : value;
}

export default function ServiceModal() {
    const { lang } = useLanguage();
    const { serviceId, closeService } = useModal();
    const service = serviceId ? serviceData[serviceId] : null;
    const labels = modalLabels[lang] || modalLabels.en;

    return (
        <div className="modal-overlay" style={{ display: service ? 'flex' : 'none' }} onClick={closeService}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={closeService}>&times;</span>
                {service && (
                    <div>
                        <h2>{localized(service.title, lang)}</h2>
                        {service.duration && <p className="modal-duration">{localized(service.duration, lang)}</p>}
                        <p className="modal-description">{localized(service.description, lang)}</p>
                        <div className="modal-section">
                            <h3>{labels.included}</h3>
                            <ul className="responsibilities-list">
                                {(service.items[lang] || service.items.en).map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="modal-section">
                            <a
                                href={service.cta.url}
                                target={service.cta.external ? '_blank' : undefined}
                                rel={service.cta.external ? 'noopener noreferrer' : undefined}
                                className="modal-link"
                                onClick={closeService}
                            >
                                {localized(service.cta.text, lang)}
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
