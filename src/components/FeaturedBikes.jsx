import React from 'react';
import { Bike } from 'lucide-react';

const FeaturedBikes = () => {
  const bikes = [
    { id: 1, name: 'Jawa 42 Bobber', description: 'Classic retro cruiser with a thumping engine.', icon: <Bike size={48} color='var(--neon-cyan)' /> },
    { id: 2, name: 'Royal Enfield Bullet', description: 'Iconic Indian roadster, timeless design.', icon: <Bike size={48} color='var(--neon-green)' /> },
  ];

  return (
    <section id="featured-bikes" style={{
      padding: '80px 20px',
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      textAlign: 'center',
    }}>
      <div className="section-title-container">
        <h2 className="section-title cyan">Featured <span>Bikes</span></h2>
      </div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
        marginTop: '40px',
      }}>
        {bikes.map(bike => (
          <div key={bike.id} className="glass-card cyan" style={{
            padding: '30px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            height: '300px',
          }}>
            {bike.icon}
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.4rem',
              color: 'var(--neon-cyan)',
              margin: 0,
            }}>{bike.name}</h3>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '0.9rem',
              margin: 0,
            }}>{bike.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedBikes;
