import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Linkedin, MapPin, Send, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    const formRef = useRef();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success' | 'error' | null
    const [errorMessage, setErrorMessage] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus(null);

        // Environment variables from .env file or Netlify dashboard
        const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
            console.error("EmailJS Env Vars missing:", { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY });
            alert("Configuration missing! If you just added the .env file, please RESTART the dev server (Ctrl+C then npm run dev).");
            setLoading(false);
            return;
        }

        emailjs
            .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
                publicKey: PUBLIC_KEY,
            })
            .then(
                () => {
                    setLoading(false);
                    setStatus('success');
                    formRef.current.reset();
                    // Clear success message after 5 seconds
                    setTimeout(() => setStatus(null), 5000);
                },
                (error) => {
                    setLoading(false);
                    setStatus('error');
                    setErrorMessage(error.text || "Unknown error");
                    console.error('FAILED...', error.text);
                },
            );
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="section-subtitle">Let's build something amazing together</p>

                <div className="contact-container">
                    <div className="contact-info">
                        <div className="contact-card">
                            <div className="info-item">
                                <Mail className="contact-icon" />
                                <div>
                                    <h4>Email</h4>
                                    <a href="mailto:energyengine007@gmail.com">energyengine007@gmail.com</a>
                                </div>
                            </div>

                            <div className="info-item">
                                <Linkedin className="contact-icon" />
                                <div>
                                    <h4>LinkedIn</h4>
                                    <a href="https://www.linkedin.com/in/prince-yadav-iiit" target="_blank" rel="noopener noreferrer">
                                        linkedin.com/in/prince-yadav-iiit
                                    </a>
                                </div>
                            </div>

                            <div className="info-item">
                                <MapPin className="contact-icon" />
                                <div>
                                    <h4>Location</h4>
                                    <p>Ateli, Haryana, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form ref={formRef} className="contact-form" onSubmit={sendEmail}>
                        <div className="form-group">
                            <label htmlFor="user_name" style={{ display: 'none' }}>Name</label>
                            <input type="text" name="user_name" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="user_email" style={{ display: 'none' }}>Email</label>
                            <input type="email" name="user_email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message" style={{ display: 'none' }}>Message</label>
                            <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                            {loading ? (
                                <>Sending... <Loader2 size={18} className="animate-spin" /></>
                            ) : (
                                <>Send Message <Send size={18} /></>
                            )}
                        </button>

                        {status === 'success' && (
                            <p className="status-msg success">
                                <CheckCircle2 size={18} /> Message sent successfully!
                            </p>
                        )}
                        {status === 'error' && (
                            <p className="status-msg error">
                                <XCircle size={18} /> Failed to send: {errorMessage || "Please try again or email directly."}
                            </p>
                        )}
                    </form>
                </div>

                <footer className="footer-copyright">
                    <p>© {new Date().getFullYear()} Prince Yadav. All rights reserved.</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
