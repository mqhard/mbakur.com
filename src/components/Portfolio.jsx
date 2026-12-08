import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import VideoModal from './VideoModal';
import { categoriesData, projectsData } from '../data/portfolioData';
import { useMediaQuery } from '../lib/device';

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
          {t('portfolio.title1', 'Our ')}<span style={{ color: activeColor }}>{t('portfolio.title2', 'Work')}</span>
        </motion.h2>

        <div className="portfolio-filters" role="group" aria-label={ar ? 'تصفية الأعمال' : 'Filter work'}>
          {categories.map(cat => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeFilter === cat.id}
              className="portfolio-filter"
              style={{ '--chip-color': cat.color }}
              onClick={() => { setActiveFilter(cat.id); setExpanded(false); }}
            >
              {t(cat.labelKey)}
            </button>
          ))}
        </div>

        <motion.div layout className="portfolio-grid">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map(project => (
              <motion.button
                type="button"
                layout
                key={project.id}
                className="portfolio-card"
                onClick={() => openProject(project)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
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
          </AnimatePresence>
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
