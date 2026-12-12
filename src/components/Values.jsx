import { useLanguage } from '../context/LanguageContext';
import { useFadeIn } from '../hooks/useFadeIn';

const values = [
    {
        titleKey: 'value1-title', fallbackTitle: 'Clarity',
        descKey: 'value1-desc', fallbackDesc: "Everyone knows what needs doing, who's doing it and by when.",
        icon: <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />,
    },
    {
        titleKey: 'value2-title', fallbackTitle: 'Communication',
        descKey: 'value2-desc', fallbackDesc: 'I talk to developers and to the business side, and make sure they understand each other.',
        icon: <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />,
    },
    {
        titleKey: 'value4-title', fallbackTitle: 'Processes people use',
        descKey: 'value4-desc', fallbackDesc: "A process nobody follows doesn't help. I'd rather have a few that work.",
        icon: <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />,
    },
    {
        titleKey: 'value5-title', fallbackTitle: 'Inside the team',
        descKey: 'value5-desc', fallbackDesc: 'I work in your meetings and your tools, as one more person on the team.',
        icon: <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />,
    },
];

function ValueCard({ title, description, icon }) {
    const ref = useFadeIn();
    return (
        <div className="value-card fade-in" ref={ref}>
            <div className="value-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    {icon}
                </svg>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default function Values() {
    const { t } = useLanguage();

    return (
        <section id="values">
            <h2>{t('values-title')}</h2>
            <div className="values-grid">
                {values.map((v) => (
                    <ValueCard
                        key={v.titleKey}
                        title={t(v.titleKey) || v.fallbackTitle}
                        description={t(v.descKey) || v.fallbackDesc}
                        icon={v.icon}
                    />
                ))}
            </div>
        </section>
    );
}
