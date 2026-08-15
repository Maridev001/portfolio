import { Routes, Route, Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { LanguageProvider, getPreferredLang, langs } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { ModalProvider } from './context/ModalContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import ProjectModal from './components/modals/ProjectModal';
import PMIModal from './components/modals/PMIModal';
import ServiceModal from './components/modals/ServiceModal';
import CertModal from './components/modals/CertModal';
import Home from './pages/Home';
import PrivacyPolicy from './pages/PrivacyPolicy';
import LegalNotice from './pages/LegalNotice';
import CookiePolicy from './pages/CookiePolicy';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

// Any path without a valid /en, /es or /ca prefix lands here — redirect to
// the same path under the visitor's preferred (or detected) language.
function LangRedirect() {
    const location = useLocation();
    const preferred = getPreferredLang();
    return <Navigate to={`/${preferred}${location.pathname}${location.search}${location.hash}`} replace />;
}

// Guards the /:lang subtree: renders it only when :lang is one of the
// supported codes, otherwise redirects to prepend a valid one.
function LangLayout() {
    const { lang } = useParams();
    const location = useLocation();
    if (!langs.includes(lang)) {
        const preferred = getPreferredLang();
        return <Navigate to={`/${preferred}${location.pathname}${location.search}${location.hash}`} replace />;
    }
    return <Outlet />;
}

export default function App() {
    return (
        <LanguageProvider>
            <ThemeProvider>
                <ModalProvider>
                    <Header />
                    <Routes>
                        <Route path="/:lang" element={<LangLayout />}>
                            <Route index element={<Home />} />
                            <Route path="privacy-policy" element={<PrivacyPolicy />} />
                            <Route path="legal-notice" element={<LegalNotice />} />
                            <Route path="cookie-policy" element={<CookiePolicy />} />
                            <Route path="blog" element={<Blog />} />
                            <Route path="blog/:slug" element={<BlogPost />} />
                            <Route path="*" element={<Home />} />
                        </Route>
                        <Route path="*" element={<LangRedirect />} />
                    </Routes>
                    <Footer />
                    <Chatbot />
                    <ProjectModal />
                    <PMIModal />
                    <ServiceModal />
                    <CertModal />
                </ModalProvider>
            </ThemeProvider>
        </LanguageProvider>
    );
}
