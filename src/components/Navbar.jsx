import React, { useState, useEffect } from 'react';
import { Menu, X, Flame } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section on scroll
      const sections = ['home', 'about', 'skills', 'services', 'garage', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Services', id: 'services' },
    { name: 'Garage', id: 'garage' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '90%',
        maxWidth: '1200px',
        height: '70px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 30px',
        borderRadius: '16px',
        background: scrolled ? 'rgba(10, 12, 16, 0.8)' : 'rgba(10, 12, 16, 0.4)',
        backdropFilter: 'blur(12px)',
        border: scrolled ? '1px solid rgba(57, 255, 20, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)',
        boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 10px rgba(57, 255, 20, 0.1)' : 'none',
        transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)'
      }}
    >
      {/* Brand Logo */}
      <div 
        onClick={() => handleNavClick('home')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          fontFamily: 'var(--font-heading)',
          fontSize: '1.5rem',
          fontWeight: 900,
          letterSpacing: '1px',
          textTransform: 'uppercase'
        }}
      >
        <Flame size={28} color="var(--neon-green)" style={{ filter: 'drop-shadow(0 0 5px var(--neon-green))' }} />
        <span>SHANU<span style={{ color: 'var(--neon-green)', textShadow: '0 0 10px var(--neon-green)' }}>.</span>RIDER</span>
      </div>

      {/* Desktop Navigation Links */}
      <div 
        style={{
          display: 'none',
          alignItems: 'center',
          gap: '30px'
        }}
        className="desktop-menu"
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              style={{
                background: 'none',
                border: 'none',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                padding: '8px 0'
              }}
            >
              {link.name}
              {/* Animated Underline */}
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: isActive ? '100%' : '0%',
                  height: '2px',
                  background: 'var(--neon-green)',
                  boxShadow: '0 0 8px var(--neon-green)',
                  transition: 'width 0.3s ease'
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Action CTA Button */}
      <button 
        onClick={() => handleNavClick('contact')}
        className="neon-btn header-cta"
        style={{
          display: 'none',
          padding: '8px 20px',
          fontSize: '0.8rem',
        }}
      >
        Collab
      </button>

      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          display: 'block'
        }}
        className="mobile-toggle"
      >
        {isOpen ? <X size={26} color="var(--neon-green)" /> : <Menu size={26} />}
      </button>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '80px',
            left: 0,
            width: '100%',
            background: 'rgba(10, 12, 16, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: '16px',
            border: '1px solid rgba(57, 255, 20, 0.3)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8)',
            padding: '20px 0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '15px',
            zIndex: 99
          }}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: isActive ? 'var(--neon-green)' : 'var(--text-primary)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1.5px',
                  cursor: 'pointer',
                  padding: '10px 0',
                  width: '100%',
                  textAlign: 'center',
                  transition: 'all 0.3s ease'
                }}
              >
                {link.name}
              </button>
            );
          })}
          <button 
            onClick={() => handleNavClick('contact')}
            className="neon-btn"
            style={{
              padding: '10px 30px',
              fontSize: '0.9rem',
              marginTop: '10px'
            }}
          >
            Get In Touch
          </button>
        </div>
      )}

      {/* Inline styles for media queries */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-menu {
            display: flex !important;
          }
          .header-cta {
            display: block !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
