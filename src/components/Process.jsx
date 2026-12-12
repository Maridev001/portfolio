import { useLanguage } from '../context/LanguageContext';
import { useFadeIn } from '../hooks/useFadeIn';

const steps = [
    { number: '01', titleKey: 'process-step1-title', pkgKey: 'process-step1-pkg' },
    { number: '02', titleKey: 'process-step2-title', pkgKey: 'process-step2-pkg' },
    { number: '03', titleKey: 'process-step3-title', pkgKey: 'process-step3-pkg' },
    { number: '04', titleKey: 'process-step4-title', pkgKey: 'process-step4-pkg' },
];

function RoadmapStep({ number, title, pkg }) {
    const ref = useFadeIn();
    return (
        <div className="roadmap-step fade-in" ref={ref}>
            <div className="roadmap-node">{number}</div>
            <div className="roadmap-content">
                <h3>{title}</h3>
                <p className="roadmap-package">{pkg}</p>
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
                        title={t(step.titleKey)}
                        pkg={t(step.pkgKey)}
                    />
                ))}
            </div>
        </section>
    );
}
