import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import animalsData from '../data/animals.json';
import AnimalCard from '../components/AnimalCard';
import AnimalProfile from '../components/AnimalProfile';
import './Category.css';

export default function Category() {
  const { categoryId } = useParams();
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const categoryMeta = {
    land: { title: 'Land Animals', desc: 'The terrestrial giants and tiny crawlers.', color: 'var(--land-color)', icon: '🐾' },
    water: { title: 'Water Animals', desc: 'The mysteries of the deep blue.', color: 'var(--water-color)', icon: '🌊' },
    air: { title: 'Flying Animals', desc: 'The rulers of the sky.', color: 'var(--air-color)', icon: '🦅' },
    amphibious: { title: 'Amphibious', desc: 'Masters of both land and water.', color: 'var(--amphibious-color)', icon: '🐸' }
  };

  if (!categoryMeta[categoryId]) {
    return <Navigate to="/animals" replace />;
  }

  const meta = categoryMeta[categoryId];
  const categoryAnimals = animalsData.filter(a => a.category === categoryId);

  return (
    <motion.div 
      className="page-container category-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className={`category-banner banner-${categoryId}`}
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container">
          <span className="banner-icon">{meta.icon}</span>
          <h1 className="banner-title">{meta.title}</h1>
          <p className="banner-desc">{meta.desc}</p>
        </div>
        <div className="banner-overlay"></div>
      </motion.div>

      <div className="container" style={{ marginTop: '3rem' }}>
        <LayoutGroup>
          <motion.div layout className="animals-grid">
            <AnimatePresence>
              {categoryAnimals.map(animal => (
                <AnimalCard 
                  key={animal.id} 
                  animal={animal} 
                  onClick={setSelectedAnimal} 
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {selectedAnimal && (
              <AnimalProfile 
                animal={selectedAnimal} 
                onClose={() => setSelectedAnimal(null)} 
              />
            )}
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </motion.div>
  );
}
