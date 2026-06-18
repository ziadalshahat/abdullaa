import React from 'react';
import { motion } from 'framer-motion';
import { MdApi, MdOutlineStorage, MdOutlineLayers, MdMenuBook } from 'react-icons/md';
import '../styles/Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'RESTful API Development',
      description: 'Building secure, high-performance, and scalable web APIs using ASP.NET Core, C#, and JWT authentication.',
      icon: <MdApi />
    },
    {
      id: 2,
      title: 'Database Schema & Query Tuning',
      description: 'Designing optimized relational databases, writing stored procedures, and fine-tuning SQL queries for peak performance.',
      icon: <MdOutlineStorage />
    },
    {
      id: 3,
      title: 'Software Architecture & SOLID',
      description: 'Applying OOP, SOLID principles, Clean Architecture, and enterprise design patterns for highly maintainable codebases.',
      icon: <MdOutlineLayers />
    },
    {
      id: 4,
      title: 'API Docs & Thorough Testing',
      description: 'Creating comprehensive API documentation using Swagger & Scalar/OpenAPI, and testing endpoints extensively via Postman.',
      icon: <MdMenuBook />
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Services
        </motion.h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass service-card"
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;
