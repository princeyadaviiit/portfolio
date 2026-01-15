import { motion } from 'framer-motion';
import { GraduationCap, Code, Brain, Users } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <p className="section-subtitle">My journey in technology and innovation</p>

                <div className="about-grid">
                    <motion.div
                        className="about-content"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="bio-text">
                            I am a <strong>Computer Science & Engineering undergraduate</strong> at the Indian Institute of Information Technology (IIIT) Bhopal (Class of 2029).
                            My passion lies in bridging the gap between robust backend architectures and intelligent AI-driven solutions.
                        </p>
                        <p className="bio-text">
                            Beyond code, I thrive in <strong>collaborative environments</strong> like hackathons and ideathons, where I can lead teams to build socially impactful technologies.
                            I am constantly exploring new tools in <strong>Full-Stack Development</strong> and <strong>Generative AI</strong> to solve complex problems.
                        </p>

                        <div className="info-cards">
                            <div className="info-card">
                                <Users className="info-icon" />
                                <h4>Leadership</h4>
                                <p>Team Lead in Hackathons</p>
                            </div>
                            <div className="info-card">
                                <Brain className="info-icon" />
                                <h4>Problem Solving</h4>
                                <p>AI-driven solutions</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="education-card"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="edu-header">
                            <GraduationCap size={40} className="edu-icon" />
                            <h3>Education</h3>
                        </div>

                        <div className="edu-details">
                            <h4>B.Tech in Computer Science & Engineering</h4>
                            <p className="institution">IIIT Bhopal</p>
                            <p className="year">Expected 2029</p>

                            <div className="coursework">
                                <h5>Relevant Coursework:</h5>
                                <div className="tags">
                                    <span>Data Structures & Algorithms</span>
                                    <span>OOP</span>
                                    <span>Web Development</span>
                                    <span>Database Management</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
