import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useFadeIn } from '../hooks/useFadeIn';

const WEB3FORMS_ACCESS_KEY = '15405423-1cc5-4f31-940b-ea86027a451b';

export default function Contact() {
    const { t } = useLanguage();
    const formRef = useFadeIn();
    const [sending, setSending] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        setSending(true);
        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
            });
            const data = await response.json();
            if (data.success) {
                alert(t('alert-success') || 'Thank you for your message! I will respond soon.');
                form.reset();
            } else {
                alert(t('alert-error') || 'Something went wrong. Please try again or email me directly.');
            }
        } catch (error) {
            alert(t('alert-error') || 'Something went wrong. Please try again or email me directly.');
        }
        setSending(false);
    }

    return (
        <section id="contact">
            <h2>{t('contact-title')}</h2>
            <div className="contact-container">
                <form
                    className="contact-form intake-form fade-in"
                    ref={formRef}
                    action="https://api.web3forms.com/submit"
                    method="POST"
                    onSubmit={handleSubmit}
                >
                    <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
                    <input type="hidden" name="subject" value="New Intake Form Submission" />
                    <input type="hidden" name="from_name" value="Portfolio Intake Form" />

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">{t('form-name-label')}</label>
                            <input type="text" id="name" name="name" placeholder={t('form-name-placeholder')} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">{t('form-email-label')}</label>
                            <input type="email" id="email" name="email" placeholder="your@email.com" required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="company">{t('form-company-label')}</label>
                        <input type="text" id="company" name="company" placeholder={t('form-company-placeholder')} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="support-type">{t('form-support-label')}</label>
                        <select id="support-type" name="support_type" required defaultValue="">
                            <option value="" disabled>{t('form-select-option')}</option>
                            <option value="My team is completely disorganized, I need structure NOW">{t('form-support-op1')}</option>
                            <option value="We're growing fast but ops are breaking">{t('form-support-op2')}</option>
                            <option value="I'm the founder/CEO and I'm drowning in operational work">{t('form-support-op3')}</option>
                            <option value="Not sure yet">{t('form-not-sure')}</option>
                        </select>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="team-size">{t('form-team-label')}</label>
                            <select id="team-size" name="team_size" defaultValue="">
                                <option value="" disabled>{t('form-select-short')}</option>
                                <option value="Solo founder">{t('form-team-op1')}</option>
                                <option value="2–5 people">{t('form-team-op2')}</option>
                                <option value="5–10 people">{t('form-team-op3')}</option>
                                <option value="10+">10+</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="budget">{t('form-budget-label')}</label>
                            <select id="budget" name="budget" defaultValue="">
                                <option value="" disabled>{t('form-select-short')}</option>
                                <option value="Under €1k/month">{t('form-budget-op1')}</option>
                                <option value="€1k–€2k/month">€1k–€2k/month</option>
                                <option value="€2k–€4k/month">€2k–€4k/month</option>
                                <option value="€4k+/month">€4k+/month</option>
                                <option value="Not sure yet">{t('form-not-sure')}</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">{t('form-message-label')}</label>
                        <textarea id="message" name="message" rows="5" placeholder={t('form-message-placeholder')} required></textarea>
                    </div>

                    <button type="submit" className="submit-button" disabled={sending}>
                        {sending ? 'Sending...' : t('form-submit')}
                    </button>
                </form>
            </div>
        </section>
    );
}
