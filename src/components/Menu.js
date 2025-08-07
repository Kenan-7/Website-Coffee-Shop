import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCoffee, FaStar } from 'react-icons/fa';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All' },
    { id: 'coffee', name: 'Coffee' },
    { id: 'tea', name: 'Tea' },
    { id: 'pastries', name: 'Pastries' },
    { id: 'snacks', name: 'Snacks' }
  ];

  const menuItems = [
    {
      id: 1,
      name: "Espresso",
      category: "coffee",
      price: "$3.50",
      description: "Rich and bold single shot of espresso",
      rating: 4.8,
      popular: true
    },
    {
      id: 2,
      name: "Cappuccino",
      category: "coffee",
      price: "$4.50",
      description: "Perfect blend of espresso, steamed milk, and foam",
      rating: 4.9,
      popular: true
    },
    {
      id: 3,
      name: "Latte",
      category: "coffee",
      price: "$4.00",
      description: "Smooth espresso with steamed milk",
      rating: 4.7,
      popular: false
    },
    {
      id: 4,
      name: "Americano",
      category: "coffee",
      price: "$3.00",
      description: "Espresso with hot water for a milder taste",
      rating: 4.6,
      popular: false
    },
    {
      id: 5,
      name: "Green Tea",
      category: "tea",
      price: "$3.50",
      description: "Refreshing and healthy green tea",
      rating: 4.5,
      popular: false
    },
    {
      id: 6,
      name: "Chai Latte",
      category: "tea",
      price: "$4.00",
      description: "Spiced tea with steamed milk",
      rating: 4.8,
      popular: true
    },
    {
      id: 7,
      name: "Croissant",
      category: "pastries",
      price: "$3.50",
      description: "Buttery and flaky French croissant",
      rating: 4.9,
      popular: true
    },
    {
      id: 8,
      name: "Blueberry Muffin",
      category: "pastries",
      price: "$3.00",
      description: "Fresh baked muffin with real blueberries",
      rating: 4.7,
      popular: false
    },
    {
      id: 9,
      name: "Avocado Toast",
      category: "snacks",
      price: "$8.50",
      description: "Sourdough toast with fresh avocado and herbs",
      rating: 4.8,
      popular: true
    },
    {
      id: 10,
      name: "Granola Bowl",
      category: "snacks",
      price: "$7.00",
      description: "House-made granola with fresh fruits",
      rating: 4.6,
      popular: false
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="menu section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2>Our Menu</h2>
          <p>Discover our carefully crafted selection of beverages and treats</p>
        </motion.div>

        <motion.div
          className="category-filters"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="menu-grid"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              className={`menu-item ${item.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {item.popular && (
                <div className="popular-badge">
                  <FaStar />
                  Popular
                </div>
              )}
              
              <div className="menu-item-header">
                <h3>{item.name}</h3>
                <span className="price">{item.price}</span>
              </div>
              
              <p className="description">{item.description}</p>
              
              <div className="menu-item-footer">
                <div className="rating">
                  <FaStar />
                  <span>{item.rating}</span>
                </div>
                <motion.button
                  className="order-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Order Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="menu-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Hungry for more?</h3>
          <p>Visit us to explore our full menu and seasonal specials</p>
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
            <FaCoffee />
            Visit Us
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Menu; 