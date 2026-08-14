import { useLanguage } from '../context/LanguageContext';

export default function FinalCta() {
    const { t } = useLanguage();

    return (
        <section id="cta-final">
            <h2>{t('cta-final-title')}</h2>
            <p>{t('cta-final-desc')}</p>
            <a href="https://calendly.com/mariprofessional/" target="_blank" rel="noreferrer" className="cta-button">
                {t('cta-final-btn')}
            </a>
        </section>
    );
}
