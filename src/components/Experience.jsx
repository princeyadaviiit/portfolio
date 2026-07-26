import { Award, TrendingUp, Code, Trophy, GitBranch } from 'lucide-react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = () => {
    const timeline = [
        {
            year: "2026",
            title: "GSSoC Contributor",
            description: "Contributing to open-source projects under GirlScript Summer of Code",
            type: "contribution"
        },
        {
            year: "2026",
            title: "Automation Trading Bot",
            description: "Developed an automated trading system with real-time market analysis and algorithmic strategies",
            type: "project"
        },
        {
            year: "2025",
            title: "UDBHAV 2025 Finalist",
            description: "LexiVisual - Inter-IIIT Hackathon at IIIT Sri City",
            type: "achievement"
        },
        {
            year: "Jan 2025",
            title: "Ideathon 2025 Participant",
            description: "EmpowHer AI - IEEE MANIT, SAMWAD'25",
            type: "achievement"
        },
        {
            year: "2025",
            title: "Qualified Inter-IIIT Hackathon",
            description: "Internal Round at IIIT Bhopal",
            type: "achievement"
        }
    ];

    const leadership = [
        {
            title: "Team Leadership",
            description: "Led teams in high-pressure hackathon environments, coordinating between design, frontend, and backend tasks.",
            icon: <TrendingUp size={24} />
        },
        {
            title: "Product Vision",
            description: "Managed end-to-end product lifecycle from ideation to prototype, ensuring alignment with problem statements.",
            icon: <Code size={24} />
        },
        {
            title: "Open Source",
            description: "Active contributor to open-source projects, collaborating with global developer communities.",
            icon: <GitBranch size={24} />
        }
    ];

    return (
        <section className="section experience-section">
            <div className="container">
                <h2 className="section-title">Journey & Achievements</h2>
                <p className="section-subtitle">Building, learning, and contributing to impactful projects</p>

                <div className="experience-grid">
                    {/* Timeline Column */}
                    <motion.div
                        className="experience-col"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="col-title">
                            <Trophy className="col-icon" /> Timeline
                        </h3>

                        <div className="timeline">
                            {timeline.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="timeline-item"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.5 }}
                                >
                                    <div className="timeline-dot"></div>
                                    <div className="timeline-content">
                                        <span className="timeline-date">{item.year}</span>
                                        <h4>{item.title}</h4>
                                        <p>{item.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Leadership Column */}
                    <motion.div
                        className="experience-col"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="col-title">
                            <Award className="col-icon" /> Leadership & Impact
                        </h3>

                        <div className="leadership-cards">
                            {leadership.map((item, index) => (
                                <motion.div
                                    key={index}
                                    className="l-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.15, duration: 0.5 }}
                                    whileHover={{
                                        y: -5,
                                        boxShadow: "0 20px 40px rgba(59, 130, 246, 0.2)"
                                    }}
                                >
                                    <div className="l-header">
                                        <div className="l-icon">{item.icon}</div>
                                        <h4>{item.title}</h4>
                                    </div>
                                    <p>{item.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
