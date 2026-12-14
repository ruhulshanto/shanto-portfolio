import React, { useState } from 'react';
import './Skills.css';
import { motion, AnimatePresence } from 'framer-motion';

import {
    SiJavascript,
    SiTypescript,
    SiReact,
    SiVuedotjs,
    SiNextdotjs,
    SiPhp,
    SiLaravel,
    SiNodedotjs,
    SiExpress,
    SiJsonwebtokens,
    SiMysql,
    SiPostgresql,
    SiMongodb,
    SiPrisma,
    SiGit,
    SiFirebase,
    SiVercel,
    SiPostman,
} from 'react-icons/si';

const skillsData = [
    { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', category: 'Frontend' },
    { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6', category: 'Frontend' },
    { name: 'React.js', Icon: SiReact, color: '#61DAFB', category: 'Frontend' },
    { name: 'Vue.js', Icon: SiVuedotjs, color: '#4FC08D', category: 'Frontend' },
    { name: 'Next.js', Icon: SiNextdotjs, color: '#ffffff', category: 'Frontend' },
    { name: 'PHP', Icon: SiPhp, color: '#777BB4', category: 'Backend' },
    { name: 'Laravel', Icon: SiLaravel, color: '#FF2D20', category: 'Backend' },
    { name: 'Node.js', Icon: SiNodedotjs, color: '#339933', category: 'Backend' },
    { name: 'Express.js', Icon: SiExpress, color: '#ffffff', category: 'Backend' },
    { name: 'JWT Auth', Icon: SiJsonwebtokens, color: '#D63AFF', category: 'Backend' },
    { name: 'MySQL', Icon: SiMysql, color: '#4479A1', category: 'Database' },
    { name: 'PostgreSQL', Icon: SiPostgresql, color: '#336791', category: 'Database' },
    { name: 'MongoDB', Icon: SiMongodb, color: '#47A248', category: 'Database' },
    { name: 'Prisma ORM', Icon: SiPrisma, color: '#38BDF8', category: 'Database' },
    { name: 'Git & GitHub', Icon: SiGit, color: '#F05032', category: 'Tools' },
    { name: 'Firebase', Icon: SiFirebase, color: '#FFCA28', category: 'Tools' },
    { name: 'Vercel', Icon: SiVercel, color: '#ffffff', category: 'Tools' },
    { name: 'Postman', Icon: SiPostman, color: '#FF6C37', category: 'Tools' },
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredSkills = skillsData.filter(skill => 
        activeCategory === 'All' ? true : skill.category === activeCategory
    );

    return (
        <section id="skills" className="skills-section">
            <div className="skills-container">
                <div className="skills-header">
                    <motion.p 
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="skills-intro"
                    >
                        Skill <span>Set</span>
                    </motion.p>
                    <motion.h2 
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="skills-title"
                    >
                        Tools and languages I build with
                    </motion.h2>
                </div>

                <div className="skills-filters-container">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="skills-filters"
                    >
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                                onClick={() => setActiveCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </motion.div>
                </div>

                <motion.div layout className="skills-grid">
                    <AnimatePresence mode="popLayout">
                        {filteredSkills.map((skill) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3 }}
                                key={skill.name}
                                className="skill-card-modern"
                            >
                                <div className="skill-glow" style={{ background: skill.color }}></div>
                                <div className="skill-content">
                                    <skill.Icon className="skill-icon" style={{ color: skill.color }} />
                                    <h3 className="skill-name">{skill.name}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
