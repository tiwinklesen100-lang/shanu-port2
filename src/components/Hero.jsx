import React from 'react';
import { Compass, Zap, Play, ArrowUpRight } from 'lucide-react';
import { Instagram, Youtube } from './BrandIcons';
import heroImg from '../assets/shanu-hero.png';

const Hero = () => {
  const handleScrollTo = (id) => {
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
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 20px 60px 20px',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden'
      }}
    >
      {/* Decorative Grid Backdrop */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'radial-gradient(rgba(57, 255, 20, 0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
          zIndex: -1,
          opacity: 0.7
        }}
      />

      <div
        style={{
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '40px',
          alignItems: 'center'
        }}
        className="hero-container"
      >
        {/* Left Side: Content */}
        <div
          style={{
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          }}
          className="hero-text-content"
        >
          {/* Welcome Tag */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(57, 255, 20, 0.1)',
              border: '1px solid rgba(57, 255, 20, 0.3)',
              borderRadius: '20px',
              padding: '6px 16px',
              width: 'fit-content',
              fontSize: '0.85rem',
              fontWeight: 600,
              fontFamily: 'var(--font-heading)',
              color: 'var(--neon-green)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              boxShadow: '0 0 10px rgba(57, 255, 20, 0.05)'
            }}
          >
            <Zap size={14} />
            <span>Official Moto Portfolio</span>
          </div>

          {/* Main Headline */}
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '4.5rem',
              fontWeight: 900,
              lineHeight: '1.05',
              textTransform: 'uppercase',
              letterSpacing: '-1px',
              margin: 0
            }}
            className="hero-headline"
          >
            <span style={{ display: 'block', color: 'var(--text-primary)' }}>SHANU</span>
            <span 
              style={{ 
                display: 'block', 
                color: 'var(--neon-green)', 
                textShadow: '0 0 15px rgba(57, 255, 20, 0.4)',
                animation: 'pulseGlow 4s infinite'
              }}
            >
              RIDER
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: '1.25rem',
              color: 'var(--text-secondary)',
              maxWidth: '520px',
              margin: 0
            }}
            className="hero-subtitle"
          >
            Pushing the limits of speed and control. Professional stunt rider, motovlogger, and influencer bridging high-octane engineering with global brand campaigns.
          </p>

          {/* CTA Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              marginTop: '10px'
            }}
          >
            <button 
              onClick={() => handleScrollTo('contact')}
              className="neon-btn"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              Let's Collaborate <ArrowUpRight size={18} />
            </button>
            <button 
              onClick={() => handleScrollTo('garage')}
              className="neon-btn cyan"
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              Explore Garage <Compass size={18} />
            </button>
          </div>

          {/* Social Quick Links */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              marginTop: '15px'
            }}
          >
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Follow the journey:
            </span>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  color: 'var(--text-secondary)',
                  transition: 'all 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  textDecoration: 'none',
                  fontSize: '0.9rem'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--neon-green)'; e.currentTarget.style.textShadow = '0 0 8px var(--neon-green)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.textShadow = 'none'; }}
              >
                <Instagram size={18} />
                <span>Instagram</span>
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer"
                style={{
                  color: 'var(--text-secondary)',
                  transition: 'all 0.3s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  textDecoration: 'none',
                  fontSize: '0.9rem'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--neon-cyan)'; e.currentTarget.style.textShadow = '0 0 8px var(--neon-cyan)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.textShadow = 'none'; }}
              >
                <Youtube size={18} />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Image and Floating Widgets */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            maxWidth: '500px',
            margin: '0 auto'
          }}
          className="hero-image-container"
        >
          {/* Neon Ring Background glow */}
          <div
            style={{
              position: 'absolute',
              width: '110%',
              height: '110%',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(57, 255, 20, 0.1) 0%, transparent 60%)',
              zIndex: -1,
              animation: 'float-delayed 8s ease-in-out infinite'
            }}
          />

          {/* Hero Image Container Frame */}
          <div
            style={{
              width: '100%',
              borderRadius: '24px',
              border: '2px solid rgba(57, 255, 20, 0.2)',
              overflow: 'hidden',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px rgba(57, 255, 20, 0.1)',
              background: 'var(--bg-card)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <img
              src={heroImg}
              alt="Shanu Motorcycle Rider"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                transition: 'transform 0.5s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />

            {/* Glowing HUD Lines */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: '1px solid rgba(0, 240, 255, 0.15)',
                pointerEvents: 'none',
                margin: '10px',
                width: 'calc(100% - 20px)',
                height: 'calc(100% - 20px)',
                borderRadius: '16px'
              }}
            />
          </div>

          {/* Floating Widget 1: Speed Stats */}
          <div
            className="glass-card"
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '-40px',
              padding: '12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              animation: 'float 5s ease-in-out infinite',
              zIndex: 2,
              borderLeft: '4px solid var(--neon-green)',
              borderRadius: '8px 16px 16px 8px'
            }}
          >
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Track Record</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 900, color: 'var(--text-primary)' }}>299</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--neon-green)', fontWeight: 600 }}>KM/H</span>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>0-100 in 2.8 secs</span>
          </div>

          {/* Floating Widget 2: Social Info */}
          <div
            className="glass-card cyan"
            style={{
              position: 'absolute',
              top: '40px',
              right: '-30px',
              padding: '12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              animation: 'float-delayed 6s ease-in-out infinite',
              zIndex: 2,
              borderLeft: '4px solid var(--neon-cyan)',
              borderRadius: '8px 16px 16px 8px'
            }}
          >
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Audience Reach</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 900, color: 'var(--text-primary)' }}>2.5M+</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--neon-cyan)', fontWeight: 600 }}>REACH</span>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>@shanu.rider</span>
          </div>

          {/* Floating Widget 3: Live Riding Status */}
          <div
            style={{
              position: 'absolute',
              top: '-20px',
              left: '20px',
              padding: '8px 16px',
              background: 'rgba(10, 12, 16, 0.85)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(57, 255, 20, 0.4)',
              borderRadius: '30px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 0 15px rgba(57, 255, 20, 0.2)',
              animation: 'float 7s ease-in-out infinite',
              zIndex: 2
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--neon-green)',
                boxShadow: '0 0 10px var(--neon-green)',
                display: 'inline-block'
              }}
            />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, fontFamily: 'var(--font-heading)', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              RIDE STATUS: ON THE EDGE
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr !important;
            text-align: center !important;
          }
          .hero-text-content {
            align-items: center !important;
            text-align: center !important;
          }
          .hero-text-content p {
            margin: 0 auto !important;
          }
          .hero-headline {
            font-size: 3.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .hero-headline {
            font-size: 2.8rem !important;
          }
          .hero-image-container {
            margin-top: 30px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
