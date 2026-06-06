import React, { useState, useEffect } from 'react';
import { Shield, Zap, Flame, Award } from 'lucide-react';

const Garage = () => {
  const [activeBike, setActiveBike] = useState(0);
  const [animate, setAnimate] = useState(false);

  const bikesData = [
    {
      id: 0,
      name: 'KTM RC 390',
      nickname: 'The Orange Beast',
      type: 'Stunts & Track Training',
      displacement: '373 cc',
      power: '43.5 HP',
      torque: '37 Nm',
      topSpeed: 175,
      weight: '172 kg',
      accentColor: '#ff6600',
      description: 'Her primary platform for precision stunt riding and gymkhana tracks. Ultra-responsive lightweight chassis modified with custom crash bars, secondary rear stunt handbrakes, and a larger rear sprocket for high low-end torque.',
      features: ['Dual caliper rear brake', 'Slipper clutch', 'Custom stunt cage', 'WP suspension tuning']
    },
    {
      id: 1,
      name: 'Kawasaki Ninja ZX-10R',
      nickname: 'The Green Bullet',
      type: 'High-Speed Track Superbike',
      displacement: '998 cc',
      power: '203 HP',
      torque: '115 Nm',
      topSpeed: 299,
      weight: '207 kg',
      accentColor: '#39ff14',
      description: 'Shanu\'s apex-carving weapon. Pure racing DNA used for track days at MMRT and Kari Motor Speedway. Ridden at high-speed corners and knee-down drills with top-tier slick tires and performance mapping.',
      features: ['Quick Shifter (up & down)', 'Ohlins steering damper', 'Launch control mode', 'Brembo M50 brakes']
    },
    {
      id: 2,
      name: 'BMW R 1250 GS Adventure',
      nickname: 'The Globe Trotter',
      type: 'Cross-Border Touring & Offroad',
      displacement: '1254 cc',
      power: '136 HP',
      torque: '143 Nm',
      topSpeed: 200,
      weight: '268 kg',
      accentColor: '#00f0ff',
      description: 'Her heavy expedition tourer. Driven across national highways, mountain passes in Ladakh, and offroad trail routes. Outfitted with heavy-duty panniers, satellite navigation, and auxiliary high-beam LEDs for cross-country vlogs.',
      features: ['BMW ShiftCam engine', 'Electronic suspension (D-ESA)', 'Custom metal panniers', 'Dynamic traction control']
    }
  ];

  useEffect(() => {
    // Reset and trigger animation loop when switching bikes
    setAnimate(false);
    const timer = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(timer);
  }, [activeBike]);

  const bike = bikesData[activeBike];

  // SVG Gauge Dial details
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  // Semicircular stroke calculations
  const maxDialVal = 350; // top speed cap
  const targetOffset = animate ? circumference - (bike.topSpeed / maxDialVal) * circumference : circumference;

  return (
    <section
      id="garage"
      style={{
        padding: '80px 20px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto'
      }}
    >
      <div className="section-title-container">
        <h2 className="section-title">The Active <span>Garage</span></h2>
      </div>

      <p
        style={{
          color: 'var(--text-secondary)',
          fontSize: '1.1rem',
          maxWidth: '600px',
          margin: '-30px auto 50px auto',
          textAlign: 'center'
        }}
      >
        Meet Shanu's fleet. Each machine is hand-selected and custom-tuned to power specific stunt displays, track speed races, and long-range vlogging.
      </p>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '40px'
        }}
      >
        {bikesData.map((b) => {
          const isActive = b.id === activeBike;
          return (
            <button
              key={b.id}
              onClick={() => setActiveBike(b.id)}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.95rem',
                fontWeight: 800,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                padding: '12px 28px',
                background: isActive ? 'rgba(57, 255, 20, 0.1)' : 'rgba(255,255,255,0.02)',
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                border: '2px solid',
                borderColor: isActive ? bike.accentColor : 'rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1)',
                boxShadow: isActive ? `0 0 15px ${bike.accentColor}30` : 'none'
              }}
            >
              {b.name}
            </button>
          );
        })}
      </div>

      {/* Main Container Card */}
      <div
        className="glass-card"
        style={{
          padding: '40px',
          border: `1px solid ${bike.accentColor}33`,
          background: 'rgba(12, 14, 20, 0.8)',
          boxShadow: `0 15px 40px rgba(0,0,0,0.5), 0 0 20px ${bike.accentColor}10`
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '40px',
            alignItems: 'center'
          }}
          className="garage-grid"
        >
          {/* Details Column */}
          <div style={{ textAlign: 'left' }}>
            <span
              style={{
                fontSize: '0.8rem',
                fontFamily: 'var(--font-heading)',
                fontWeight: 900,
                color: bike.accentColor,
                textTransform: 'uppercase',
                letterSpacing: '2px',
                display: 'block',
                marginBottom: '8px'
              }}
            >
              {bike.nickname}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.2rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
                lineHeight: '1.2',
                marginBottom: '4px'
              }}
            >
              {bike.name}
            </h3>
            <div
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-muted)',
                marginBottom: '20px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              Role: <span style={{ color: 'var(--text-primary)' }}>{bike.type}</span>
            </div>

            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                marginBottom: '24px'
              }}
            >
              {bike.description}
            </p>

            {/* Custom Features lists */}
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', marginBottom: '10px' }}>
                Performance Upgrades & Mods:
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {bike.features.map((feat, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <Shield size={14} style={{ color: bike.accentColor }} />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dials Dashboard Column */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '30px'
            }}
          >
            {/* Speed Dial SVG */}
            <div style={{ position: 'relative', width: '180px', height: '180px' }}>
              {/* SVG circular track */}
              <svg width="180" height="180" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
                {/* Background Track */}
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="transparent"
                  stroke="rgba(255, 255, 255, 0.05)"
                  strokeWidth="8"
                />
                {/* Accent Fill Line */}
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="transparent"
                  stroke={bike.accentColor}
                  strokeWidth="8"
                  strokeDasharray={circumference}
                  strokeDashoffset={targetOffset}
                  strokeLinecap="round"
                  style={{
                    transition: 'stroke-dashoffset 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)',
                    filter: `drop-shadow(0 0 6px ${bike.accentColor}aa)`
                  }}
                />
              </svg>

              {/* Centered Values HUD */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Top Speed</span>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2rem',
                    fontWeight: 900,
                    color: 'var(--text-primary)',
                    lineHeight: '1'
                  }}
                >
                  {animate ? bike.topSpeed : 0}
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: bike.accentColor }}>KM/H</span>
              </div>
            </div>

            {/* Minor HUD indicators grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                width: '100%',
                maxWidth: '320px'
              }}
            >
              <div
                style={{
                  background: 'rgba(5, 6, 8, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '10px',
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Power</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                  {bike.power}
                </div>
              </div>
              <div
                style={{
                  background: 'rgba(5, 6, 8, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '10px',
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Torque</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                  {bike.torque}
                </div>
              </div>
              <div
                style={{
                  background: 'rgba(5, 6, 8, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '10px',
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Displacement</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                  {bike.displacement}
                </div>
              </div>
              <div
                style={{
                  background: 'rgba(5, 6, 8, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '10px',
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Weight</div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '4px' }}>
                  {bike.weight}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .garage-grid {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Garage;
