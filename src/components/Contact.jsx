import { useRef, useState } from 'react';
import HCaptcha from '@hcaptcha/react-hcaptcha';
import { useLanguage } from '../context/LanguageContext';
import { useFadeIn } from '../hooks/useFadeIn';

const WEB3FORMS_ACCESS_KEY = '15405423-1cc5-4f31-940b-ea86027a451b';
// Web3Forms' shared hCaptcha site key: their docs give this one to every free-plan form.
const WEB3FORMS_HCAPTCHA_SITEKEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

export default function Contact() {
    const { lang, t } = useLanguage();
    const formRef = useFadeIn();
    const captchaRef = useRef(null);
    const [sending, setSending] = useState(false);
    const [captchaToken, setCaptchaToken] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();
        const form = e.target;
        if (!captchaToken) {
            alert(t('alert-captcha'));
            return;
        }
        setSending(true);
        try {
            const body = new FormData(form);
            body.set('h-captcha-response', captchaToken);
            const response = await fetch(form.action, { method: 'POST', body });
            const data = await response.json();
            if (data.success) {
                alert(t('alert-success') || 'Thank you for your message! I will respond soon.');
                form.reset();
            } else {
                alert(t('alert-error') || 'Something went wrong. Please try again or email me directly.');
            }
        } catch {
            alert(t('alert-error') || 'Something went wrong. Please try again or email me directly.');
        }
        // A token works once: ask for a fresh check before the next message.
        captchaRef.current?.resetCaptcha();
        setCaptchaToken('');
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
                    {/* Honeypot: invisible to people, bots tick it and Web3Forms drops the submission */}
                    <input
                        type="checkbox"
                        name="botcheck"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        style={{ display: 'none' }}
                    />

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
                        <input type="text" id="company" name="company" placeholder={t('form-company-placeholder')} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">{t('form-message-label')}</label>
                        <textarea id="message" name="message" rows="5" placeholder={t('form-message-placeholder')} required></textarea>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="team-size">{t('form-team-label')}</label>
                            <select id="team-size" name="team_size" defaultValue="" required>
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

                    <div className="form-captcha">
                        <HCaptcha
                            ref={captchaRef}
                            sitekey={WEB3FORMS_HCAPTCHA_SITEKEY}
                            reCaptchaCompat={false}
                            languageOverride={lang}
                            onVerify={setCaptchaToken}
                            onExpire={() => setCaptchaToken('')}
                        />
                    </div>

                    <p className="form-note">{t('form-note')}</p>

                    <button type="submit" className="submit-button" disabled={sending}>
                        {sending ? 'Sending...' : t('form-submit')}
                    </button>
                </form>
            </div>
        </section>
    );
}
