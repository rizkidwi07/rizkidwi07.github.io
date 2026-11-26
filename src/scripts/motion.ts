const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
let io: IntersectionObserver | null = null;
let ticking = false;

function countUp(el: HTMLElement) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  const loc = document.documentElement.lang === 'id' ? 'id-ID' : 'en-US';
  const fmt = (n: number) => Math.round(n).toLocaleString(loc) + suffix;
  if (reduce()) { el.textContent = fmt(target); return; }
  const t0 = performance.now(), dur = 1300;
  const step = (now: number) => {
    const p = clamp((now - t0) / dur);
    el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initReveal() {
  io?.disconnect();
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((c) => {
    Array.from(c.children).forEach((ch, i) => (ch as HTMLElement).style.setProperty('--d', `${i * 80}ms`));
  });
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const show = (el: HTMLElement) => {
    el.classList.add('is-in');
    el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
    if (el.dataset.count) countUp(el);
  };
  if (reduce() || !('IntersectionObserver' in window)) { els.forEach(show); document.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp); return; }
  io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { show(e.target as HTMLElement); io!.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io!.observe(el));
}

function onScroll() {
  const doc = document.documentElement;
  const bar = document.getElementById('progress');
  if (bar) bar.style.transform = `scaleX(${clamp(doc.scrollTop / Math.max(1, doc.scrollHeight - doc.clientHeight))})`;
  document.querySelector('[data-site-header]')?.classList.toggle('is-scrolled', doc.scrollTop > 8);

  const vh = window.innerHeight;
  if (!reduce() && window.innerWidth >= 768) {
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const f = Number(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - vh / 2) * -f).toFixed(1)}px, 0)`;
    });
  }
  document.querySelectorAll<HTMLElement>('.spine').forEach((s) => {
    const r = s.getBoundingClientRect();
    s.style.setProperty('--p', String(clamp((vh * 0.6 - r.top) / r.height)));
  });

  // active section in nav
  const secs = Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));
  if (secs.length) {
    let cur = '';
    secs.forEach((s) => { if (s.getBoundingClientRect().top <= vh * 0.4) cur = s.dataset.section ?? ''; });
    document.querySelectorAll<HTMLElement>('[data-nav]').forEach((a) => {
      if (a.dataset.nav === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  // table of contents on case studies
  const heads = Array.from(document.querySelectorAll<HTMLElement>('.case h2[id]'));
  if (heads.length) {
    let cur = heads[0].id;
    heads.forEach((h) => { if (h.getBoundingClientRect().top <= vh * 0.35) cur = h.id; });
    document.querySelectorAll<HTMLElement>('[data-toc]').forEach((a) => {
      if (a.getAttribute('href') === `#${cur}`) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  ticking = false;
}
const requestTick = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };

function init() {
  // Remembered language: only applies when landing on the English home page.
  try {
    if (location.pathname === '/' && !location.hash && localStorage.getItem('lang') === 'id') { location.replace('/id/'); return; }
  } catch { /* storage unavailable */ }
  initReveal();
  onScroll();
}

if (!(window as any).__motionBound) {
  (window as any).__motionBound = true;
  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const tog = t.closest('[data-theme-toggle]');
    if (tog) {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch { /* ignore */ }
    }
    const sw = t.closest<HTMLElement>('[data-lang-switch]');
    if (sw) { try { localStorage.setItem('lang', sw.dataset.langSwitch ?? 'en'); } catch { /* ignore */ } }
    const f = t.closest<HTMLElement>('[data-filter]');
    if (f) {
      const val = f.dataset.filter;
      document.querySelectorAll<HTMLElement>('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === f)));
      let n = 0;
      document.querySelectorAll<HTMLElement>('[data-category]').forEach((r) => {
        const hide = val !== '__all' && r.dataset.category !== val;
        r.hidden = hide; if (!hide) n++;
      });
      const lbl = document.querySelector<HTMLElement>('[data-count-label]');
      if (lbl) lbl.textContent = (lbl.dataset.template ?? '{n}').replace('{n}', String(n));
    }
    if (t.closest('[data-mobile-menu] a, [data-mobile-menu] button')) document.querySelector<HTMLDetailsElement>('[data-mobile-menu]')?.removeAttribute('open');
  });
  document.addEventListener('astro:page-load', init);
}
if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
