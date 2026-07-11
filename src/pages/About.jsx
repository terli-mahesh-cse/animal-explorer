import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Info } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <motion.div 
      className="page-container about-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="container">
        <motion.div 
          className="about-content"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="about-header">
            <Info className="about-icon" size={48} />
            <h1 className="about-title">About This Project</h1>
          </div>
          
          <div className="about-body">
            <p className="lead-text">
              The Animal Kingdom Explorer is a modern, interactive encyclopedia 
              showcasing the incredible diversity of life on Earth.
            </p>
            
            <div className="tech-stack-section">
              <h2>Tech Stack</h2>
              <ul className="tech-list">
                <li><strong>React & Vite:</strong> For a lightning-fast development experience and optimized production build.</li>
                <li><strong>Framer Motion:</strong> Powering the seamless page transitions and intricate component animations.</li>
                <li><strong>React Router:</strong> Handling client-side routing for instantaneous navigation.</li>
                <li><strong>Plain CSS:</strong> Crafted with a bespoke, nature-inspired dark theme without relying on generic frameworks.</li>
              </ul>
            </div>

            <div className="media-instructions">
              <h2>Media Integration Guide</h2>
              <p>To populate this application with actual media, please place your files in the following structure within the <code>public</code> directory:</p>
              
              <div className="code-block">
                <pre>
{`public/
  assets/
    images/
      [animal-id].jpg
    videos/
      [animal-id].mp4`}
                </pre>
              </div>
              
              <p>For example, the African Elephant needs <code>/assets/images/african-elephant.jpg</code> and <code>/assets/videos/african-elephant.mp4</code>. If a video is missing, the application will gracefully fallback to the image.</p>
            </div>
            
            <div className="about-footer">
              <a href="#" className="footer-link"><Code size={20}/> View Source</a>
              <a href="#" className="footer-link"><Globe size={20}/> Live Demo</a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
