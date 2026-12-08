import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import VideoModal from './VideoModal';
import { categoriesData, projectsData } from '../data/portfolioData';
import { useMediaQuery } from '../lib/device';

// Cards enter in reading order after a filter change; no reshuffling.
const gridMotion = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const cardMotion = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
};

const Portfolio = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const ar = i18n.language === 'ar';
  const compact = useMediaQuery('(max-width: 600px)');
  const [activeFilter, setActiveFilter] = useState('Selected Works');
  const [expanded, setExpanded] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState({ id: null, isVertical: false });

  const projects = projectsData;
  // Only offer filters that have work behind them.
  const categories = categoriesData.filter(c => c.id === 'Selected Works' || projects.some(p => p.categoryId === c.id));
  const activeColor = categories.find(c => c.id === activeFilter)?.color || 'var(--color-accent)';

  const filteredProjects = activeFilter === 'Selected Works'
    ? projects
    : projects.filter(p => p.categoryId === activeFilter);
  const limit = compact ? 8 : 12;
  const visibleProjects = expanded ? filteredProjects : filteredProjects.slice(0, limit);

  const openProject = project => {
    if (project.youtubeId) {
      setCurrentVideo({ id: project.youtubeId, isVertical: project.isVertical, titleKey: project.titleKey, descKey: project.descKey });
      setVideoModalOpen(true);
    } else if (project.categoryId === 'Brand Identity') {
      navigate('/brand-gallery');
    }
  };

  return (
    <section className="section portfolio-section">
      <div className="container">
        <motion.h2
          className="portfolio-title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {t('portfolio.title1', 'Our ')}<span className="portfolio-title__accent" style={{ color: activeColor }}>{t('portfolio.title2', 'Work')}</span>
        </motion.h2>

        <div className="portfolio-filters" role="group" aria-label={ar ? 'تصفية الأعمال' : 'Filter work'}>
          {categories.map(cat => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                className="portfolio-filter"
                onClick={e => {
                  setActiveFilter(cat.id); setExpanded(false);
                  e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
                }}
              >
                {active && <motion.span layoutId="portfolio-pill" className="portfolio-filter__pill" transition={{ type: 'spring', stiffness: 420, damping: 38 }} />}
                <span className="portfolio-filter__label">{t(cat.labelKey)}</span>
              </button>
            );
          })}
        </div>

        <motion.div key={activeFilter} className="portfolio-grid" initial="hidden" animate="show" variants={gridMotion}>
          {visibleProjects.map(project => (
            <motion.button
              type="button"
              key={project.id}
              className="portfolio-card"
              variants={cardMotion}
              onClick={() => openProject(project)}
            >
              <span className="portfolio-card__media">
                <img src={project.img} alt="" loading="lazy" decoding="async" />
                {project.youtubeId && <span className="portfolio-card__play" aria-hidden="true"><Play size={18} fill="currentColor" /></span>}
              </span>
              <span className="portfolio-card__text">
                <span className="portfolio-card__cat">{t(project.catLabelKey)}</span>
                <span className="portfolio-card__title">{t(project.titleKey)}</span>
              </span>
            </motion.button>
          ))}
        </motion.div>

        {filteredProjects.length > visibleProjects.length && (
          <div className="portfolio-more">
            <button type="button" className="ui-button" onClick={() => setExpanded(true)}>
              {ar ? `عرض المزيد (${filteredProjects.length - visibleProjects.length})` : `Show more (${filteredProjects.length - visibleProjects.length})`}
            </button>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <p className="portfolio-empty">{t('portfolio.empty', 'More projects coming soon...')}</p>
        )}
      </div>

      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
        youtubeId={currentVideo.id}
        isVertical={currentVideo.isVertical}
        titleKey={currentVideo.titleKey}
        descKey={currentVideo.descKey}
      />
    </section>
  );
};

export default Portfolio;
