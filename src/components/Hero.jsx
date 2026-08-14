import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <img
                    src="/Foto profesional.jpg"
                    alt="Marianna Álvarez, project manager and operations consultant in Barcelona"
                    className="profile-img"
                />
                <h1>Marianna Álvarez</h1>
                <p className="hero-hook">{t('hero-hook')}</p>
                <p className="subtitle">{t('hero-subtitle')}</p>
                <p className="hero-desc">{t('hero-description')}</p>
                <a href="https://calendly.com/mariprofessional/" target="_blank" rel="noreferrer" className="cta-button">
                    {t('hero-cta')}
                </a>
            </div>
        </section>
    );
}
