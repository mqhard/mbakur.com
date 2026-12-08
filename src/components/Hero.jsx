import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { BOTTOM_BAR_QUERY, REDUCED_MOTION_QUERY, useMediaQuery } from '../lib/device';

const POSTER = '/hero-poster.jpg';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const isRTL = i18n.language === 'ar';
  const touch = useMediaQuery(BOTTOM_BAR_QUERY);
  const reduced = useMediaQuery(REDUCED_MOTION_QUERY);
  const [failed, setFailed] = useState(false);
  const video = useRef(null);
  const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData;
  const src = touch ? '/hero-mobile.mp4' : '/hero-desktop.mp4';
  const showVideo = !reduced && !saveData && !failed;

  useEffect(() => {
    // Autoplay can be refused (low power mode, browser policy); fall back to the poster.
    video.current?.play()?.catch(err => { if (err?.name !== 'AbortError') setFailed(true); });
  }, [src, showVideo]);

  return (
    <section className="hero-section" style={{ position: 'relative', overflow: 'hidden', backgroundImage: `url(${POSTER})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      {showVideo && (
        <video
          ref={video}
          key={src}
          src={src}
          poster={POSTER}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onError={() => setFailed(true)}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
        />
      )}

      {/* Top Gradient Overlay (for Logo/Language readability) */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '20vh',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      {/* Bottom Gradient Overlay (for text/buttons readability) */}
      <div
        style={{
          position: 'absolute',
          bottom: 0, left: 0, width: '100%', height: '40vh',
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1, height: '100%' }}>

        {/* Bottom: Subtitle & Buttons */}
        <div className="hero-content" style={{ position: 'absolute', bottom: '10vh', left: 0, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.5rem', zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <h2 style={{
              fontSize: isRTL ? 'clamp(1.2rem, 2.2vw, 1.8rem)' : 'clamp(1rem, 2vw, 1.5rem)',
              fontFamily: 'var(--font-secondary)',
              fontWeight: isRTL ? 700 : 400,
              color: 'var(--color-text)',
              margin: 0,
              letterSpacing: isRTL ? '0px' : '3px',
              textShadow: '0 2px 10px rgba(0,0,0,0.8)'
            }}>
              {t('hero.subtitle')}
            </h2>
          </motion.div>

          <motion.div className="hero-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}
          >
            <button
              className="ui-button ui-button--primary"
              style={{
                textShadow: 'none',
                fontSize: isRTL ? '1.1rem' : '1rem',
                minWidth: isRTL ? '280px' : 'auto',
                letterSpacing: isRTL ? '0px' : '2px',
                fontWeight: isRTL ? 800 : 600
              }}
              onClick={() => navigate('/creative-direction')}
            >
              {t('hero.btn_explore')}
            </button>
            <button
              className="ui-button ui-button--secondary"
              onClick={() => navigate('/legacy')}
              style={{
              fontFamily: 'var(--font-primary)', textTransform: 'uppercase',
              fontWeight: isRTL ? 800 : 600,
              fontSize: isRTL ? '1.1rem' : '1rem',
              letterSpacing: isRTL ? '0px' : '2px',
              borderBottom: '1px solid var(--color-accent-dark)',
              textShadow: '0 2px 5px rgba(0,0,0,0.5)',
              paddingBottom: '5px',
              cursor: 'pointer'
            }}>
              {t('hero.btn_work')}
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div className="hero-scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 1 }}
      >
        <ChevronDown size={32} color="var(--color-accent-dark)" style={{ animation: 'bounce 2s infinite' }} />
      </motion.div>
      <style>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
