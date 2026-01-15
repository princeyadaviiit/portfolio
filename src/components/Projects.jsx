import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "EmpowHer AI",
            role: "Team Lead",
            date: "Jan 2025",
            description: "Intelligent digital health assistant for women's healthcare using Generative AI. Features symptom tracking, trend analysis, and a secure community forum.",
            tech: ["React", "Node.js", "Google GenAI"],
            image: "/p1.png",
            links: { demo: "#", github: "#" }
        },
        {
            title: "LexiVisual",
            role: "AI Integration Lead",
            date: "2025",
            description: "Accessible learning platform for children with dyslexia featuring multisensory tools and AI-powered adaptive exercises.",
            tech: ["AI Integration", "Gamification", "React"],
            image: "/p2.png",
            links: { demo: "#", github: "#" }
        },
        {
            title: "Personal Portfolio",
            role: "Developer",
            date: "2025",
            description: "Responsive personal portfolio showcasing projects and technical blogs. Optimized performance and mobile-first design.",
            tech: ["React", "CSS", "Netlify"],
            image: "/p1.png", // Reusing for now
            links: { demo: "#", github: "#" }
        }
    ];

    return (
        <section id="projects" className="section projects-section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">Innovation through code and leadership</p>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a href={project.links.github} className="icon-btn" aria-label="GitHub">
                                            <Github size={20} />
                                        </a>
                                        <a href={project.links.demo} className="icon-btn" aria-label="Live Demo">
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="project-content">
                                <div className="project-meta">
                                    <span className="project-role">{project.role}</span>
                                    <span className="project-date">{project.date}</span>
                                </div>

                                <h3 className="project-title">
                                    {project.title} <ArrowUpRight size={18} className="arrow-icon" />
                                </h3>

                                <p className="project-desc">{project.description}</p>

                                <div className="project-tech">
                                    {project.tech.map((t, i) => (
                                        <span key={i}>{t}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
