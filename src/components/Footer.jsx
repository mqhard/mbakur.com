import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail } from 'lucide-react';

const InstagramIcon = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const EMAIL = 'art@mbakur.com';
// Only accounts with a real address are listed; add others here when they exist.
const SOCIAL = [{ label: 'Instagram', handle: '@mbakur', href: 'https://instagram.com/mbakur', Icon: InstagramIcon }];

const Footer = () => {
  const { t, i18n } = useTranslation();
  const ar = i18n.language === 'ar';
  const plain = key => t(key).replace(/ـ/g, '');
  const pages = [
    ['/', ar ? 'الرئيسية' : 'Home'],
    ['/expertise', ar ? 'الخبرات' : 'Expertise'],
    ['/brand-gallery', ar ? 'الهويات' : 'Brands'],
    ['/creative-direction', ar ? 'الإدارة الإبداعية' : 'Creative direction'],
    ['/legacy', ar ? 'الأعمال' : 'Projects'],
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{plain('hero.title1')} <span>{plain('hero.title2')}</span></p>
          <p className="site-footer__tagline">{t('footer.desc')}</p>
        </div>

        <nav className="site-footer__col" aria-label={ar ? 'روابط التذييل' : 'Footer links'}>
          <h2 className="site-footer__heading">{ar ? 'الصفحات' : 'Pages'}</h2>
          <ul className="site-footer__list">
            {pages.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
          </ul>
        </nav>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">{ar ? 'تواصل' : 'Contact'}</h2>
          <ul className="site-footer__list">
            <li><a href={`mailto:${EMAIL}`}><Mail size={18} aria-hidden="true" /><span dir="ltr">{EMAIL}</span></a></li>
            {SOCIAL.map(({ label, handle, href, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} ${handle}`}><Icon size={18} /><span dir="ltr">{handle}</span></a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} {ar ? 'محمد بكر. جميع الحقوق محفوظة.' : 'Mohammed Bakur. All rights reserved.'}</p>
        <p>Designed by <span>Visual Craftsmanship</span></p>
      </div>
    </footer>
  );
};

export default Footer;
