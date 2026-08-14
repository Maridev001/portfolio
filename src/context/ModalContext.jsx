import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
    const [projectId, setProjectId] = useState(null);
    const [serviceId, setServiceId] = useState(null);
    const [certId, setCertId] = useState(null);
    const [pmiOpen, setPmiOpen] = useState(false);

    const anyOpen = Boolean(projectId || serviceId || certId || pmiOpen);

    useEffect(() => {
        document.body.style.overflow = anyOpen ? 'hidden' : 'auto';
    }, [anyOpen]);

    const closeAll = useCallback(() => {
        setProjectId(null);
        setServiceId(null);
        setCertId(null);
        setPmiOpen(false);
    }, []);

    useEffect(() => {
        function onKeyDown(e) {
            if (e.key === 'Escape') closeAll();
        }
        document.addEventListener('keydown', onKeyDown);
        return () => document.removeEventListener('keydown', onKeyDown);
    }, [closeAll]);

    const value = {
        projectId, openProject: setProjectId, closeProject: () => setProjectId(null),
        serviceId, openService: setServiceId, closeService: () => setServiceId(null),
        certId, openCert: setCertId, closeCert: () => setCertId(null),
        pmiOpen, openPMI: () => setPmiOpen(true), closePMI: () => setPmiOpen(false),
    };

    return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
}

export function useModal() {
    const ctx = useContext(ModalContext);
    if (!ctx) throw new Error('useModal must be used within a ModalProvider');
    return ctx;
}
