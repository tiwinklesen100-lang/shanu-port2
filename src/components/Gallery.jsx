import React, { useState } from 'react';
import { Camera, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';

// Import the copied assets
import shanu1 from '../assets/shanu-1.jpg';
import shanu2 from '../assets/shanu-2.jpg';
import shanu3 from '../assets/shanu-3.jpg';
import shanu4 from '../assets/shanu-4.jpg';
import shanu5 from '../assets/shanu-5.jpg';

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryItems = [
    {
      id: 1,
      image: shanu1,
      tag: 'Elegance & Culture',
      caption: 'Life balance: Traditional attire, representing elegance and rich roots.'
    },
    {
      id: 2,
      image: shanu2,
      tag: 'Expeditions',
      caption: 'Exploring historical landmarks and cultural wonders across the country.'
    },
    {
      id: 3,
      image: shanu3,
      tag: 'Rider Lifestyle',
      caption: 'Behind the helmet: Preparing for the next track day and ride gear setups.'
    },
    {
      id: 4,
      image: shanu4,
      tag: 'Travel Vlogs',
      caption: 'Reaching new heights and beautiful lookouts on high-altitude road trips.'
    },
    {
      id: 5,
      image: shanu5,
      tag: 'Vibe & Style',
      caption: 'Celebrating milestones and community rider events in style.'
    }
  ];

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  return (
    <section
      id="gallery"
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
        <h2 className="section-title cyan">Moments & <span>Highlights</span></h2>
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
        A glimpse into the life of Shanu. From traditional styling and spiritual expeditions to rider checkpoints and casual lifestyle vlogs.
      </p>

      {/* Grid Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
          width: '100%'
        }}
      >
        {galleryItems.map((item, index) => (
          <div
            key={item.id}
            onClick={() => openLightbox(index)}
            className="glass-card cyan"
            style={{
              cursor: 'pointer',
              borderRadius: '16px',
              overflow: 'hidden',
              height: '420px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {/* Image Container with scale hover */}
            <div
              style={{
                width: '100%',
                height: '320px',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <img
                src={item.image}
                alt={item.tag}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.6s cubic-bezier(0.165, 0.84, 0.44, 1)'
                }}
                className="gallery-img"
              />

              {/* Hover Overlay */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(to top, rgba(10, 12, 16, 0.8) 0%, transparent 60%)',
                  opacity: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                className="gallery-overlay"
              >
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '50%',
                    background: 'var(--neon-cyan)',
                    boxShadow: '0 0 15px var(--neon-cyan)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transform: 'scale(0.8)',
                    transition: 'transform 0.3s ease',
                    color: 'var(--bg-darkest)'
                  }}
                  className="gallery-icon"
                >
                  <ZoomIn size={24} />
                </div>
              </div>

              {/* Tag Badges */}
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  background: 'rgba(5, 6, 8, 0.75)',
                  border: '1px solid rgba(0, 240, 255, 0.4)',
                  borderRadius: '20px',
                  padding: '4px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--neon-cyan)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                }}
              >
                <Camera size={12} />
                <span>{item.tag}</span>
              </div>
            </div>

            {/* Caption Area */}
            <div
              style={{
                padding: '16px',
                background: 'rgba(16, 18, 27, 0.9)',
                flexGrow: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}
            >
              <p
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.5',
                  margin: 0,
                  textAlign: 'left'
                }}
              >
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          onClick={closeLightbox}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(5, 6, 8, 0.95)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            animation: 'fadeIn 0.3s ease-out',
            backdropFilter: 'blur(10px)'
          }}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--neon-cyan)'; e.currentTarget.style.borderColor = 'var(--neon-cyan)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            <X size={24} />
          </button>

          {/* Prev button */}
          <button
            onClick={prevImage}
            style={{
              position: 'absolute',
              left: '20px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              zIndex: 1001,
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--neon-cyan)'; e.currentTarget.style.borderColor = 'var(--neon-cyan)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            <ChevronLeft size={24} />
          </button>

          {/* Image Containment */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: '90%',
              maxHeight: '80vh',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '15px'
            }}
          >
            <img
              src={galleryItems[lightboxIndex].image}
              alt="Lightbox"
              style={{
                maxWidth: '100%',
                maxHeight: '75vh',
                objectFit: 'contain',
                borderRadius: '12px',
                border: '2px solid var(--neon-cyan)',
                boxShadow: '0 0 30px rgba(0, 240, 255, 0.3)',
                animation: 'scaleIn 0.3s ease-out'
              }}
            />
            <div
              style={{
                color: 'var(--text-primary)',
                background: 'rgba(10, 12, 16, 0.8)',
                padding: '10px 20px',
                borderRadius: '20px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                fontSize: '0.95rem',
                textAlign: 'center',
                maxWidth: '500px'
              }}
            >
              <strong style={{ color: 'var(--neon-cyan)', fontFamily: 'var(--font-heading)', marginRight: '8px' }}>
                {galleryItems[lightboxIndex].tag}:
              </strong>
              {galleryItems[lightboxIndex].caption}
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={nextImage}
            style={{
              position: 'absolute',
              right: '20px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '50%',
              width: '44px',
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              zIndex: 1001,
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--neon-cyan)'; e.currentTarget.style.borderColor = 'var(--neon-cyan)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      {/* Interactive Hover Styling */}
      <style>{`
        .glass-card.cyan:hover .gallery-img {
          transform: scale(1.08);
        }
        .glass-card.cyan:hover .gallery-overlay {
          opacity: 1 !important;
        }
        .glass-card.cyan:hover .gallery-icon {
          transform: scale(1) !important;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
