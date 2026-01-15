import { Mail, Linkedin, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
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

                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary submit-btn">
                            Send Message <Send size={18} />
                        </button>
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
