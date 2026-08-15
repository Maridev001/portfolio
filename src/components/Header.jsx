import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const HEADER_OFFSET = 70;

const navItems = [
    { id: 'experience', key: 'nav-experience', fallback: 'Experience' },
    { id: 'services', key: 'nav-services', fallback: 'Services' },
    { id: 'contact', key: 'nav-contact', fallback: 'Contact' },
];

export default function Header() {
    const { lang, t, cycleLang, langFlag } = useLanguage();
    const { toggleDarkMode } = useTheme();
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const isHome = location.pathname === `/${lang}` || location.pathname === `/${lang}/`;

    useEffect(() => {
        setMenuOpen(false);
    }, [location]);

    function scrollToSection(id) {
        const target = document.getElementById(id);
        if (!target) return;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - HEADER_OFFSET;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }

    function handleNavClick(e, id) {
        if (isHome) {
            e.preventDefault();
            scrollToSection(id);
        } else {
            e.preventDefault();
            navigate(`/${lang}#${id}`);
        }
    }

    return (
        <header>
            <nav>
                <Link to={`/${lang}#home`} onClick={(e) => handleNavClick(e, 'home')} className="logo">
                    Marianna <span>Álvarez</span>
                </Link>
                <ul className={`nav-links${menuOpen ? ' active' : ''}`} id="navLinks">
                    {navItems.map((item) => (
                        <li key={item.id}>
                            <a href={`/${lang}#${item.id}`} onClick={(e) => handleNavClick(e, item.id)}>
                                {t(item.key) || item.fallback}
                            </a>
                        </li>
                    ))}
                    <li>
                        <Link to={`/${lang}/blog`}>{t('nav-blog') || 'Blog'}</Link>
                    </li>
                    <li>
                        <a href="https://calendly.com/mariprofessional/" target="_blank" rel="noreferrer" className="mobile-meeting-btn">
                            {t('footer-meeting') || 'Schedule a Meeting'}
                        </a>
                    </li>
                </ul>
                <div className="nav-controls">
                    <a href="https://calendly.com/mariprofessional/" target="_blank" rel="noreferrer" className="nav-meeting-btn">
                        {t('footer-meeting') || 'Schedule a Meeting'}
                    </a>
                    <button className="lang-toggle" onClick={cycleLang} aria-label="Change language">
                        {langFlag}
                    </button>
                    <button className="theme-toggle" onClick={toggleDarkMode} aria-label="Toggle dark mode">
                        <svg className="icon-sun" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z" />
                        </svg>
                        <svg className="icon-moon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M6 .278a.768.768 0 0 1 .08.858 7.208 7.208 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277.527 0 1.04-.055 1.533-.16a.787.787 0 0 1 .81.316.733.733 0 0 1-.031.893A8.349 8.349 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.752.752 0 0 1 6 .278z" />
                        </svg>
                    </button>
                </div>
                <div className={`menu-toggle${menuOpen ? ' active' : ''}`} id="menuToggle" onClick={() => setMenuOpen((v) => !v)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </nav>
        </header>
    );
}
