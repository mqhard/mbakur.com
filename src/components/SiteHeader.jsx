import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, Sparkles, Palette, Clapperboard, FolderOpen, User } from 'lucide-react';
import { supabase } from '../lib/supabase';

const isActive = (to, pathname) => to === '/' ? pathname === '/'
  : pathname === to || pathname.startsWith(`${to}/`) || (to === '/brand-gallery' && pathname.startsWith('/brand-project/'));

export default function SiteHeader({ onLogin }) {
  const { i18n, t } = useTranslation();
  const { pathname } = useLocation();
  const [signedIn, setSignedIn] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 8);
  useEffect(() => {
    let live = true;
    supabase.auth.getSession().then(({ data }) => { if (live) setSignedIn(!!data.session); });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setSignedIn(!!session));
    return () => { live = false; data.subscription.unsubscribe(); };
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const ar = i18n.language === 'ar';
  const home = pathname === '/';
  // Brand-only name: strip decorative tatweel used by the Arabic hero strings.
  const name = <>{t('hero.title1').replace(/ـ/g, '')} <span>{t('hero.title2').replace(/ـ/g, '')}</span></>;
  const links = [
    ['/expertise', ar ? 'الخبرات' : 'Expertise', Sparkles, ar ? 'الخبرات' : 'Expertise'],
    ['/brand-gallery', ar ? 'الهويات' : 'Brands', Palette, ar ? 'الهويات' : 'Brands'],
    ['/creative-direction', ar ? 'الإدارة الإبداعية' : 'Creative direction', Clapperboard, ar ? 'الإبداع' : 'Creative'],
    ['/legacy', ar ? 'الأعمال' : 'Projects', FolderOpen, ar ? 'الأعمال' : 'Projects'],
  ];
  const current = to => isActive(to, pathname) ? 'page' : undefined;
  return (
    <>
      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="site-header__row">
          {home
            ? <h1 className="site-header__brand">{name}</h1>
            : <Link className="site-header__brand" to="/">{name}</Link>}
          <nav className="site-header__desktop" aria-label={ar ? 'التنقل الرئيسي' : 'Main navigation'}>
            {links.map(([to, label]) => <Link key={to} to={to} aria-current={current(to)}>{label}</Link>)}
          </nav>
          <div className="site-header__actions">
            <button className="ui-button ui-button--quiet site-header__language" lang={ar ? 'en' : 'ar'} onClick={() => i18n.changeLanguage(ar ? 'en' : 'ar')}>{ar ? 'English' : 'عربي'}</button>
            {signedIn ? <Link className="ui-icon-button" to="/dashboard" aria-label={ar ? 'حسابي' : 'My account'}><User size={20} /></Link> : <button className="ui-icon-button" onClick={onLogin} aria-label={ar ? 'تسجيل الدخول' : 'Sign in'}><User size={20} /></button>}
          </div>
        </div>
      </header>
      <nav className="bottom-nav" aria-label={ar ? 'التنقل السفلي' : 'Bottom navigation'}>
        {[['/', null, Home, ar ? 'الرئيسية' : 'Home'], ...links].map(([to, , Icon, short]) => (
          <Link key={to} to={to} aria-current={current(to)}><Icon size={22} aria-hidden="true" /><span>{short}</span></Link>
        ))}
      </nav>
    </>
  );
}
