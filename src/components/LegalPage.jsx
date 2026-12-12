import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function LegalPage({ title, updated, children }) {
    const { lang, t } = useLanguage();
    return (
        <div className="legal-page">
            <div className="legal-hero">
                <h1>{title}</h1>
                <p>{updated}</p>
            </div>
            <div className="legal-body">
                <Link to={`/${lang}/`} className="legal-back">{t('back-home')}</Link>
                {children}
            </div>
        </div>
    );
}
