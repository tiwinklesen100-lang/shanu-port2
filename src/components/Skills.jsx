import React, { useState } from 'react';
import { Flame, Zap, Award, Settings, ShieldAlert } from 'lucide-react';
import { Youtube } from './BrandIcons';

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const skillsData = [
    {
      id: 1,
      name: 'Stunt Riding',
      level: 95,
      icon: <Flame size={24} color="var(--neon-green)" />,
      color: 'green',
      description: 'Expertise in high-angle wheelies, stoppies, drifts, and precision control. Performs live at auto shows and custom stunt sequences.',
      details: 'Active stunt platforms include modified KTM RC 390 and Duke 200 with custom dual-caliper handbrake setups and crash cages. Certified stunts performed in secure, controlled zones.'
    },
    {
      id: 2,
      name: 'High-Speed Cornering',
      level: 90,
      icon: <Zap size={24} color="var(--neon-cyan)" />,
      color: 'cyan',
      description: 'Advanced knee-dragging lines, apex hunting, and weight transition management under racetrack conditions.',
      details: 'Regular track practice at Kari Motor Speedway and MMRT. Highly experienced with superbike electronics, slick tires, suspension rebound adjustments, and lean angle optimization.'
    },
    {
      id: 3,
      name: 'Cinematic Moto-Vlogging',
      level: 92,
      icon: <Youtube size={24} color="var(--neon-green)" />,
      color: 'green',
      description: 'Storytelling from the rider saddle. Multi-camera helmet rigs, exhaust capture, and high-retention reel pacing.',
      details: 'Uses GoPro Hero 12 Black (chin + chest mounts), Insta360 X4 for 360-degree third-person chase angles, and customized wind-muffled exhaust mics. Edited in Premiere Pro.'
    },
    {
      id: 4,
      name: 'Machine Setup & Tuning',
      level: 85,
      icon: <Settings size={24} color="var(--neon-cyan)" />,
      color: 'cyan',
      description: 'Practical knowledge of motorcycle mechanics, chain maintenance, tire pressure scaling, and custom electronics setups.',
      details: 'Hands-on setup for stunt cages, exhaust swaps, gear ratio changes (larger rear sprockets for stunt torque), and ECU flashing basics.'
    },
    {
      id: 5,
      name: 'Brand Campaign Strategy',
      level: 94,
      icon: <Award size={24} color="var(--neon-green)" />,
      color: 'green',
      description: 'Seamless product integrations, high-engagement Instagram reels, and custom sponsor promotion campaigns.',
      details: 'Achieved an average conversion/engagement rate of 12% on gear review Reels. Specializes in integrating helmets, rider jackets, and oils naturally during vlogs.'
    }
  ];

  return (
    <section
      id="skills"
      style={{
        padding: '80px 20px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto'
      }}
    >
      {/* Title */}
      <div className="section-title-container">
        <h2 className="section-title">Riding <span>Arsenal</span></h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '30px',
          alignItems: 'start'
        }}
        className="skills-layout"
      >
        {/* Skills Bars Area */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px'
          }}
        >
          {skillsData.map((skill) => {
            const isGreen = skill.color === 'green';
            const accentColor = isGreen ? 'var(--neon-green)' : 'var(--neon-cyan)';
            const isHighlighted = selectedSkill?.id === skill.id;

            return (
              <div
                key={skill.id}
                onClick={() => setSelectedSkill(isHighlighted ? null : skill)}
                className={`glass-card ${isGreen ? '' : 'cyan'}`}
                style={{
                  padding: '24px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  borderLeft: isHighlighted ? `6px solid ${accentColor}` : '1px solid var(--border-neon)',
                  boxShadow: isHighlighted ? `0 0 20px rgba(57, 255, 20, 0.15)` : '',
                  transform: isHighlighted ? 'translateY(-2px)' : 'none'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: isGreen ? 'rgba(57, 255, 20, 0.1)' : 'rgba(0, 240, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {skill.icon}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        fontWeight: 800,
                        color: 'var(--text-primary)'
                      }}
                    >
                      {skill.name}
                    </h3>
                  </div>

                  {/* Level percentage */}
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 800,
                      color: accentColor,
                      fontSize: '1.25rem',
                      textShadow: `0 0 5px ${accentColor}`
                    }}
                  >
                    {skill.level}%
                  </span>
                </div>

                {/* Progress bar line */}
                <div
                  style={{
                    width: '100%',
                    height: '8px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    position: 'relative',
                    marginBottom: '10px'
                  }}
                >
                  <div
                    style={{
                      width: `${skill.level}%`,
                      height: '100%',
                      background: `linear-gradient(90deg, ${accentColor}, rgba(255, 255, 255, 0.4))`,
                      boxShadow: `0 0 8px ${accentColor}`,
                      borderRadius: '4px',
                      transition: 'width 1.5s cubic-bezier(0.1, 0.8, 0.2, 1)'
                    }}
                  />
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  {skill.description}
                </p>

                {/* Click to expand prompt */}
                <div 
                  style={{ 
                    marginTop: '10px', 
                    fontSize: '0.75rem', 
                    color: isHighlighted ? accentColor : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}
                >
                  <span>{isHighlighted ? '▲ Click to hide details' : '▼ Click to view gear & track details'}</span>
                </div>
                
                {/* Expandable specs panel */}
                {isHighlighted && (
                  <div
                    style={{
                      marginTop: '15px',
                      padding: '16px',
                      background: 'rgba(5, 6, 8, 0.6)',
                      borderRadius: '8px',
                      borderLeft: `2px solid ${accentColor}`,
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      lineHeight: '1.6',
                      animation: 'slide-down 0.3s ease-out'
                    }}
                  >
                    <strong>Setup / Details:</strong> {skill.details}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .skills-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
