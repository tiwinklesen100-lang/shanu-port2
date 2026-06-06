import React from 'react';
import { Shield, Sparkles, Video, Calendar, ArrowRight, Activity } from 'lucide-react';

const Services = () => {
  const servicesData = [
    {
      id: 1,
      title: 'Brand Sponsorships',
      icon: <Shield size={26} color="var(--neon-green)" />,
      color: 'green',
      tag: 'Tier 1 Collaborations',
      description: 'Prime product integrations, decal branding on bikes, and active feature mentions in high-retention vlogs and track day videos.',
      deliverables: ['Custom vlog integration', 'Bike/gear logo placement', 'Dedicated story sequences']
    },
    {
      id: 2,
      title: 'Product Reviews & Ads',
      icon: <Sparkles size={26} color="var(--neon-cyan)" />,
      color: 'cyan',
      tag: 'Automotive & Gear',
      description: 'Authentic reviews of riding jackets, gloves, helmets, exhaust systems, exhaust note reveals, and tire performance metrics.',
      deliverables: ['Cinematic YouTube review', 'Insta Reels demonstration', 'High-quality photography pack']
    },
    {
      id: 3,
      title: 'Social Campaigns',
      icon: <Video size={26} color="var(--neon-green)" />,
      color: 'green',
      tag: 'Viral Reach',
      description: 'Engaging, custom-produced Instagram Reels and YouTube Shorts highlighting brand value while riding or doing stunt maneuvers.',
      deliverables: ['High-impact sound design', 'Custom color grading', 'Analytics performance report']
    },
    {
      id: 4,
      title: 'Stunt Shows & Events',
      icon: <Activity size={26} color="var(--neon-cyan)" />,
      color: 'cyan',
      tag: 'Live Engagements',
      description: 'Live precision stunt riding demonstrations, track day event hosting, meet-and-greets, and store launch guest appearances.',
      deliverables: ['Precision control stunt shows', 'Live fan Q&A hosting', 'Event promotional posts']
    },
    {
      id: 5,
      title: 'Precision Rider Coaching',
      icon: <Calendar size={26} color="var(--neon-green)" />,
      color: 'green',
      tag: 'Track & Safety Workshops',
      description: 'One-on-one sessions and workshops focusing on high-speed cornering, body dynamics, throttle control, and track safety protocols.',
      deliverables: ['1-on-1 track day guiding', 'Cornering lines analysis', 'Safety dynamics briefing']
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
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
      id="services"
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
        <h2 className="section-title">Brand <span>Promotions</span></h2>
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
        Collaborate with Shanu Rider to accelerate your brand's digital footprints and target highly active automotive and lifestyle consumers.
      </p>

      {/* Services Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
          width: '100%'
        }}
      >
        {servicesData.map((service) => {
          const isGreen = service.color === 'green';
          const accentColor = isGreen ? 'var(--neon-green)' : 'var(--neon-cyan)';
          
          return (
            <div
              key={service.id}
              className={`glass-card ${isGreen ? '' : 'cyan'}`}
              style={{
                padding: '30px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                height: '100%',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      background: isGreen ? 'rgba(57, 255, 20, 0.1)' : 'rgba(0, 240, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {service.icon}
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: accentColor,
                      border: `1px solid ${accentColor}`,
                      borderRadius: '12px',
                      padding: '2px 10px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}
                  >
                    {service.tag}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    margin: 0
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '5px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                    Standard Deliverables:
                  </span>
                  {service.deliverables.map((item, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: accentColor }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <button
                onClick={scrollToContact}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  cursor: 'pointer',
                  width: 'fit-content',
                  marginTop: '15px',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = accentColor; e.currentTarget.style.transform = 'translateX(5px)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                Book Collaboration <ArrowRight size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
