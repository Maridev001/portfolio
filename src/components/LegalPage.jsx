import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function LegalPage({ title, updated, children }) {
    const { lang } = useLanguage();
    return (
        <div className="legal-page">
            <div className="legal-hero">
                <h1>{title}</h1>
                <p>{updated}</p>
            </div>
            <div className="legal-body">
                <Link to={`/${lang}/`} className="legal-back">← Back to home</Link>
                {children}
            </div>
        </div>
    );
}
