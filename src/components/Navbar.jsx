import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Leaf } from 'lucide-react';
import animalsData from '../data/animals.json';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const searchResults = searchQuery
    ? animalsData.filter(animal => 
        animal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        animal.class.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container container">
        <Link to="/" className="brand">
          <Leaf className="brand-icon" />
          <span>Animal Kingdom</span>
        </Link>

        <div className="search-container">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              placeholder="Search animals by name or class..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          <AnimatePresence>
            {searchQuery && (
              <motion.div 
                className="search-dropdown"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                {searchResults.length > 0 ? (
                  searchResults.map(animal => (
                    <div 
                      key={animal.id} 
                      className="search-result-item"
                      onClick={() => {
                        navigate(`/animals?id=${animal.id}`);
                        setSearchQuery('');
                      }}
                    >
                      <div className="search-result-info">
                        <span className="search-result-name">{animal.name}</span>
                        <span className="search-result-class">{animal.class}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="search-no-results">No animals found</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="nav-links desktop-only">
          <Link to="/">Home</Link>
          <Link to="/animals">All Animals</Link>
          <Link to="/about">About</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/animals" onClick={() => setIsMobileMenuOpen(false)}>All Animals</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
