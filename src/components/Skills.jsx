import { motion } from 'framer-motion';
import { Code2, Layout, Cloud, Terminal, CheckCircle2 } from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const skillCategories = [
        {
            title: "Programming Languages",
            icon: <Code2 size={24} />,
            skills: ["C", "C++", "JavaScript", "Python", "HTML5", "CSS3"]
        },
        {
            title: "Frameworks & Libraries",
            icon: <Layout size={24} />,
            skills: ["React.js", "Node.js", "Express.js", "Bootstrap", "Tailwind CSS"]
        },
        {
            title: "AI & Cloud",
            icon: <Cloud size={24} />,
            skills: ["Google Generative AI", "REST APIs", "Netlify", "Render", "AI Integration"]
        },
        {
            title: "Tools & Platforms",
            icon: <Terminal size={24} />,
            skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="section skills-section">
            <div className="container">
                <h2 className="section-title">Technical Proficiency</h2>
                <p className="section-subtitle">A diverse arsenal of tools for modern development</p>

                <motion.div
                    className="skills-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {skillCategories.map((category, index) => (
                        <motion.div key={index} className="skill-card" variants={itemVariants}>
                            <div className="skill-header">
                                <div className="skill-icon-wrapper">
                                    {category.icon}
                                </div>
                                <h3>{category.title}</h3>
                            </div>

                            <div className="skill-tags-container">
                                {category.skills.map((skill, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="skill-pill"
                                        whileHover={{ scale: 1.05, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <CheckCircle2 size={14} className="pill-icon" />
                                        <span>{skill}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
