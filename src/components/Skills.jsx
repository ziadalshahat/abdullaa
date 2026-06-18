import React from 'react';
import { motion } from 'framer-motion';
import {
    FaHtml5, FaCss3Alt, FaGithub, FaCode, FaServer, FaDatabase, FaLayerGroup, FaGitAlt, FaBootstrap, FaAngular
} from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io5';
import {
    SiPostman, SiDotnet, SiSwagger, SiTailwindcss, SiJsonwebtokens
} from 'react-icons/si';
import { TbBinaryTree, TbLayersIntersect, TbBrandCSharp, TbBrandVisualStudio } from 'react-icons/tb';
import { DiMsqlServer } from 'react-icons/di';
import { MdApi, MdQueryStats } from 'react-icons/md';
import '../styles/Skills.css';

const Skills = () => {
    const skills = [
        {
            category: 'Backend', items: [
                { name: 'ASP.NET Core', icon: <SiDotnet color="#512BD4" /> },
                { name: 'C#', icon: <TbBrandCSharp color="#239120" /> },
                { name: 'REST APIs', icon: <MdApi color="#0052CC" /> },
                { name: 'Entity Framework Core', icon: <FaDatabase color="#512BD4" /> },
                { name: 'MVC', icon: <FaLayerGroup color="#E34F26" /> },
                { name: 'LINQ', icon: <FaCode color="#0052CC" /> },
                { name: 'JWT', icon: <SiJsonwebtokens color="#D63AFF" /> }
            ]
        },
        {
            category: 'Database', items: [
                { name: 'SQL Server', icon: <DiMsqlServer color="#CC292B" /> },
                { name: 'Stored Procedures', icon: <FaDatabase color="#007ACC" /> },
                { name: 'Query Optimization', icon: <MdQueryStats color="#339933" /> },
                { name: 'EF Migrations', icon: <FaServer color="#512BD4" /> }
            ]
        },
        {
            category: 'Architecture', items: [
                { name: 'OOP', icon: <FaCode color="#F7DF1E" /> },
                { name: 'SOLID', icon: <TbLayersIntersect color="#0052CC" /> },
                { name: 'Clean Architecture', icon: <FaLayerGroup color="#61DAFB" /> },
                { name: 'Design Patterns', icon: <FaCode color="#339933" /> },
                { name: 'Repository Pattern', icon: <FaServer color="#F05032" /> }
            ]
        },
        {
            category: 'Tools', items: [
                { name: 'Git', icon: <FaGitAlt color="#F05032" /> },
                { name: 'GitHub', icon: <FaGithub className='GitHub' /> },
                { name: 'Postman', icon: <SiPostman color="#FF6C37" /> },
                { name: 'Swagger', icon: <SiSwagger color="#85EA2D" /> },
                { name: 'Visual Studio', icon: <TbBrandVisualStudio color="#5C2D91" /> }
            ]
        },
        {
            category: 'Frontend', items: [
                { name: 'Angular (Basic)', icon: <FaAngular color="#DD0031" /> },
                { name: 'HTML', icon: <FaHtml5 color="#E34F26" /> },
                { name: 'CSS', icon: <FaCss3Alt color="#1572B6" /> },
                { name: 'JavaScript', icon: <IoLogoJavascript color="#F7DF1E" /> },
                { name: 'Bootstrap', icon: <FaBootstrap color="#7952B3" /> },
                { name: 'Tailwind CSS', icon: <SiTailwindcss color="#06B6D4" /> }
            ]
        },
        {
            category: 'CS Fundamentals', items: [
                { name: 'Data Structures', icon: <TbBinaryTree color="#FF6C37" /> },
                { name: 'Algorithms', icon: <FaCode color="#0052CC" /> }
            ]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="section-title"
                    >
                        My <span className="highlight">Skills</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="section-subtitle"
                    >
                        The main technologies, frameworks, and architecture principles I use to build scalable backend systems.
                    </motion.p>
                </div>

                <div className="skills-container">
                    {skills.map((skillGroup, idx) => (
                        <motion.div
                            key={skillGroup.category}
                            className="skill-category"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                        >
                            <h3 className="category-title">{skillGroup.category}</h3>
                            <div className="skills-grid">
                                {skillGroup.items.map((skill) => (
                                    <div key={skill.name} className="skill-card glass">
                                        <div className="skill-icon">
                                            {skill.icon}
                                        </div>
                                        <span className="skill-name">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
