import { Link } from 'react-router-dom';

export default function LegalPage({ title, updated, children }) {
    return (
        <>
            <div className="legal-hero">
                <h1>{title}</h1>
                <p>{updated}</p>
            </div>
            <div className="legal-body">
                <Link to="/" className="legal-back">← Back to home</Link>
                {children}
            </div>
        </>
    );
}
