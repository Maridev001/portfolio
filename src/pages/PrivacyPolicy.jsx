import LegalPage from '../components/LegalPage';
import { useLanguage } from '../context/LanguageContext';

export default function PrivacyPolicy() {
    const { lang } = useLanguage();
    return (
        <LegalPage title="Privacy Policy" updated="Last updated: May 2026">
            <p>This Privacy Policy explains how Marianna Álvarez ("I", "me") collects, uses, and protects the personal data you provide when using this website, in accordance with the EU General Data Protection Regulation (GDPR) and Spanish data protection law (LOPDGDD).</p>

            <h2>1. Data Controller</h2>
            <p>Marianna Álvarez<br />
            Barcelona, Spain<br />
            Email: <a href="mailto:mariprofessional@outlook.com">mariprofessional@outlook.com</a></p>

            <h2>2. Data Collected</h2>
            <p>I collect only the data you voluntarily provide through the contact form:</p>
            <ul>
                <li>Name</li>
                <li>Email address</li>
                <li>Company or project name (optional)</li>
                <li>Your message and operational context</li>
            </ul>
            <p>I do not collect sensitive personal data, and I do not use tracking technologies beyond those described in the <a href={`/${lang}/cookie-policy`}>Cookie Policy</a>.</p>

            <h2>3. Purpose and Legal Basis</h2>
            <p>Your data is used solely to respond to your inquiry and evaluate whether we can work together. The legal basis is your explicit consent when submitting the contact form (Article 6(1)(a) GDPR).</p>

            <h2>4. Data Retention</h2>
            <p>I retain your data only as long as necessary to respond to your inquiry or maintain a professional relationship. If no engagement results, data is deleted within 12 months of last contact.</p>

            <h2>5. Data Sharing</h2>
            <p>I do not sell or share your personal data with third parties, except for essential service providers (e.g., email hosting) who process data on my behalf under appropriate agreements.</p>

            <h2>6. Your Rights</h2>
            <p>Under GDPR, you have the right to:</p>
            <ul>
                <li>Access the personal data I hold about you</li>
                <li>Request correction or deletion of your data</li>
                <li>Withdraw consent at any time</li>
                <li>Lodge a complaint with the Spanish Data Protection Authority (AEPD) at <a href="https://www.aepd.es" target="_blank" rel="noreferrer">aepd.es</a></li>
            </ul>
            <p>To exercise any of these rights, contact me at <a href="mailto:mariprofessional@outlook.com">mariprofessional@outlook.com</a>.</p>

            <h2>7. Security</h2>
            <p>I take reasonable technical and organisational measures to protect your data from unauthorised access, loss, or disclosure.</p>

            <h2>8. Changes to This Policy</h2>
            <p>I may update this policy from time to time. The date at the top of this page indicates the most recent revision.</p>
        </LegalPage>
    );
}
