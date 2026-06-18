import React from 'react';
import { motion } from 'framer-motion';
import '../styles/About.css';
import meImage from '../assets/me.jfif';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="section-title"
                >
                    About <span className="highlight">Me</span>
                </motion.h2>

                <div className="about-content">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="about-text-wrapper"
                    >
                        <p className="about-text">
                            I am a Backend .NET Developer with hands-on experience designing and deploying RESTful APIs and scalable web applications using ASP.NET Core, C#, and SQL Server.
                        </p>
                        <p className="about-text">
                            I specialize in building production-ready systems, such as ERP and Pharmacy Management systems, integrating secure JWT authentication, Clean Architecture, SOLID principles, and database query optimization to ensure high reliability and scalability.
                        </p>

                        <div className="stats-container">
                            <div className="stat-card glass">
                                <h3 className="stat-number">ASP.NET</h3>
                                <p className="stat-label">Core & C#</p>
                            </div>
                            <div className="stat-card glass">
                                <h3 className="stat-number">Clean</h3>
                                <p className="stat-label">Architecture</p>
                            </div>
                            <div className="stat-card glass">
                                <h3 className="stat-number">SQL</h3>
                                <p className="stat-label">Optimization</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        className="about-image-wrapper"
                    >
                        <div className="image-placeholder glass">
                            <img src={meImage} alt="My portrait" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
