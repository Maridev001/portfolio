import LegalPage from '../components/LegalPage';
import ProtectedEmail from '../components/ProtectedEmail';
import { useLanguage } from '../context/LanguageContext';

const linkedin = <a href="https://linkedin.com/in/majoalfig" target="_blank" rel="noreferrer">LinkedIn</a>;

const content = {
    en: (
        <>
            <p>In compliance with Article 10 of Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the following information is provided:</p>

            <h2>1. Owner of the Website</h2>
            <p>
                <strong>Name:</strong> Marianna Álvarez<br />
                <strong>Activity:</strong> Project Management<br />
                <strong>Location:</strong> Barcelona, Spain<br />
                <strong>Email:</strong> <ProtectedEmail /><br />
                <strong>LinkedIn:</strong> {linkedin}
            </p>

            <h2>2. Purpose of the Website</h2>
            <p>This website serves as a professional portfolio and point of contact for potential clients and employers interested in project management services. It is not an e-commerce platform.</p>

            <h2>3. Intellectual Property</h2>
            <p>All content on this website (including text, images, design, and structure) is the intellectual property of Marianna Álvarez or is used with permission. Reproduction, distribution, or modification of any content without prior written consent is prohibited.</p>

            <h2>4. Limitation of Liability</h2>
            <p>I make every effort to ensure the accuracy of the information on this site, but I cannot guarantee that it is always complete or up to date. I am not liable for decisions made based on information found on this website.</p>
            <p>Links to third-party websites are provided for convenience only. I am not responsible for the content or practices of those sites.</p>

            <h2>5. Governing Law</h2>
            <p>This Legal Notice is governed by Spanish law. Any disputes arising from the use of this website shall be subject to the jurisdiction of the courts of Barcelona, Spain.</p>

            <h2>6. Contact</h2>
            <p>For any questions related to this Legal Notice, please contact me at <ProtectedEmail />.</p>
        </>
    ),
    es: (
        <>
            <p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se facilita la siguiente información:</p>

            <h2>1. Titular del sitio web</h2>
            <p>
                <strong>Nombre:</strong> Marianna Álvarez<br />
                <strong>Actividad:</strong> Gestión de proyectos<br />
                <strong>Ubicación:</strong> Barcelona, España<br />
                <strong>Correo electrónico:</strong> <ProtectedEmail /><br />
                <strong>LinkedIn:</strong> {linkedin}
            </p>

            <h2>2. Finalidad del sitio web</h2>
            <p>Este sitio web es un portafolio profesional y un punto de contacto para posibles clientes y empresas interesadas en servicios de gestión de proyectos. No es una plataforma de comercio electrónico.</p>

            <h2>3. Propiedad intelectual</h2>
            <p>Todo el contenido de este sitio web (textos, imágenes, diseño y estructura) es propiedad intelectual de Marianna Álvarez o se utiliza con permiso. Queda prohibida su reproducción, distribución o modificación sin consentimiento previo por escrito.</p>

            <h2>4. Limitación de responsabilidad</h2>
            <p>Hago todo lo posible para que la información de este sitio sea correcta, pero no puedo garantizar que esté siempre completa o actualizada. No me hago responsable de las decisiones tomadas a partir de la información publicada en este sitio web.</p>
            <p>Los enlaces a sitios web de terceros se ofrecen solo por comodidad. No soy responsable de su contenido ni de sus prácticas.</p>

            <h2>5. Legislación aplicable</h2>
            <p>Este aviso legal se rige por la legislación española. Cualquier controversia derivada del uso de este sitio web se someterá a los juzgados y tribunales de Barcelona (España).</p>

            <h2>6. Contacto</h2>
            <p>Para cualquier consulta sobre este aviso legal, escríbeme a <ProtectedEmail />.</p>
        </>
    ),
    ca: (
        <>
            <p>En compliment de l'article 10 de la Llei 34/2002, de serveis de la societat de la informació i de comerç electrònic (LSSI-CE), es facilita la informació següent:</p>

            <h2>1. Titular del lloc web</h2>
            <p>
                <strong>Nom:</strong> Marianna Álvarez<br />
                <strong>Activitat:</strong> Gestió de projectes<br />
                <strong>Ubicació:</strong> Barcelona, Espanya<br />
                <strong>Correu electrònic:</strong> <ProtectedEmail /><br />
                <strong>LinkedIn:</strong> {linkedin}
            </p>

            <h2>2. Finalitat del lloc web</h2>
            <p>Aquest lloc web és un portafoli professional i un punt de contacte per a possibles clients i empreses interessades en serveis de gestió de projectes. No és una plataforma de comerç electrònic.</p>

            <h2>3. Propietat intel·lectual</h2>
            <p>Tot el contingut d'aquest lloc web (textos, imatges, disseny i estructura) és propietat intel·lectual de Marianna Álvarez o s'utilitza amb permís. Queda prohibida la reproducció, distribució o modificació sense consentiment previ per escrit.</p>

            <h2>4. Limitació de responsabilitat</h2>
            <p>Faig tot el possible perquè la informació d'aquest lloc sigui correcta, però no puc garantir que estigui sempre completa o actualitzada. No em faig responsable de les decisions preses a partir de la informació publicada en aquest lloc web.</p>
            <p>Els enllaços a llocs web de tercers s'ofereixen només per comoditat. No sóc responsable del seu contingut ni de les seves pràctiques.</p>

            <h2>5. Legislació aplicable</h2>
            <p>Aquest avís legal es regeix per la legislació espanyola. Qualsevol controvèrsia derivada de l'ús d'aquest lloc web se sotmetrà als jutjats i tribunals de Barcelona (Espanya).</p>

            <h2>6. Contacte</h2>
            <p>Per a qualsevol consulta sobre aquest avís legal, escriu-me a <ProtectedEmail />.</p>
        </>
    ),
};

export default function LegalNotice() {
    const { lang, t } = useLanguage();
    return (
        <LegalPage title={t('legal-notice')} updated={t('legal-updated')}>
            {content[lang] || content.en}
        </LegalPage>
    );
}
