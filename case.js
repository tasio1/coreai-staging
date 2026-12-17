/* CoreAI case-study pages: nav state, reveal-on-scroll, year. No dependencies. */
(() => {
  'use strict';
  const doc = document.documentElement;
  doc.classList.add('js');
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('is-solid', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Theme of the section under the nav (matches the home page behaviour)
  const secs = Array.from(document.querySelectorAll('main > section'));
  const probe = () => {
    const y = 30;
    let t = 'light';
    for (const s of secs) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) t = s.dataset.theme || 'light'; }
    if (nav.dataset.theme !== t) nav.dataset.theme = t;
  };
  addEventListener('scroll', probe, { passive: true });
  probe();

  const els = Array.from(document.querySelectorAll('.mask, .reveal, .fig'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: .15, rootMargin: '0px 0px -6% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
