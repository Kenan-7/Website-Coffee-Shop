import React from 'react';
import { motion } from 'framer-motion';
import { FaCoffee, FaHeart, FaArrowUp, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="footer-section">
            <motion.div
              className="footer-logo"
              whileHover={{ scale: 1.05 }}
            >
              <FaCoffee className="logo-icon" />
              <span>Kenan Coffee Shop</span>
            </motion.div>
            <p>
              Creating moments of joy, one cup at a time. 
              Join us in our passion for exceptional coffee and warm community.
            </p>
            <div className="social-links">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="social-link"
                aria-label="Facebook"
              >
                <FaFacebook />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="social-link"
                aria-label="Instagram"
              >
                <FaInstagram />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="social-link"
                aria-label="X (Twitter)"
              >
                <FaTwitter />
              </motion.a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul>
              <li>Coffee & Beverages</li>
              <li>Fresh Pastries</li>
              <li>Catering</li>
              <li>Events & Parties</li>
              <li>Gift Cards</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📍 123 Coffee Street, Downtown City</p>
              <p>📞 +1 (999) 999-9999</p>
              <p>✉️ kenan@gmail.com</p>
              <p>🕒 Mon-Fri: 7AM-8PM, Sat-Sun: 8AM-9PM</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="footer-bottom-content">
            <p>
              © 2024 Kenan Coffee Shop. Made with <FaHeart className="heart-icon" /> for coffee lovers everywhere.
            </p>
            <motion.button
              className="scroll-to-top"
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaArrowUp />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer; 