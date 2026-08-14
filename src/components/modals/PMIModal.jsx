import { useLanguage } from '../../context/LanguageContext';
import { useModal } from '../../context/ModalContext';
import { pmiContent } from '../../data/modalContent';

export default function PMIModal() {
    const { lang } = useLanguage();
    const { pmiOpen, closePMI } = useModal();
    const p = pmiContent[lang] || pmiContent.en;

    return (
        <div className="modal-overlay" style={{ display: pmiOpen ? 'flex' : 'none' }} onClick={closePMI}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={closePMI}>&times;</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <img
                        src="/Membership Badge Download.png"
                        alt="PMI CAPM certification badge held by Marianna Álvarez"
                        style={{ width: 80, height: 80, borderRadius: '50%' }}
                    />
                    <div>
                        <h2 style={{ margin: '0 0 0.25rem' }}>{p.title}</h2>
                        <p style={{ margin: 0, color: 'var(--gray-medium)' }}>{p.subtitle}</p>
                    </div>
                </div>
                <div className="modal-section">
                    <h3>{p.aboutTitle}</h3>
                    <p dangerouslySetInnerHTML={{ __html: p.aboutP1 }} />
                    <p style={{ marginTop: '0.75rem' }} dangerouslySetInnerHTML={{ __html: p.aboutP2 }} />
                </div>
                <div className="modal-section">
                    <h3>{p.certTitle}</h3>
                    <p dangerouslySetInnerHTML={{ __html: p.certP }} />
                </div>
                <div className="modal-section">
                    <a href="https://www.pmi.org" target="_blank" rel="noopener noreferrer" className="modal-link">{p.linkText}</a>
                </div>
            </div>
        </div>
    );
}
