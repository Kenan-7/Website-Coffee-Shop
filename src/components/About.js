import React from 'react';
import { motion } from 'framer-motion';
import { FaCoffee, FaHeart, FaLeaf, FaUsers } from 'react-icons/fa';
import './About.css';

const About = () => {
  const features = [
    {
      icon: <FaCoffee />,
      title: "Artisanal Coffee",
      description: "Carefully selected beans from the finest regions, roasted to perfection for the ultimate coffee experience."
    },
    {
      icon: <FaHeart />,
      title: "Made with Love",
      description: "Every cup is crafted with passion and attention to detail, ensuring a memorable experience every time."
    },
    {
      icon: <FaLeaf />,
      title: "Sustainable",
      description: "We source our ingredients responsibly and maintain eco-friendly practices throughout our operations."
    },
    {
      icon: <FaUsers />,
      title: "Community",
      description: "A welcoming space where friends gather, ideas flow, and connections are made over great coffee."
    }
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Our Story</h2>
          <p>Discover the passion behind every cup</p>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>Brewing Excellence Since 2010</h3>
            <p>
              Kenan Coffee Shop began as a small dream in a cozy corner of the city. What started 
              as a simple passion for perfect coffee has grown into a beloved community hub 
              where people come together to share stories, ideas, and of course, exceptional coffee.
            </p>
            <p>
              We believe that great coffee is more than just a beverage—it's an experience. 
              From the moment our beans are carefully selected to the final pour, every step 
              is crafted with precision and care. Our baristas are not just coffee makers; 
              they're artists who understand the science and soul of coffee.
            </p>
            <motion.button
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const contactSection = document.querySelector('#contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Visit Us Today
            </motion.button>
          </motion.div>

          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="image-container">
              <div className="coffee-beans">
                <div className="bean"></div>
                <div className="bean"></div>
                <div className="bean"></div>
                <div className="bean"></div>
                <div className="bean"></div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="features-grid"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h4>{feature.title}</h4>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About; 