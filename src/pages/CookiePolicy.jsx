import LegalPage from '../components/LegalPage';
import ProtectedEmail from '../components/ProtectedEmail';
import { useLanguage } from '../context/LanguageContext';

const hcaptcha = <a href="https://www.hcaptcha.com/privacy" target="_blank" rel="noreferrer">hCaptcha</a>;
const calendly = <a href="https://calendly.com" target="_blank" rel="noreferrer">Calendly</a>;

// rows: [name, purpose, type, duration]
function StorageTable({ head, rows }) {
    return (
        <table className="cookie-table">
            <thead>
                <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
                {rows.map(([name, ...cells]) => (
                    <tr key={name}>
                        <td><code>{name}</code></td>
                        {cells.map((c, i) => <td key={i}>{c}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

const content = {
    en: (
        <>
            <p>This Cookie Policy explains what cookies are, which ones this website uses, and how you can control them, in accordance with Spanish Law 34/2002 (LSSI-CE) and the EU ePrivacy Directive.</p>

            <h2>1. What Are Cookies?</h2>
            <p>Cookies are small text files stored on your device when you visit a website. They allow the site to remember your preferences and behaviour across visits.</p>

            <h2>2. Cookies Used on This Website</h2>
            <p>This website uses only strictly necessary cookies to function correctly. No advertising or tracking cookies are used.</p>
            <StorageTable
                head={['Cookie', 'Purpose', 'Type', 'Duration']}
                rows={[
                    ['lang', 'Remembers your selected language (EN / ES / CA)', 'Functional', 'Persistent (localStorage)'],
                    ['darkMode', 'Remembers your light/dark mode preference', 'Functional', 'Persistent (localStorage)'],
                ]}
            />
            <p>Both values are stored in your browser's <strong>localStorage</strong>, not as traditional cookies. They are never transmitted to any server and contain no personal data.</p>

            <h2>3. Third-Party Services</h2>
            <p>The contact form is protected by {hcaptcha} against spam and automated abuse. hCaptcha may store cookies or similar data in your browser when the form loads, strictly to verify that you are a person. These are necessary for the security of the form.</p>
            <p>This website may include a link to {calendly} for scheduling meetings. If you visit that service, it operates under its own cookie and privacy policies.</p>

            <h2>4. How to Control Cookies</h2>
            <p>You can clear localStorage and cookies at any time through your browser settings. Here's how to do it in the most common browsers:</p>
            <ul>
                <li><strong>Chrome:</strong> Settings → Privacy and security → Clear browsing data</li>
                <li><strong>Firefox:</strong> Settings → Privacy &amp; Security → Cookies and Site Data → Clear Data</li>
                <li><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</li>
                <li><strong>Edge:</strong> Settings → Privacy, search and services → Clear browsing data</li>
            </ul>
            <p>Clearing this data will reset your language and theme preferences on this website.</p>

            <h2>5. Changes to This Policy</h2>
            <p>I may update this Cookie Policy if new functionality is added to the site. The date at the top of this page reflects the most recent revision.</p>

            <h2>6. Contact</h2>
            <p>Questions about this policy? Reach me at <ProtectedEmail />.</p>
        </>
    ),
    es: (
        <>
            <p>Esta política de cookies explica qué son las cookies, cuáles usa este sitio web y cómo puedes controlarlas, de acuerdo con la Ley 34/2002 (LSSI-CE) y la Directiva europea sobre privacidad electrónica.</p>

            <h2>1. ¿Qué son las cookies?</h2>
            <p>Las cookies son pequeños archivos de texto que se guardan en tu dispositivo cuando visitas un sitio web. Permiten que el sitio recuerde tus preferencias y tu comportamiento entre visitas.</p>

            <h2>2. Cookies que usa este sitio web</h2>
            <p>Este sitio web solo usa las cookies estrictamente necesarias para funcionar correctamente. No se usan cookies publicitarias ni de seguimiento.</p>
            <StorageTable
                head={['Cookie', 'Finalidad', 'Tipo', 'Duración']}
                rows={[
                    ['lang', 'Recuerda el idioma que has elegido (EN / ES / CA)', 'Funcional', 'Persistente (localStorage)'],
                    ['darkMode', 'Recuerda si prefieres el modo claro u oscuro', 'Funcional', 'Persistente (localStorage)'],
                ]}
            />
            <p>Ambos valores se guardan en el <strong>localStorage</strong> de tu navegador, no como cookies tradicionales. Nunca se envían a ningún servidor y no contienen datos personales.</p>

            <h2>3. Servicios de terceros</h2>
            <p>El formulario de contacto está protegido por {hcaptcha} contra el spam y los abusos automatizados. hCaptcha puede guardar cookies o datos similares en tu navegador al cargar el formulario, únicamente para comprobar que eres una persona. Son necesarias para la seguridad del formulario.</p>
            <p>Este sitio web puede incluir un enlace a {calendly} para reservar reuniones. Si visitas ese servicio, se rige por sus propias políticas de cookies y de privacidad.</p>

            <h2>4. Cómo controlar las cookies</h2>
            <p>Puedes borrar el localStorage y las cookies en cualquier momento desde la configuración de tu navegador. Así se hace en los navegadores más habituales:</p>
            <ul>
                <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Borrar datos de navegación</li>
                <li><strong>Firefox:</strong> Ajustes → Privacidad &amp; Seguridad → Cookies y datos del sitio → Limpiar datos</li>
                <li><strong>Safari:</strong> Ajustes → Privacidad → Gestionar datos de sitios web</li>
                <li><strong>Edge:</strong> Configuración → Privacidad, búsqueda y servicios → Borrar datos de exploración</li>
            </ul>
            <p>Al borrar estos datos se restablecerán tus preferencias de idioma y de tema en este sitio web.</p>

            <h2>5. Cambios en esta política</h2>
            <p>Puedo actualizar esta política de cookies si se añaden nuevas funciones al sitio. La fecha al inicio de esta página indica la última revisión.</p>

            <h2>6. Contacto</h2>
            <p>¿Tienes preguntas sobre esta política? Escríbeme a <ProtectedEmail />.</p>
        </>
    ),
    ca: (
        <>
            <p>Aquesta política de galetes explica què són les galetes, quines fa servir aquest lloc web i com les pots controlar, d'acord amb la Llei 34/2002 (LSSI-CE) i la Directiva europea sobre privacitat electrònica.</p>

            <h2>1. Què són les galetes?</h2>
            <p>Les galetes (cookies) són petits fitxers de text que es desen al teu dispositiu quan visites un lloc web. Permeten que el lloc recordi les teves preferències i el teu comportament entre visites.</p>

            <h2>2. Galetes que fa servir aquest lloc web</h2>
            <p>Aquest lloc web només fa servir les galetes estrictament necessàries per funcionar correctament. No s'utilitzen galetes publicitàries ni de seguiment.</p>
            <StorageTable
                head={['Galeta', 'Finalitat', 'Tipus', 'Durada']}
                rows={[
                    ['lang', "Recorda l'idioma que has triat (EN / ES / CA)", 'Funcional', 'Persistent (localStorage)'],
                    ['darkMode', 'Recorda si prefereixes el mode clar o fosc', 'Funcional', 'Persistent (localStorage)'],
                ]}
            />
            <p>Tots dos valors es desen al <strong>localStorage</strong> del teu navegador, no com a galetes tradicionals. Mai s'envien a cap servidor i no contenen dades personals.</p>

            <h2>3. Serveis de tercers</h2>
            <p>El formulari de contacte està protegit per {hcaptcha} contra el correu brossa i els abusos automatitzats. hCaptcha pot desar galetes o dades similars al teu navegador en carregar el formulari, únicament per comprovar que ets una persona. Són necessàries per a la seguretat del formulari.</p>
            <p>Aquest lloc web pot incloure un enllaç a {calendly} per reservar reunions. Si visites aquest servei, es regeix per les seves pròpies polítiques de galetes i de privacitat.</p>

            <h2>4. Com controlar les galetes</h2>
            <p>Pots esborrar el localStorage i les galetes en qualsevol moment des de la configuració del teu navegador. Així es fa als navegadors més habituals:</p>
            <ul>
                <li><strong>Chrome:</strong> Configuració → Privadesa i seguretat → Esborra les dades de navegació</li>
                <li><strong>Firefox:</strong> Paràmetres → Privadesa i seguretat → Galetes i dades dels llocs → Neteja les dades</li>
                <li><strong>Safari:</strong> Configuració → Privadesa → Gestiona les dades dels llocs web</li>
                <li><strong>Edge:</strong> Configuració → Privadesa, cerca i serveis → Esborra les dades de navegació</li>
            </ul>
            <p>En esborrar aquestes dades es restabliran les teves preferències d'idioma i de tema en aquest lloc web.</p>

            <h2>5. Canvis en aquesta política</h2>
            <p>Puc actualitzar aquesta política de galetes si s'afegeixen funcions noves al lloc. La data a l'inici d'aquesta pàgina indica l'última revisió.</p>

            <h2>6. Contacte</h2>
            <p>Tens preguntes sobre aquesta política? Escriu-me a <ProtectedEmail />.</p>
        </>
    ),
};

export default function CookiePolicy() {
    const { lang, t } = useLanguage();
    return (
        <LegalPage title={t('legal-cookies')} updated={t('legal-updated')}>
            {content[lang] || content.en}
        </LegalPage>
    );
}
