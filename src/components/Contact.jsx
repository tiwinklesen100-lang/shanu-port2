import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle } from 'lucide-react';
import { Instagram, Youtube } from './BrandIcons';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    brand: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build mailto URL with form data
    const subject = encodeURIComponent(`New proposal from ${formState.name}`);
    const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\nBrand: ${formState.brand}\nMessage: ${formState.message}`);
    window.location.href = `mailto:tiwinklesen0123@gmail.com?subject=${subject}&body=${body}`;
    // Show temporary success UI
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', brand: '', message: '' });
    }, 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      style={{
        padding: '80px 20px 100px 20px',
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto'
      }}
    >
      <div className="section-title-container">
        <h2 className="section-title">Let's <span>Collaborate</span></h2>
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
        Ready to scale your next campaign or coordinate a stunt display show? Fill out the proposal form, or connect directly via phone and email.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '40px',
          alignItems: 'start'
        }}
        className="contact-grid"
      >
        {/* Left Side: Contact Direct Info */}
        <div
          style={{
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '30px'
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.6rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
                marginBottom: '15px'
              }}
            >
              Direct Pitch
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>
              For immediate sponsorships, endorsements, or custom racing bookings, drop a line directly. Our booking manager responds within 24 hours.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Phone */}


            {/* Email */}
            <a
              href="mailto:tiwinklesen0123@gmail.com"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '16px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--neon-cyan)'; e.currentTarget.style.boxShadow = '0 0 10px rgba(0,240,255,0.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(0, 240, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Mail size={20} color="var(--neon-cyan)" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Email Address</span>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>tiwinklesen0123@gmail.com</span>
              </div>
            </a>
          </div>

          {/* Social Channels */}
          <div>
            <h4
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '15px',
                fontWeight: 700
              }}
            >
              Social Networks
            </h4>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                href="https://www.instagram.com/wild_ride_shanu?igsh=cmQ5Y3ZwMmQycWpp"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--neon-green)'; e.currentTarget.style.color = 'var(--neon-green)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                                <Instagram size={20} />
                <span className="neon-text-cyan" style={{marginLeft:'6px',fontSize:'0.9rem'}}>wild_ride_shanu</span>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--neon-cyan)'; e.currentTarget.style.color = 'var(--neon-cyan)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div
          className="glass-card"
          style={{
            padding: '30px 40px',
            background: 'rgba(12, 14, 20, 0.8)',
            border: '1px solid rgba(57, 255, 20, 0.2)'
          }}
        >
          {submitted ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '15px',
                height: '350px',
                textAlign: 'center',
                animation: 'scaleIn 0.3s ease-out'
              }}
            >
              <CheckCircle size={56} color="var(--neon-green)" style={{ filter: 'drop-shadow(0 0 10px var(--neon-green))' }} />
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 800 }}>Proposal Received!</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '300px' }}>
                Thank you for reaching out. Shanu's booking manager has been notified and will review your proposal details.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.4rem',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                  marginBottom: '5px',
                  textAlign: 'left'
                }}
              >
                Campaign Pitch
              </h3>

              {/* Name Input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  Your Name / Contact Person
                </label>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. John Doe"
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(5, 6, 8, 0.6)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    transition: 'all 0.3s'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'var(--neon-green)'; e.target.style.boxShadow = '0 0 10px rgba(57,255,20,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {/* Email Input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g. sponsor@brand.com"
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(5, 6, 8, 0.6)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    transition: 'all 0.3s'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'var(--neon-green)'; e.target.style.boxShadow = '0 0 10px rgba(57,255,20,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {/* Brand name */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  Brand / Company
                </label>
                <input
                  type="text"
                  name="brand"
                  value={formState.brand}
                  onChange={handleInputChange}
                  placeholder="e.g. Helmets Ltd"
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(5, 6, 8, 0.6)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    transition: 'all 0.3s'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'var(--neon-green)'; e.target.style.boxShadow = '0 0 10px rgba(57,255,20,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left' }}>
                <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase' }}>
                  Project Details
                </label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us about the stunt show, sponsor package or travel vlog timeline..."
                  style={{
                    padding: '12px 16px',
                    background: 'rgba(5, 6, 8, 0.6)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '8px',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-body)',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'all 0.3s'
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'var(--neon-green)'; e.target.style.boxShadow = '0 0 10px rgba(57,255,20,0.1)'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
                />
              </div>

              {/* Submit btn */}
              <button
                type="submit"
                className="neon-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  width: '100%',
                  marginTop: '10px'
                }}
              >
                Send Proposal <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (min-width: 900px) {
          .contact-grid {
            grid-template-columns: 0.9fr 1.1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
