import { createContext, useContext, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { translations } from '../data/translations';

export const langs = ['en', 'es', 'ca'];
const langFlags = { en: 'EN', es: 'ESP', ca: 'CAT' };

const LanguageContext = createContext(null);

export function getLangFromPath(pathname) {
    const segment = pathname.split('/')[1];
    return langs.includes(segment) ? segment : null;
}

export function getPreferredLang() {
    const stored = localStorage.getItem('lang');
    if (stored && langs.includes(stored)) return stored;
    const browserLang = (navigator.language || 'en').slice(0, 2);
    return langs.includes(browserLang) ? browserLang : 'en';
}

export function LanguageProvider({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const lang = getLangFromPath(location.pathname) || 'en';

    const setLang = useCallback((next) => {
        if (!langs.includes(next) || next === lang) return;
        localStorage.setItem('lang', next);
        const rest = location.pathname.replace(/^\/(en|es|ca)/, '') || '/';
        navigate(`/${next}${rest}${location.search}${location.hash}`);
    }, [lang, location, navigate]);

    const cycleLang = useCallback(() => {
        setLang(langs[(langs.indexOf(lang) + 1) % langs.length]);
    }, [lang, setLang]);

    const t = useCallback((key) => translations[lang]?.[key] ?? key, [lang]);

    return (
        <LanguageContext.Provider value={{ lang, cycleLang, setLang, t, langFlag: langFlags[lang] }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
    return ctx;
}
