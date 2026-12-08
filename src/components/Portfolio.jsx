import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import VideoModal from './VideoModal';
import { categoriesData, projectsData } from '../data/portfolioData';
import { useMediaQuery } from '../lib/device';

const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.18 } };

const Portfolio = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const ar = i18n.language === 'ar';
  const compact = useMediaQuery('(max-width: 600px)');
  const section = useRef(null);
  const [openCategory, setOpenCategory] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState({ id: null, isVertical: false });

  const projects = projectsData;
  const inCategory = id => id === 'Selected Works' ? projects : projects.filter(p => p.categoryId === id);
  // Only show categories that have work behind them.
  const categories = categoriesData.filter(c => inCategory(c.id).length > 0);
  const colorOf = id => categoriesData.find(c => c.id === id)?.color || 'var(--color-accent)';
  const nameOf = c => c.id === 'Selected Works' ? (ar ? 'كل الأعمال' : 'All work') : t(c.labelKey);
  const countLabel = n => ar ? `${n} ${n === 1 ? 'عمل' : n === 2 ? 'عملان' : n <= 10 ? 'أعمال' : 'عملًا'}` : `${n} ${n === 1 ? 'project' : 'projects'}`;

  const current = categories.find(c => c.id === openCategory);
  const list = current ? inCategory(current.id) : [];
  const limit = compact ? 8 : 12;
  const visibleProjects = expanded ? list : list.slice(0, limit);

  const show = id => {
    setOpenCategory(id);
    setExpanded(false);
    // Bring the section header into view when the switch happens below it.
    const top = section.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) section.current.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  const openProject = project => {
    if (project.youtubeId) {
      setCurrentVideo({ id: project.youtubeId, isVertical: project.isVertical, titleKey: project.titleKey, descKey: project.descKey });
      setVideoModalOpen(true);
    } else if (project.categoryId === 'Brand Identity') {
      navigate('/brand-gallery');
    }
  };

  return (
    <section ref={section} className="section portfolio-section" style={{ '--cat': current ? colorOf(current.id) : 'var(--color-magenta)' }}>
      <div className="container">
        <motion.h2
          className="portfolio-title"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {t('portfolio.title1', 'Our ')}<span className="portfolio-title__accent">{t('portfolio.title2', 'Work')}</span>
        </motion.h2>

        <AnimatePresence mode="wait" initial={false}>
          {!current ? (
            <motion.div key="tiles" className="portfolio-tiles" {...fade}>
              {categories.map(c => (
                <button
                  key={c.id}
                  type="button"
                  className={`portfolio-tile${c.id === 'Selected Works' ? ' portfolio-tile--all' : ''}`}
                  style={{ '--c': c.color }}
                  onClick={() => show(c.id)}
                >
                  <img src={inCategory(c.id)[0].img} alt="" loading="lazy" decoding="async" />
                  <span className="portfolio-tile__text">
                    <span className="portfolio-tile__name">{nameOf(c)}</span>
                    <span className="portfolio-tile__count">{countLabel(inCategory(c.id).length)}</span>
                  </span>
                </button>
              ))}
            </motion.div>
          ) : (
            <motion.div key={current.id} className="portfolio-category" {...fade}>
              <div className="portfolio-category__bar">
                <button type="button" className="ui-icon-button" onClick={() => show(null)} aria-label={ar ? 'رجوع إلى الأقسام' : 'Back to categories'}>
                  {ar ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
                </button>
                <h3 className="portfolio-category__name">{nameOf(current)}</h3>
                <span className="portfolio-category__count">{countLabel(list.length)}</span>
              </div>

              <div className="portfolio-grid">
                {visibleProjects.map(project => (
                  <button
                    type="button"
                    key={project.id}
                    className="portfolio-card"
                    style={{ '--c': colorOf(project.categoryId) }}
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
                  </button>
                ))}
              </div>

              {list.length > visibleProjects.length && (
                <div className="portfolio-more">
                  <button type="button" className="ui-button" onClick={() => setExpanded(true)}>
                    {ar ? `عرض المزيد (${list.length - visibleProjects.length})` : `Show more (${list.length - visibleProjects.length})`}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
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
