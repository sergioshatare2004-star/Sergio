import { $, $$, fine, reduce } from '../lib/dom.js';
import { link, url } from '../lib/paths.js';
import { titleBlock } from '../components/ui.js';

export function render({ P, projects, main }) {
  document.title = `Projects | ${P.name}`;
  const types = [...new Set(projects.map(p => p.type))];
  main.innerHTML = titleBlock('Projects', 'Stores, corporate sites and landing pages I have built.') + `
    <section class="wrap">
      <div class="filter-row"><div class="filters" role="group" aria-label="Filter by type">${['All', ...types].map((t, i) => `<button class="chip" aria-pressed="${i === 0}" data-t="${t}">${t}</button>`).join('')}</div><span class="mute count" id="count" aria-live="polite">${projects.length} projects</span></div>
      <div class="list">${projects.map(p => `<a class="row" href="${link.project(p.id)}" data-cursor="View" data-type="${p.type}" data-img="${url(p.image)}"><h3>${p.name}</h3><span class="meta">${p.type}<br>${p.platform}</span><p class="sum">${p.summary}</p></a>`).join('')}</div>
    </section><div class="preview" id="preview"></div>`;

  const rows = $$('.row');
  let timer;
  $$('.chip').forEach(chip => chip.onclick = () => {
    if (chip.getAttribute('aria-pressed') === 'true') return;
    $$('.chip').forEach(c => c.setAttribute('aria-pressed', c === chip));
    clearTimeout(timer);
    rows.forEach(r => { r.classList.remove('in'); r.classList.add('out'); });
    timer = setTimeout(() => {
      let shown = 0;
      rows.forEach(r => {
        r.classList.remove('out', 'rv');
        r.hidden = chip.dataset.t !== 'All' && r.dataset.type !== chip.dataset.t;
        if (!r.hidden) { r.style.setProperty('--d', shown++ * 70 + 'ms'); void r.offsetWidth; r.classList.add('in'); }
      });
      $('#count').textContent = `${shown} ${shown === 1 ? 'project' : 'projects'}`;
    }, reduce ? 0 : 230);
  });

  // image preview that follows the cursor with easing and a slight tilt
  if (!fine) return;
  const pv = $('#preview');
  let tx = 0, ty = 0, px = 0, py = 0, s = .88, on = false;
  const k = reduce ? 1 : .14;
  (function tick() {
    px += (tx - px) * k; py += (ty - py) * k;
    s += ((on ? 1 : .88) - s) * .15;
    const rot = Math.max(-8, Math.min(8, (tx - px) * .06));
    pv.style.transform = `translate(${px}px,${py}px) rotate(${rot}deg) scale(${s})`;
    requestAnimationFrame(tick);
  })();
  rows.forEach(r => {
    r.onpointerenter = e => {
      pv.style.backgroundImage = `url("${r.dataset.img}")`;
      if (!on) { tx = px = e.clientX + 30; ty = py = e.clientY - 110; }
      on = true; pv.classList.add('on');
    };
    r.onpointerleave = () => { on = false; pv.classList.remove('on'); };
    r.onpointermove = e => {
      tx = Math.min(e.clientX + 30, innerWidth - 370);
      ty = Math.max(70, Math.min(e.clientY - 110, innerHeight - 240));
    };
  });
}
