// Page-level motion: headline words, reveal on scroll, progress bar, page transitions.
import { $, $$, reduce } from '../lib/dom.js';

export function initMotion() {
  // headline words rise from a mask
  $$('main h1').forEach(h => {
    const t = h.textContent.trim();
    h.setAttribute('aria-label', t);
    h.innerHTML = t.split(' ').map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
  });

  // reveal on scroll, staggered by position among siblings
  const targets = $$([
    'main .lead', 'main .status', 'main .crumbs', 'main .actions', 'main .sec-head', 'main .filter-row',
    'main .block', 'main .sec', 'main .aside .card', 'main .entry', 'main .slide', 'main .row',
    'main .about p', 'main .next', 'main .ctrl', '#footer .big', '#footer .f-row'
  ].join(','));
  targets.forEach(el => {
    el.classList.add('rv');
    el.style.setProperty('--d', Math.min([...el.parentElement.children].indexOf(el), 6) * 80 + 'ms');
  });
  $$('main .frame, main .shots').forEach(el => el.classList.add('wipe'));
  const animated = $$('.rv,.wipe');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    animated.forEach(el => io.observe(el));
  } else animated.forEach(el => el.classList.add('vis'));

  // scroll progress bar (clamped to 0..1 so it can never overflow the page)
  const prog = $('#prog');
  const update = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${h > 0 ? Math.min(1, Math.max(0, scrollY / h)) : 0})`;
  };
  addEventListener('scroll', update, { passive: true });
  update();

  // fade out before following an internal link
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return;
    if (a.protocol !== location.protocol || a.host !== location.host) return;
    if (a.pathname === location.pathname && a.search === location.search) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => { location.href = a.href; }, reduce ? 0 : 300);
  });
  addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });
}
