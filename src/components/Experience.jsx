import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Experience
        </motion.h2>
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="glass experience-card"
        >
          <h3>Backend Developer</h3>
          <p className="company">Pharmacy Management System (Project)</p>
          <p className="duration">May 2026 – June 2026</p>
          <ul className="responsibilities">
            <li>Designed and developed RESTful APIs for pharmacy inventory, sales, supplier, and customer management.</li>
            <li>Implemented secure JWT-based authentication and role-based authorization for system endpoints.</li>
            <li>Applied OOP, SOLID principles, and Clean Architecture to enhance system scalability, testability, and code maintainability.</li>
            <li>Documented, validated, and tested APIs using Scalar/OpenAPI and Postman.</li>
            <li><strong>Technologies:</strong> ASP.NET Core, C#, SQL Server, Entity Framework Core, REST API, JWT, Clean Architecture, Scalar/OpenAPI.</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
};
export default Experience;
