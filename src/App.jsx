import React from 'react';
import BackgroundEffect from './components/BackgroundEffect';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Skills from './components/Skills';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Garage from './components/Garage';
import FeaturedBikes from './components/FeaturedBikes';


import './App.css';

function App() {
  return (
    <div className="app-container">
      {/* Heavy Animation Particle Background */}
      <BackgroundEffect />

      {/* Floating Glass Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      <hr className="section-divider" />

      {/* About & Numerical Stats */}
      <Stats />

      <hr className="section-divider-cyan" />

      {/* Skills Inventory */}
      <Skills />

      <hr className="section-divider" />

      {/* Lifestyle Gallery Showcase of uploaded photos */}
      <Gallery />

      <hr className="section-divider-cyan" />

      {/* Brand Collabs & Services */}
      <Services />
      <FeaturedBikes />

      <hr className="section-divider" />

      {/* Bike Fleet Specs & Gauges Selector */}
      <Garage />

      <hr className="section-divider-cyan" />

      {/* Contact Direct & Pitch Proposals */}
      <Contact />

      {/* Premium Carbon Footer */}
      <footer className="footer">
        <div>
          © {new Date().getFullYear()} SHANU RIDER. ALL RIGHTS RESERVED.
        </div>
        <div style={{ fontSize: '0.7rem', marginTop: '6px', color: 'rgba(255, 255, 255, 0.2)' }}>
          CRAFTED WITH HIGH VELOCITY ACCURACY.
        </div>
      </footer>
    </div>
  );
}

export default App;
