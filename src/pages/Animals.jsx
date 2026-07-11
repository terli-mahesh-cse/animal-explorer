import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import animalsData from '../data/animals.json';
import AnimalCard from '../components/AnimalCard';
import AnimalProfile from '../components/AnimalProfile';
import './Animals.css';

export default function Animals() {
  const [searchParams] = useSearchParams();
  const highlightedId = searchParams.get('id');
  
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterClass, setFilterClass] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  // If a specific ID is passed in the URL (e.g. from Search), open it
  useEffect(() => {
    if (highlightedId) {
      const animal = animalsData.find(a => a.id === highlightedId);
      if (animal) {
        setSelectedAnimal(animal);
      }
    }
  }, [highlightedId]);

  const filteredAnimals = animalsData.filter(animal => {
    if (filterCategory !== 'all' && animal.category !== filterCategory) return false;
    if (filterClass !== 'all' && animal.class !== filterClass) return false;
    if (filterStatus !== 'all' && animal.conservationStatusCode !== filterStatus) return false;
    return true;
  });

  const categories = ['all', 'land', 'water', 'air', 'amphibious'];
  const classes = ['all', 'mammal', 'bird', 'reptile', 'amphibian', 'fish', 'insect', 'invertebrate'];
  const statuses = [
    { code: 'all', label: 'All Statuses' },
    { code: 'LC', label: 'Least Concern' },
    { code: 'NT', label: 'Near Threatened' },
    { code: 'VU', label: 'Vulnerable' },
    { code: 'EN', label: 'Endangered' },
    { code: 'CR', label: 'Critically Endangered' }
  ];

  return (
    <motion.div 
      className="page-container animals-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">All Animals</h1>
          <p className="page-subtitle">Browse and filter through our extensive catalog of species.</p>
        </header>

        <div className="filters-container">
          <div className="filter-group">
            <label>Category</label>
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              {categories.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Class</label>
            <select value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
              {classes.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label>Conservation Status</label>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              {statuses.map(s => <option key={s.code} value={s.code}>{s.label}</option>)}
            </select>
          </div>
        </div>

        <LayoutGroup>
          <motion.div layout className="animals-grid">
            <AnimatePresence>
              {filteredAnimals.map(animal => (
                <AnimalCard 
                  key={animal.id} 
                  animal={animal} 
                  onClick={setSelectedAnimal} 
                />
              ))}
            </AnimatePresence>
            
            {filteredAnimals.length === 0 && (
              <div className="no-results">
                <h3>No animals found</h3>
                <p>Try adjusting your filters.</p>
              </div>
            )}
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
