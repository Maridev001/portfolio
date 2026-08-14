import { useEffect, useRef } from 'react';

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

let sharedObserver = null;
function getObserver() {
    if (!sharedObserver) {
        sharedObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) entry.target.classList.add('visible');
            });
        }, observerOptions);
    }
    return sharedObserver;
}

export function useFadeIn() {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        const observer = getObserver();
        observer.observe(el);
        return () => observer.unobserve(el);
    }, []);

    return ref;
}
