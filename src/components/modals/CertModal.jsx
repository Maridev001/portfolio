import { useModal } from '../../context/ModalContext';
import { certFiles } from '../../data/modalContent';

export default function CertModal() {
    const { certId, closeCert } = useModal();
    const file = certId ? certFiles[certId] : null;

    return (
        <div className="modal-overlay" style={{ display: file ? 'flex' : 'none' }} onClick={closeCert}>
            <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={closeCert}>&times;</span>
                <div id="cert-modal-body">
                    {file && (
                        <iframe
                            src={`/${file}`}
                            title="Certificate"
                            width="100%"
                            height="100%"
                            style={{ border: 'none', borderRadius: 10 }}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}
