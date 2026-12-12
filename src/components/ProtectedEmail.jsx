import { useEffect, useState } from 'react';

// The address is stored in pieces and only joined in the browser, after the
// page has loaded, so scrapers that grep the HTML or JS for "x@y.z" find nothing.
const PARTS = ['info', 'mariannaalvarez', 'com'];

export default function ProtectedEmail() {
    const [email, setEmail] = useState('');

    useEffect(() => {
        setEmail(`${PARTS[0]}@${PARTS[1]}.${PARTS[2]}`);
    }, []);

    if (!email) return <span>…</span>;
    return <a href={`mailto:${email}`}>{email}</a>;
}
