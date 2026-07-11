import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import animalsData from '../data/animals.json';
import './Home.css';

export default function Home() {
  const categories = [
    { id: 'land', name: 'Land Animals', desc: 'Explore the terrestrial giants', icon: '🐾' },
    { id: 'water', name: 'Water Animals', desc: 'Dive into the deep blue', icon: '🌊' },
    { id: 'air', name: 'Flying Animals', desc: 'Discover rulers of the sky', icon: '🦅' },
    { id: 'amphibious', name: 'Amphibious', desc: 'Masters of both worlds', icon: '🐸' }
  ];

  // Rotate featured animals
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const featuredAnimals = animalsData.slice(0, 4); // Just pick first 4 for demo

  useEffect(() => {
    const timer = setInterval(() => {
      setFeaturedIndex((prev) => (prev + 1) % featuredAnimals.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredAnimals.length]);

  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <section className="hero-section">
        <div className="container">
          <motion.h1 
            className="hero-title"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Discover the<br/>
            <span className="text-highlight">Animal Kingdom</span>
          </motion.h1>
          <motion.p 
            className="hero-subtitle"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            An interactive encyclopedia exploring the world's most fascinating creatures across land, sea, and air.
          </motion.p>
        </div>
      </section>

      <section className="categories-section container">
        <h2 className="section-heading">Habitats</h2>
        <div className="categories-grid">
          {categories.map((cat, index) => (
            <Link to={`/category/${cat.id}`} key={cat.id}>
              <motion.div 
                className={`category-tile category-${cat.id}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,255,255,0.2)' }}
              >
                <span className="category-icon">{cat.icon}</span>
                <h3>{cat.name}</h3>
                <p>{cat.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section container">
        <h2 className="section-heading">Featured Animal</h2>
        <div className="featured-container">
          {featuredAnimals.map((animal, index) => (
            index === featuredIndex && (
              <motion.div 
                key={animal.id}
                className="featured-animal"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8 }}
              >
                <div className="featured-content">
                  <div className="featured-badge">Featured</div>
                  <h3>{animal.name}</h3>
                  <p className="featured-sc-name">{animal.scientificName}</p>
                  <p className="featured-desc">{animal.funFacts[0]}</p>
                  <Link to={`/animals?id=${animal.id}`} className="btn-primary">View Profile</Link>
                </div>
                <div className="featured-image-wrapper">
                  <div className={`featured-image-placeholder category-${animal.category}`}>
                    {animal.name[0]}
                  </div>
                </div>
              </motion.div>
            )
          ))}
        </div>
      </section>
    </motion.div>
  );
}
