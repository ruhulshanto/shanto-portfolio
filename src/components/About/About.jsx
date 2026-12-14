import { motion } from 'framer-motion';
import { FaUser, FaGraduationCap, FaLanguage, FaBriefcase, FaCertificate } from 'react-icons/fa';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="section-container">
                <motion.div 
                    className="section-header" 
                    initial={{ opacity: 0, y: 20 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    viewport={{ once: true }}
                >
                    <h2 className="section-title skills-intro">About <span>Me</span></h2>
                    <div className="section-line"></div>
                    <p className="section-subtitle">Get to know me better</p>
                </motion.div>

                <div className="about-content">
                    <motion.div 
                        className="about-card main-card"
                        initial={{ opacity: 0, x: -30 }} 
                        whileInView={{ opacity: 1, x: 0 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: 0.2 }}
                        whileHover={{ y: -10, transition: { duration: 0.3 } }}
                    >
                        <div className="card-header">
                            <FaUser className="card-icon" />
                            <h3>Who I Am</h3>
                        </div>
                        <p>I'm a Junior Software Developer with  1 year of professional experience developing and maintaining production-level Hospital Management Systems. Proficient in Laravel, PHP, React.js, Vue.js, Next.js, MySQL, and REST APIs, with a strong foundation in full-stack web development.</p>
                        <p>Experienced in delivering scalable business modules, maintaining legacy systems, and collaborating within development teams. Passionate about building reliable software and continuously improving technical skills.</p>

                        <div className="card-header" style={{ marginTop: '2rem' }}>
                            <FaBriefcase className="card-icon" />
                            <h3>Experience</h3>
                        </div>
                        <div className="edu-timeline">
                            <div className="edu-item">
                                <div className="edu-dot"></div>
                                <div className="edu-content">
                                    <h4>Junior Software Developer</h4>
                                    <p className="edu-school">Vision Eye Hospital</p>
                                    <p className="edu-detail">June 2026 – Present (6 Months) | Dhaka, Bangladesh</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        className="about-card education-card"
                        initial={{ opacity: 0, x: 30 }} 
                        whileInView={{ opacity: 1, x: 0 }} 
                        viewport={{ once: true }} 
                        transition={{ delay: 0.3 }}
                        whileHover={{ y: -10, transition: { duration: 0.3 } }}
                    >
                        <div className="card-header">
                            <FaGraduationCap className="card-icon" />
                            <h3>Education</h3>
                        </div>
                        <div className="edu-timeline">
                            <div className="edu-item">
                                <div className="edu-dot"></div>
                                <div className="edu-content">
                                    <h4>B.Sc. in Computer Science &amp; Engineering</h4>
                                    <p className="edu-school">Southeast University, Dhaka</p>
                                    <p className="edu-detail">Graduated: June 2026 | CGPA: 3.41 / 4.00</p>
                                </div>
                            </div>
                            <div className="edu-item">
                                <div className="edu-dot"></div>
                                <div className="edu-content">
                                    <h4>Diploma in Data Telecommunication &amp; Networking Technology</h4>
                                    <p className="edu-school">Feni Computer Institute, Feni</p>
                                    <p className="edu-detail">Completed: July 2021 | CGPA: 3.54 / 4.00</p>
                                </div>
                            </div>
                        </div>

                        <div className="card-header" style={{ marginTop: '2rem' }}>
                            <FaCertificate className="card-icon" />
                            <h3>Certification</h3>
                        </div>
                        <div className="edu-timeline">
                            <div className="edu-item">
                                <div className="edu-dot"></div>
                                <div className="edu-content">
                                    <h4>Next Level Web Development</h4>
                                    <p className="edu-school">Programming Hero</p>
                                    <p className="edu-detail">Full Stack Web Development using React, Next.js, Node.js &amp; PostgreSQL</p>
                                </div>
                            </div>
                        </div>

                        <div className="languages-section">
                            <div className="lang-header">
                                <FaLanguage className="lang-icon" />
                                <h4>Languages</h4>
                            </div>
                            <div className="lang-tags">
                                <span className="lang-tag">Bengali (Native)</span>
                                <span className="lang-tag">English (Working Proficiency)</span>
                                <span className="lang-tag">Japanese (N5)</span>
                                <span className="lang-tag">Hindi (Conversational)</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
