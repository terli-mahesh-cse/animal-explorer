import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import './AnimalCard.css';

export default function AnimalCard({ animal, onClick }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // Simulate network delay for shimmer effect
  useEffect(() => {
    const timer = setTimeout(() => {
      // In a real app, image onLoad would handle this
      setImageLoaded(true);
    }, 800 + Math.random() * 1000);
    return () => clearTimeout(timer);
  }, []);

  const badgeClass = `badge-${animal.conservationStatusCode.toLowerCase()}`;

  return (
    <motion.div 
      layoutId={`card-container-${animal.id}`}
      className="animal-card"
      onClick={() => onClick(animal)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-image-container">
        {!imageLoaded && <div className="skeleton card-skeleton" />}
        
        {/* Placeholder image logic, since actual media isn't fetched */}
        <motion.div 
          layoutId={`card-image-${animal.id}`}
          className={`card-image-placeholder category-${animal.category}`}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        >
          {/* Replace this with actual img tag when assets are ready */}
          <span className="placeholder-text">{animal.name[0]}</span>
        </motion.div>
        
        <div className="card-category-badge category-badge">
          {animal.category}
        </div>
      </div>
      
      <motion.div layoutId={`card-content-${animal.id}`} className="card-content">
        <h3 className="card-title">{animal.name}</h3>
        <p className="card-sc-name">{animal.scientificName}</p>
        
        <div className="card-meta">
          <span className="meta-item">{animal.class}</span>
          <span className="meta-dot">•</span>
          <span className={`status-badge ${badgeClass}`}>{animal.conservationStatus}</span>
        </div>
        
        <div className="card-action">
          <Info size={16} />
          <span>View Profile</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
