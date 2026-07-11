import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, PlayCircle, MapPin, Leaf, Clock, Ruler } from 'lucide-react';
import './AnimalProfile.css';

export default function AnimalProfile({ animal, onClose }) {
  // Prevent scrolling on body when overlay is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  const badgeClass = `badge-${animal.conservationStatusCode.toLowerCase()}`;

  return (
    <motion.div 
      className="profile-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="profile-backdrop" onClick={onClose} />
      
      <motion.div 
        layoutId={`card-container-${animal.id}`}
        className="profile-container"
      >
        <button className="profile-close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="profile-media-section">
          {/* Video element with fallback to image */}
          <motion.div layoutId={`card-image-${animal.id}`} className="profile-media-wrapper">
            <video 
              className="profile-video"
              autoPlay 
              muted 
              loop 
              playsInline
              poster={animal.imageUrl} // Fallback to image if video isn't there
              onError={(e) => {
                // If video fails, it just uses the poster. We can hide the video element or show the placeholder.
                e.target.style.display = 'none';
              }}
            >
              <source src={animal.videoUrl} type="video/mp4" />
            </video>
            {/* Dark gradient overlay for text readability */}
            <div className="profile-media-gradient" />
          </motion.div>
          
          <div className="profile-header-content">
            <motion.div layoutId={`card-content-${animal.id}`} className="profile-title-group">
              <div className="category-badge category-badge-lg">{animal.category}</div>
              <h2 className="profile-title">{animal.name}</h2>
              <p className="profile-sc-name">{animal.scientificName}</p>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="profile-info-panel"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
        >
          <div className="profile-stats-grid">
            <div className="stat-card">
              <MapPin className="stat-icon" />
              <div className="stat-details">
                <span className="stat-label">Habitat</span>
                <span className="stat-value">{animal.habitat}</span>
              </div>
            </div>
            <div className="stat-card">
              <Leaf className="stat-icon" />
              <div className="stat-details">
                <span className="stat-label">Diet</span>
                <span className="stat-value">{animal.diet}</span>
              </div>
            </div>
            <div className="stat-card">
              <Clock className="stat-icon" />
              <div className="stat-details">
                <span className="stat-label">Lifespan</span>
                <span className="stat-value">{animal.lifespan}</span>
              </div>
            </div>
            <div className="stat-card">
              <Ruler className="stat-icon" />
              <div className="stat-details">
                <span className="stat-label">Size</span>
                <span className="stat-value">{animal.size}</span>
              </div>
            </div>
          </div>

          <div className="profile-section">
            <h3 className="section-title">Conservation Status</h3>
            <div className={`status-badge-lg ${badgeClass}`}>
              {animal.conservationStatus}
            </div>
          </div>

          <div className="profile-section">
            <h3 className="section-title">Fun Facts</h3>
            <ul className="fun-facts-list">
              {animal.funFacts.map((fact, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <PlayCircle className="bullet-icon" size={16} />
                  <span>{fact}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
