import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useModal } from '../context/ModalContext';

export default function Footer() {
    const { lang, t } = useLanguage();
    const { openCert } = useModal();

    return (
        <footer>
            <div className="footer-content">
                <div className="footer-center">
                    <div className="footer-contact">
                        <Link to={`/${lang}#contact`}>{t('nav-contact')}</Link>
                        <span className="footer-sep">·</span>
                        <span>Barcelona, Spain</span>
                        <span className="footer-sep">·</span>
                        <a href="https://linkedin.com/in/majoalfig" target="_blank" rel="noreferrer">LinkedIn</a>
                    </div>
                    <div className="footer-contact">
                        <span onClick={() => openCert('capm')} className="footer-cert-link">CAPM · Project Management Institute</span>
                        <span className="footer-sep">·</span>
                        <span onClick={() => openCert('google-pm')} className="footer-cert-link">Google Project Management Certificate</span>
                    </div>
                    <p className="footer-copy">{t('footer-copy') || '© 2026 Marianna Álvarez. All rights reserved.'}</p>
                    <div className="footer-legal">
                        <Link to={`/${lang}/privacy-policy`}>{t('legal-privacy')}</Link>
                        <span className="footer-sep">·</span>
                        <Link to={`/${lang}/legal-notice`}>{t('legal-notice')}</Link>
                        <span className="footer-sep">·</span>
                        <Link to={`/${lang}/cookie-policy`}>{t('legal-cookies')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
