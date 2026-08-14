import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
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

export default function App() {
    return (
        <LanguageProvider>
            <ThemeProvider>
                <ModalProvider>
                    <Header />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                        <Route path="/legal-notice" element={<LegalNotice />} />
                        <Route path="/cookie-policy" element={<CookiePolicy />} />
                        <Route path="*" element={<Home />} />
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
