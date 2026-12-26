/* مشهد «النظام البصري» لشعار سَمْت: في غرفة «يُعرَف» وفي صفحة سَمْت. يمر على الطبقات مرة واحدة ثم يترك التحكم للزائر */
(() => {
  const vs = document.querySelector('.vs'); if (!vs) return;
  const btns = [...vs.querySelectorAll('.vs__nav button')], art = vs.querySelector('.vs__art'), again = vs.querySelector('.vs__again');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers = [];
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  const set = (s) => { vs.removeAttribute('data-s'); void vs.offsetWidth; if (s) vs.dataset.s = s; btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === s))); };
  const tour = () => { stop(); let at = 5600; btns.forEach((b) => { timers.push(setTimeout(() => set(b.dataset.k), at)); at += 3400; }); timers.push(setTimeout(() => set(''), at)); };
  btns.forEach((b) => b.addEventListener('click', () => { stop(); set(vs.dataset.s === b.dataset.k ? '' : b.dataset.k); }));
  if (calm) { again.hidden = true; return; }
  again.addEventListener('click', () => { set(''); vs.classList.add('is-reset'); void vs.offsetWidth; vs.classList.remove('is-reset'); art.scrollIntoView({ block: 'center', behavior: 'smooth' }); tour(); });
  /* الحركة تنتظر حتى يظهر الشعار على الشاشة */
  vs.classList.add('is-wait');
  const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); vs.classList.remove('is-wait'); tour(); } }, { threshold: .3 });
  io.observe(art);
  /* مع النزول تتباعد القطع حول المركز، ومع الرجوع تتجمع */
  let tick = 0;
  const onScroll = () => { tick = 0; const r = art.getBoundingClientRect(); if (!r.height) return; const p = Math.min(1, Math.max(0, (innerHeight * .1 - r.top) / r.height)); art.style.setProperty('--e', (p * p * .6).toFixed(3)); };
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(onScroll); }, { passive: true });
})();
