import LegalPage from '../components/LegalPage';
import { useLanguage } from '../context/LanguageContext';
import ProtectedEmail from '../components/ProtectedEmail';

const hcaptchaPolicy = (text) => <a href="https://www.hcaptcha.com/privacy" target="_blank" rel="noreferrer">{text}</a>;
const aepd = <a href="https://www.aepd.es" target="_blank" rel="noreferrer">aepd.es</a>;

function content(lang) {
    const cookieLink = (text) => <a href={`/${lang}/cookie-policy`}>{text}</a>;
    return {
        en: (
            <>
                <p>This Privacy Policy explains how Marianna Álvarez ("I", "me") collects, uses, and protects the personal data you provide when using this website, in accordance with the EU General Data Protection Regulation (GDPR) and Spanish data protection law (LOPDGDD).</p>

                <h2>1. Data Controller</h2>
                <p>Marianna Álvarez<br />
                Barcelona, Spain<br />
                Email: <ProtectedEmail /></p>

                <h2>2. Data Collected</h2>
                <p>I collect only the data you voluntarily provide through the contact form:</p>
                <ul>
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Company or project name</li>
                    <li>Your message and operational context</li>
                    <li>Team size and investment range</li>
                </ul>
                <p>I do not collect sensitive personal data, and I do not use tracking technologies beyond those described in the {cookieLink('Cookie Policy')}.</p>

                <h2>3. Purpose and Legal Basis</h2>
                <p>Your data is used solely to respond to your inquiry and evaluate whether we can work together. The legal basis is your explicit consent when submitting the contact form (Article 6(1)(a) GDPR).</p>

                <h2>4. Data Retention</h2>
                <p>I retain your data only as long as necessary to respond to your inquiry or maintain a professional relationship. If no engagement results, data is deleted within 12 months of last contact.</p>

                <h2>5. Data Sharing</h2>
                <p>I do not sell or share your personal data with third parties, except for essential service providers who process data on my behalf under appropriate agreements:</p>
                <ul>
                    <li><strong>Web3Forms</strong>: delivers the contact form submissions to my email inbox.</li>
                    <li><strong>hCaptcha</strong> (Intuition Machines, Inc.): protects the contact form against spam and automated abuse. To tell people from bots, it processes technical data such as your IP address and browser information. See the {hcaptchaPolicy('hCaptcha Privacy Policy')}. The legal basis is my legitimate interest in keeping the form secure (Article 6(1)(f) GDPR).</li>
                    <li><strong>Email hosting provider</strong>: stores the messages I receive.</li>
                </ul>
                <p>Some of these providers may process data outside the European Economic Area. Where that happens, the transfer relies on the safeguards provided by the GDPR, such as the European Commission's Standard Contractual Clauses.</p>

                <h2>6. Your Rights</h2>
                <p>Under GDPR, you have the right to:</p>
                <ul>
                    <li>Access the personal data I hold about you</li>
                    <li>Request correction or deletion of your data</li>
                    <li>Withdraw consent at any time</li>
                    <li>Lodge a complaint with the Spanish Data Protection Authority (AEPD) at {aepd}</li>
                </ul>
                <p>To exercise any of these rights, contact me at <ProtectedEmail />.</p>

                <h2>7. Security</h2>
                <p>I take reasonable technical and organisational measures to protect your data from unauthorised access, loss, or disclosure.</p>

                <h2>8. Changes to This Policy</h2>
                <p>I may update this policy from time to time. The date at the top of this page indicates the most recent revision.</p>
            </>
        ),
        es: (
            <>
                <p>Esta política de privacidad explica cómo Marianna Álvarez ("yo") recoge, utiliza y protege los datos personales que facilitas al usar este sitio web, de acuerdo con el Reglamento General de Protección de Datos de la UE (RGPD) y la Ley Orgánica de Protección de Datos (LOPDGDD).</p>

                <h2>1. Responsable del tratamiento</h2>
                <p>Marianna Álvarez<br />
                Barcelona, España<br />
                Correo electrónico: <ProtectedEmail /></p>

                <h2>2. Datos que se recogen</h2>
                <p>Solo recojo los datos que facilitas voluntariamente a través del formulario de contacto:</p>
                <ul>
                    <li>Nombre</li>
                    <li>Dirección de correo electrónico</li>
                    <li>Nombre de la empresa o del proyecto</li>
                    <li>Tu mensaje y el contexto de tu equipo</li>
                    <li>Tamaño del equipo y rango de inversión</li>
                </ul>
                <p>No recojo datos personales sensibles ni uso tecnologías de seguimiento más allá de las descritas en la {cookieLink('política de cookies')}.</p>

                <h2>3. Finalidad y base legal</h2>
                <p>Tus datos se utilizan únicamente para responder a tu consulta y valorar si podemos trabajar juntos. La base legal es tu consentimiento expreso al enviar el formulario de contacto (artículo 6.1.a del RGPD).</p>

                <h2>4. Conservación de los datos</h2>
                <p>Conservo tus datos solo el tiempo necesario para responder a tu consulta o mantener una relación profesional. Si no se inicia ninguna colaboración, los datos se eliminan en un plazo de 12 meses desde el último contacto.</p>

                <h2>5. Comunicación de datos</h2>
                <p>No vendo ni cedo tus datos personales a terceros, salvo a los proveedores de servicios imprescindibles que los tratan en mi nombre con los acuerdos correspondientes:</p>
                <ul>
                    <li><strong>Web3Forms</strong>: entrega los mensajes del formulario de contacto en mi correo.</li>
                    <li><strong>hCaptcha</strong> (Intuition Machines, Inc.): protege el formulario de contacto contra el spam y los abusos automatizados. Para distinguir a las personas de los bots, trata datos técnicos como tu dirección IP y la información de tu navegador. Consulta la {hcaptchaPolicy('política de privacidad de hCaptcha')}. La base legal es mi interés legítimo en mantener seguro el formulario (artículo 6.1.f del RGPD).</li>
                    <li><strong>Proveedor de correo electrónico</strong>: almacena los mensajes que recibo.</li>
                </ul>
                <p>Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese caso, la transferencia se ampara en las garantías previstas por el RGPD, como las cláusulas contractuales tipo de la Comisión Europea.</p>

                <h2>6. Tus derechos</h2>
                <p>De acuerdo con el RGPD, tienes derecho a:</p>
                <ul>
                    <li>Acceder a los datos personales que tengo sobre ti</li>
                    <li>Solicitar la rectificación o supresión de tus datos</li>
                    <li>Retirar tu consentimiento en cualquier momento</li>
                    <li>Presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) en {aepd}</li>
                </ul>
                <p>Para ejercer cualquiera de estos derechos, escríbeme a <ProtectedEmail />.</p>

                <h2>7. Seguridad</h2>
                <p>Aplico medidas técnicas y organizativas razonables para proteger tus datos frente a accesos no autorizados, pérdidas o divulgación.</p>

                <h2>8. Cambios en esta política</h2>
                <p>Puedo actualizar esta política de vez en cuando. La fecha al inicio de esta página indica la última revisión.</p>
            </>
        ),
        ca: (
            <>
                <p>Aquesta política de privacitat explica com Marianna Álvarez ("jo") recull, utilitza i protegeix les dades personals que facilites en fer servir aquest lloc web, d'acord amb el Reglament general de protecció de dades de la UE (RGPD) i la Llei orgànica de protecció de dades (LOPDGDD).</p>

                <h2>1. Responsable del tractament</h2>
                <p>Marianna Álvarez<br />
                Barcelona, Espanya<br />
                Correu electrònic: <ProtectedEmail /></p>

                <h2>2. Dades que es recullen</h2>
                <p>Només recullo les dades que facilites voluntàriament a través del formulari de contacte:</p>
                <ul>
                    <li>Nom</li>
                    <li>Adreça de correu electrònic</li>
                    <li>Nom de l'empresa o del projecte</li>
                    <li>El teu missatge i el context del teu equip</li>
                    <li>Mida de l'equip i rang d'inversió</li>
                </ul>
                <p>No recullo dades personals sensibles ni faig servir tecnologies de seguiment més enllà de les descrites a la {cookieLink('política de galetes')}.</p>

                <h2>3. Finalitat i base legal</h2>
                <p>Les teves dades s'utilitzen únicament per respondre la teva consulta i valorar si podem treballar junts. La base legal és el teu consentiment exprés en enviar el formulari de contacte (article 6.1.a del RGPD).</p>

                <h2>4. Conservació de les dades</h2>
                <p>Conservo les teves dades només el temps necessari per respondre la teva consulta o mantenir una relació professional. Si no s'inicia cap col·laboració, les dades s'eliminen en un termini de 12 mesos des de l'últim contacte.</p>

                <h2>5. Comunicació de dades</h2>
                <p>No venc ni cedeixo les teves dades personals a tercers, excepte als proveïdors de serveis imprescindibles que les tracten en nom meu amb els acords corresponents:</p>
                <ul>
                    <li><strong>Web3Forms</strong>: lliura els missatges del formulari de contacte al meu correu.</li>
                    <li><strong>hCaptcha</strong> (Intuition Machines, Inc.): protegeix el formulari de contacte contra el correu brossa i els abusos automatitzats. Per distingir les persones dels bots, tracta dades tècniques com la teva adreça IP i la informació del teu navegador. Consulta la {hcaptchaPolicy("política de privacitat d'hCaptcha")}. La base legal és el meu interès legítim a mantenir segur el formulari (article 6.1.f del RGPD).</li>
                    <li><strong>Proveïdor de correu electrònic</strong>: emmagatzema els missatges que rebo.</li>
                </ul>
                <p>Alguns d'aquests proveïdors poden tractar dades fora de l'Espai Econòmic Europeu. En aquest cas, la transferència s'empara en les garanties previstes pel RGPD, com les clàusules contractuals tipus de la Comissió Europea.</p>

                <h2>6. Els teus drets</h2>
                <p>D'acord amb el RGPD, tens dret a:</p>
                <ul>
                    <li>Accedir a les dades personals que tinc sobre tu</li>
                    <li>Sol·licitar la rectificació o supressió de les teves dades</li>
                    <li>Retirar el teu consentiment en qualsevol moment</li>
                    <li>Presentar una reclamació davant l'Agència Espanyola de Protecció de Dades (AEPD) a {aepd}</li>
                </ul>
                <p>Per exercir qualsevol d'aquests drets, escriu-me a <ProtectedEmail />.</p>

                <h2>7. Seguretat</h2>
                <p>Aplico mesures tècniques i organitzatives raonables per protegir les teves dades d'accessos no autoritzats, pèrdues o divulgació.</p>

                <h2>8. Canvis en aquesta política</h2>
                <p>Puc actualitzar aquesta política de tant en tant. La data a l'inici d'aquesta pàgina indica l'última revisió.</p>
            </>
        ),
    };
}

export default function PrivacyPolicy() {
    const { lang, t } = useLanguage();
    const pages = content(lang);
    return (
        <LegalPage title={t('legal-privacy')} updated={t('legal-updated')}>
            {pages[lang] || pages.en}
        </LegalPage>
    );
}
