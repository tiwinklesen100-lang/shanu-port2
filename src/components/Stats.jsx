import React, { useState, useEffect } from 'react';
import { Eye, Award, Globe, Users } from 'lucide-react';

const Stats = () => {
  const statsData = [
    {
      id: 1,
      value: '2.5M+',
      targetNum: 2500000,
      label: 'Digital Reach',
      icon: <Users size={28} color="var(--neon-green)" />,
      color: 'green',
      subtext: 'Across Instagram & YouTube'
    },
    {
      id: 2,
      value: '150M+',
      targetNum: 150000000,
      label: 'Total Views',
      icon: <Eye size={28} color="var(--neon-cyan)" />,
      color: 'cyan',
      subtext: 'High-speed viral content'
    },
    {
      id: 3,
      value: '50+',
      targetNum: 50,
      label: 'Brand Collaborations',
      icon: <Award size={28} color="var(--neon-green)" />,
      color: 'green',
      subtext: 'Top tier auto & gear sponsors'
    },
    {
      id: 4,
      value: '12+',
      targetNum: 12,
      label: 'Countries Explored',
      icon: <Globe size={28} color="var(--neon-cyan)" />,
      color: 'cyan',
      subtext: 'Cross-border motovlog treks'
    }
  ];

  return (
    <section
      id="about"
      style={{
        padding: '80px 20px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto'
      }}
    >
      {/* Intro Context */}
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr', 
          gap: '40px',
          marginBottom: '60px',
          alignItems: 'center'
        }}
        className="about-grid"
      >
        <div style={{ textAlign: 'left' }}>
          <div className="section-title-container" style={{ textAlign: 'left', marginBottom: '20px' }}>
            <h2 className="section-title">Who is <span>Shanu?</span></h2>
          </div>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '20px' }}>
            Known on the tracks and social feeds as <strong>Shanu Rider</strong>, she is a trailblazing motorcycling force based in India. Shattering stereotypes, Shanu commands street engines with flawless precision, combining stunt choreographies with high-production motovlogging. 
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
            With an audience of millions who live for the thrill of the ride, she partners with top international automotive, protective gear, and lifestyle brands to engineer campaigns that drive massive action and digital engagement.
          </p>
        </div>
      </div>

      {/* Grid of Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '24px',
          width: '100%'
        }}
      >
        {statsData.map((stat) => (
          <div
            key={stat.id}
            className={`glass-card ${stat.color === 'cyan' ? 'cyan' : ''}`}
            style={{
              padding: '30px 20px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            {/* Animated Icon Container */}
            <div
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: stat.color === 'green' ? 'rgba(57, 255, 20, 0.1)' : 'rgba(0, 240, 255, 0.1)',
                border: stat.color === 'green' ? '1px solid rgba(57, 255, 20, 0.2)' : '1px solid rgba(0, 240, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: stat.color === 'green' ? '0 0 10px rgba(57, 255, 20, 0.1)' : '0 0 10px rgba(0, 240, 255, 0.1)'
              }}
            >
              {stat.icon}
            </div>

            {/* Stats Metric */}
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.5rem',
                fontWeight: 900,
                color: 'var(--text-primary)',
                margin: 0,
                letterSpacing: '-1px'
              }}
            >
              {stat.value}
            </h3>

            {/* Label */}
            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                color: stat.color === 'green' ? 'var(--neon-green)' : 'var(--neon-cyan)',
                letterSpacing: '1px'
              }}
            >
              {stat.label}
            </div>

            {/* Subtext */}
            <p
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                margin: 0
              }}
            >
              {stat.subtext}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (min-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Stats;
