import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Instagram } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="hero-subtitle">Hello, I'm</h2>
                        <h1 className="hero-title">
                            Prince <span className="text-gradient">Yadav</span>
                        </h1>
                        <h3 className="hero-role">
                            CSE Undergraduate | Full-Stack Developer | AI Integration Enthusiast
                        </h3>
                        <p className="hero-description">
                            Bridging the gap between complex backend systems and intuitive user experiences.
                            I build AI-powered applications that solve real-world problems.
                        </p>

                        <div className="hero-buttons">
                            <a href="#projects" className="btn btn-primary">
                                View Projects
                            </a>
                            <a href="#contact" className="btn btn-outline">
                                Contact Me
                            </a>
                        </div>

                        <div className="hero-socials">
                            <a href="https://github.com/princeyadaviiit" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/prince-yadav-iiit" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://www.instagram.com/me.prince.ydv" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    className="hero-image-wrapper"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <div className="glow-effect"></div>
                    <img src="/avatar.jpg" alt="Prince Yadav Avatar" className="hero-avatar" />
                </motion.div>
            </div>

            <div className="hero-background-elements">
                <div className="circle circle-1"></div>
                <div className="circle circle-2"></div>
            </div>
        </section>
    );
};

export default Hero;
