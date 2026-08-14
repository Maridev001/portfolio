import { Fragment } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useFadeIn } from '../hooks/useFadeIn';

const steps = [
    { number: '01', titleKey: 'process-step1-title', fallback: 'Discovery Call' },
    { number: '02', titleKey: 'process-step2-title', fallback: 'Operational Assessment' },
    { number: '03', titleKey: 'process-step3-title', fallback: 'Workflow & Team Alignment' },
    { number: '04', titleKey: 'process-step4-title', fallback: 'Ongoing Support' },
];

function ProcessStep({ number, title }) {
    const ref = useFadeIn();
    return (
        <div className="process-step fade-in" ref={ref}>
            <div className="step-number">{number}</div>
            <h3>{title}</h3>
        </div>
    );
}

export default function Process() {
    const { t } = useLanguage();

    return (
        <section id="process">
            <h2>{t('process-title')}</h2>
            <div className="process-steps">
                {steps.map((step, i) => (
                    <Fragment key={step.number}>
                        <ProcessStep number={step.number} title={t(step.titleKey) || step.fallback} />
                        {i < steps.length - 1 && <div className="process-arrow">→</div>}
                    </Fragment>
                ))}
            </div>
        </section>
    );
}
