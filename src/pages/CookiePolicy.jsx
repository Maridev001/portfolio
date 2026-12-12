import LegalPage from '../components/LegalPage';
import ProtectedEmail from '../components/ProtectedEmail';

export default function CookiePolicy() {
    return (
        <LegalPage title="Cookie Policy" updated="Last updated: December 2026">
            <p>This Cookie Policy explains what cookies are, which ones this website uses, and how you can control them — in accordance with Spanish Law 34/2002 (LSSI-CE) and the EU ePrivacy Directive.</p>

            <h2>1. What Are Cookies?</h2>
            <p>Cookies are small text files stored on your device when you visit a website. They allow the site to remember your preferences and behaviour across visits.</p>

            <h2>2. Cookies Used on This Website</h2>
            <p>This website uses only strictly necessary cookies to function correctly. No advertising or tracking cookies are used.</p>

            <table className="cookie-table">
                <thead>
                    <tr>
                        <th>Cookie</th>
                        <th>Purpose</th>
                        <th>Type</th>
                        <th>Duration</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><code>lang</code></td>
                        <td>Remembers your selected language (EN / ES / CA)</td>
                        <td>Functional</td>
                        <td>Persistent (localStorage)</td>
                    </tr>
                    <tr>
                        <td><code>darkMode</code></td>
                        <td>Remembers your light/dark mode preference</td>
                        <td>Functional</td>
                        <td>Persistent (localStorage)</td>
                    </tr>
                </tbody>
            </table>

            <p>Both values are stored in your browser's <strong>localStorage</strong>, not as traditional cookies. They are never transmitted to any server and contain no personal data.</p>

            <h2>3. Third-Party Services</h2>
            <p>The contact form is protected by <a href="https://www.hcaptcha.com/privacy" target="_blank" rel="noreferrer">hCaptcha</a> against spam and automated abuse. hCaptcha may store cookies or similar data in your browser when the form loads, strictly to verify that you are a person. These are necessary for the security of the form.</p>
            <p>This website may include a link to <a href="https://calendly.com" target="_blank" rel="noreferrer">Calendly</a> for scheduling meetings. If you visit that service, it operates under its own cookie and privacy policies.</p>

            <h2>4. How to Control Cookies</h2>
            <p>You can clear localStorage and cookies at any time through your browser settings. Here's how to do it in the most common browsers:</p>
            <ul>
                <li><strong>Chrome:</strong> Settings → Privacy and security → Clear browsing data</li>
                <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data → Clear Data</li>
                <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                <li><strong>Edge:</strong> Settings → Privacy, search and services → Clear browsing data</li>
            </ul>
            <p>Clearing this data will reset your language and theme preferences on this website.</p>

            <h2>5. Changes to This Policy</h2>
            <p>I may update this Cookie Policy if new functionality is added to the site. The date at the top of this page reflects the most recent revision.</p>

            <h2>6. Contact</h2>
            <p>Questions about this policy? Reach me at <ProtectedEmail />.</p>
        </LegalPage>
    );
}
