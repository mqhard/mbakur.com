import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail } from 'lucide-react';

const icon = children => ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const EMAIL = 'art@mbakur.com';
const WhatsAppIcon = icon(<><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></>);
const WHATSAPP = { href: 'https://wa.me/966578077563', label: '+966 57 807 7563' };
const SOCIAL = [
  { label: 'Instagram', href: 'https://www.instagram.com/mbakur.co', Icon: icon(<><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>) },
  { label: 'YouTube', href: 'https://www.youtube.com/@mbakur-co', Icon: icon(<><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></>) },
  { label: 'X', href: 'https://x.com/mbakurco', Icon: icon(<><path d="M4 4l11.7 16H20L8.3 4z" /><path d="M4 20l6.8-6.8M13.2 10.8L20 4" /></>) },
  { label: 'Threads', href: 'https://www.threads.com/@mbakur.co', Icon: icon(<path d="M18.5 7.5C17.3 4.6 15 3 12 3 7 3 4 6.6 4 12s3 9 8 9c4 0 7-2.4 7-6 0-3-2.3-4.8-5.5-4.8-2.6 0-4.5 1.4-4.5 3.3 0 1.7 1.4 2.8 3.2 2.8 2.7 0 4.3-2 4.3-5.6l-.1-1.7" />) },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1DoEQcdAQu/', Icon: icon(<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />) },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammed-bakur-082773331', Icon: icon(<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>) },
];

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
            <li><a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${WHATSAPP.label}`}><WhatsAppIcon size={18} /><span dir="ltr">{WHATSAPP.label}</span></a></li>
          </ul>
        </div>

        <div className="site-footer__social">
          <h2 className="site-footer__heading">{ar ? 'تابعني' : 'Follow me'}</h2>
          <ul className="site-footer__icons">
            {SOCIAL.map(({ label, href, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon size={20} /></a></li>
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
