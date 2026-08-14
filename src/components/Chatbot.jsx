import { useEffect, useRef, useState } from 'react';
import { chatFlow } from '../data/chatFlow';

export default function Chatbot() {
    const [open, setOpen] = useState(false);
    const [history, setHistory] = useState([]);
    const [currentStep, setCurrentStep] = useState(null);
    const messagesRef = useRef(null);

    useEffect(() => {
        if (messagesRef.current) {
            messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
        }
    }, [history]);

    function toggleChat() {
        const willOpen = !open;
        setOpen(willOpen);
        if (willOpen && history.length === 0) {
            renderStep('welcome');
        }
    }

    function renderStep(key) {
        const step = chatFlow[key];
        if (!step) return;
        setHistory((h) => [...h, { role: 'bot', text: step.bot }]);
        setCurrentStep(key);
    }

    function selectOption(opt) {
        setHistory((h) => [...h, { role: 'user', text: opt.text }]);

        if (opt.next === 'open_cal') {
            window.open('https://calendly.com/mariprofessional/', '_blank');
            setTimeout(() => renderStep('welcome'), 300);
            return;
        }

        setTimeout(() => renderStep(opt.next), 300);
    }

    const step = currentStep ? chatFlow[currentStep] : null;

    return (
        <>
            <button className="chat-bubble" onClick={toggleChat} aria-label="Open chat">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M16 8c0 3.866-3.582 7-8 7a9.06 9.06 0 0 1-2.347-.306c-.584.296-1.925.864-4.181 1.234-.2.032-.352-.176-.273-.362.354-.836.674-1.95.77-2.966C.744 11.37 0 9.76 0 8c0-3.866 3.582-7 8-7s8 3.134 8 7z" />
                </svg>
            </button>
            <div className={`chat-window${open ? ' open' : ''}`}>
                <div className="chat-header">
                    <img src="/Foto profesional.jpg" alt="Marianna Álvarez, portfolio chat assistant" className="chat-avatar" />
                    <div className="chat-header-info">
                        <span className="chat-name">Marianna's Assistant</span>
                        <span className="chat-status">Ask me anything ✦</span>
                    </div>
                    <button className="chat-close" onClick={toggleChat} aria-label="Close chat">×</button>
                </div>
                <div className="chat-messages" ref={messagesRef}>
                    {history.map((msg, i) => (
                        <div className={`chat-msg ${msg.role}`} key={i}>{msg.text}</div>
                    ))}
                </div>
                <div className="chat-options">
                    {step?.options.map((opt) => (
                        <button className="chat-opt-btn" key={opt.text} onClick={() => selectOption(opt)}>
                            {opt.text}
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
