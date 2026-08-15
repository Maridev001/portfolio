import { useLanguage } from '../context/LanguageContext';
import { useFadeIn } from '../hooks/useFadeIn';

const steps = [
    { number: '01', titleKey: 'process-step1-title', fallbackTitle: 'Discovery Call' },
    { number: '02', titleKey: 'process-step2-title', fallbackTitle: 'Operational Assessment' },
    { number: '03', titleKey: 'process-step3-title', fallbackTitle: 'Workflow & Team Alignment' },
    { number: '04', titleKey: 'process-step4-title', fallbackTitle: 'Ongoing Support' },
];

function RoadmapStep({ number, title }) {
    const ref = useFadeIn();
    return (
        <div className="roadmap-step fade-in" ref={ref}>
            <div className="roadmap-node">{number}</div>
            <div className="roadmap-content">
                <h3>{title}</h3>
            </div>
        </div>
    );
}

export default function Process() {
    const { t } = useLanguage();

    return (
        <section id="process">
            <h2>{t('process-title')}</h2>
            <div className="roadmap">
                <div className="roadmap-track">
                    <div className="roadmap-ball"></div>
                </div>
                {steps.map((step) => (
                    <RoadmapStep
                        key={step.number}
                        number={step.number}
                        title={t(step.titleKey) || step.fallbackTitle}
                    />
                ))}
            </div>
        </section>
    );
}
