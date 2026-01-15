import { Award, TrendingUp, Code, Trophy } from 'lucide-react';
import './Experience.css';

const Experience = () => {
    return (
        <section className="section experience-section">
            <div className="container">
                <div className="experience-grid">
                    {/* Achievements Column */}
                    <div className="experience-col">
                        <h3 className="col-title">
                            <Trophy className="col-icon" /> Achievements
                        </h3>

                        <div className="timeline">
                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-date">2025</span>
                                    <h4>UDBHAV 2025 Finalist</h4>
                                    <p>LexiVisual - Inter-IIIT Hackathon at IIIT Sri City</p>
                                </div>
                            </div>

                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-date">Jan 2025</span>
                                    <h4>Ideathon 2025 Participant</h4>
                                    <p>EmpowHer AI - IEEE MANIT, SAMWAD’25</p>
                                </div>
                            </div>

                            <div className="timeline-item">
                                <div className="timeline-dot"></div>
                                <div className="timeline-content">
                                    <span className="timeline-date">2024</span>
                                    <h4>Qualified Inter-IIIT Hackathon</h4>
                                    <p>Internal Round at IIIT Bhopal</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Leadership Column */}
                    <div className="experience-col">
                        <h3 className="col-title">
                            <TrendingUp className="col-icon" /> Leadership
                        </h3>

                        <div className="leadership-cards">
                            <div className="l-card">
                                <div className="l-header">
                                    <h4>Team Leadership</h4>
                                </div>
                                <p>Led teams in high-pressure hackathon environments, coordinating between design, frontend, and backend tasks.</p>
                            </div>

                            <div className="l-card">
                                <div className="l-header">
                                    <h4>Product Vision</h4>
                                </div>
                                <p>Managed end-to-end product lifecycle from ideation to prototype, ensuring alignment with problem statements.</p>
                            </div>

                            <div className="l-card">
                                <div className="l-header">
                                    <h4>Collaboration</h4>
                                </div>
                                <p>Facilitated cross-domain collaboration between UI/UX designers and AI researchers to build cohesive products.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
