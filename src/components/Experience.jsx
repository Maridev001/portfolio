import { useLanguage } from '../context/LanguageContext';
import { useModal } from '../context/ModalContext';
import { useFadeIn } from '../hooks/useFadeIn';

function ExpItem({ onClick, iconSrc, iconAlt, iconStyle, title, description, tags, viewLabel }) {
    const ref = useFadeIn();
    return (
        <div className="exp-item fade-in" ref={ref} onClick={onClick}>
            <div className="exp-icon">
                <img src={iconSrc} alt={iconAlt} style={{ width: '100%', height: '100%', objectFit: 'contain', ...iconStyle }} />
            </div>
            <div className="exp-body">
                <h3>{title}</h3>
                <p className="exp-desc">{description}</p>
                <div className="project-tags">
                    {tags.map((tag) => (
                        <span className="tag" key={tag}>{tag}</span>
                    ))}
                </div>
            </div>
            <span className="exp-view">{viewLabel}</span>
        </div>
    );
}

export default function Experience() {
    const { t } = useLanguage();
    const { openProject, openPMI } = useModal();

    return (
        <section id="experience">
            <h2>{t('experience-title')}</h2>
            <div className="experience-list">
                <ExpItem
                    onClick={() => openProject('fundraisin')}
                    iconSrc="/FundRaisin Logo.png"
                    iconAlt="Fund Raisin logo, Web3 fundraising platform project managed by Marianna Álvarez"
                    title="Fund Raisin"
                    description={t('exp-fr-desc')}
                    viewLabel={t('view-short')}
                    tags={[
                        t('tag-web3') || 'Web3',
                        t('tag-fundraising') || 'Launch Coordination',
                        t('tag-leadership') || 'Cross-team Alignment',
                        t('tag-launch') || 'Roadmap Management',
                    ]}
                />
                <ExpItem
                    onClick={() => openProject('redbridge')}
                    iconSrc="/Redbridge Logo (Icon).png"
                    iconAlt="red·bridge logo, blockchain team coordination project by Marianna Álvarez"
                    title="red·bridge"
                    description={t('exp-rb-desc')}
                    viewLabel={t('view-short')}
                    tags={[
                        t('tag-bridge') || 'Blockchain',
                        t('tag-coordination') || 'Team Coordination',
                        t('tag-task') || 'Task Management',
                        t('tag-oversight') || 'Remote Teams',
                    ]}
                />
                <ExpItem
                    onClick={openPMI}
                    iconSrc="/Membership Badge Download.png"
                    iconAlt="PMI CAPM certification badge held by Marianna Álvarez"
                    iconStyle={{ borderRadius: '50%' }}
                    title={t('exp-pmi-title')}
                    description={t('exp-pmi-desc')}
                    viewLabel={t('view-short')}
                    tags={['CAPM', 'PMI Barcelona', t('tag-volunteer')]}
                />
            </div>
        </section>
    );
}
