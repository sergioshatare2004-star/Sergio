import { $$, pad, ext } from '../lib/dom.js';
import { link, url } from '../lib/paths.js';
import { titleBlock } from '../components/ui.js';
import { openLightbox } from '../components/lightbox.js';

export function render({ D, P, projects, main }) {
  const idx = projects.findIndex(x => x.id === new URLSearchParams(location.search).get('id'));
  const p = projects[idx];
  if (!p) {
    main.innerHTML = titleBlock('Project not found') + `<p class="wrap"><a class="btn" href="${link.page('projects.html')}">Back to projects</a></p>`;
    return;
  }
  document.title = `${p.name} | ${P.name}`;
  const agency = D.agencies[p.agency];
  const next = projects.length > 1 ? projects[(idx + 1) % projects.length] : null;
  const gallery = p.gallery || [];
  const host = (p.url || '').replace(/^https?:\/\//, '').replace(/\/$/, '');

  // group images into rows: a wide image alone, regular images in pairs
  const rows = []; let buf = [];
  gallery.forEach((img, i) => {
    if (img.wide) { if (buf.length) { rows.push(buf); buf = []; } rows.push([[img, i]]); }
    else { buf.push([img, i]); if (buf.length === 2) { rows.push(buf); buf = []; } }
  });
  if (buf.length) rows.push(buf);
  const figure = ([img, i]) => `<figure data-cursor="Zoom" data-i="${i}"><div class="shot"><img src="${url(img.src)}" alt="${img.caption}" loading="lazy"></div><figcaption>${img.caption}</figcaption></figure>`;
  const rowHtml = r => `<div class="shots ${r.length === 2 ? 'two' : 'one'}">${r.map(figure).join('')}</div>`;

  const sections = [
    ['The brief', `${p.problem ? `<p class="lead-p">${p.problem}</p>` : ''}<p class="mute">${p.description}</p>`],
    p.challenge && ['The challenge', `<p class="lead-p">${p.challenge}</p>`],
    p.did && p.did.length && ['What I did', `<ol class="did">${p.did.map(x => `<li>${x}</li>`).join('')}</ol>`]
  ].filter(Boolean);
  const perSection = Math.ceil(rows.length / sections.length) || 1;
  const content = sections.map((s, i) =>
    `<section class="sec"><h2><span class="n">${pad(i + 1)}</span>${s[0]}</h2>${s[1]}${rows.slice(i * perSection, (i + 1) * perSection).map(rowHtml).join('')}</section>`).join('');

  main.innerHTML = `
    <div class="wrap page-title"><p class="crumbs"><a href="${link.page('projects.html')}">Projects</a><span>${pad(idx + 1)} / ${pad(projects.length)}</span></p><h1>${p.name}</h1><p class="lead">${p.summary}</p>
      <div class="actions">${p.url ? `<a class="btn" href="${p.url}" ${ext}>Visit site <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}${p.repo ? `<a class="btn ghost" href="${p.repo}" ${ext}><i class="fa-brands fa-github"></i> Repository</a>` : ''}</div></div>
    <div class="wrap">
      <div class="frame" data-cursor="Zoom"><div class="frame-bar"><i></i><i></i><i></i><span>${host}</span></div><img src="${url(p.image)}" alt="${p.name} website screenshot"></div>
      <div class="case">
        <aside class="aside"><div class="card">
          <dl><div><dt>Type</dt><dd>${p.type}</dd></div><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Platform</dt><dd>${p.platform}</dd></div>${agency ? `<div><dt>Agency</dt><dd><a href="${agency.url}" ${ext}>${agency.name}</a></dd></div>` : ''}</dl>
          <p class="lbl">Built with</p><ul class="tags">${p.stack.map(x => `<li>${x}</li>`).join('')}</ul>
        </div></aside>
        <div class="content">${content}</div>
      </div>
    </div>
    ${next ? `<a class="next" href="${link.project(next.id)}" data-cursor="Next"><div class="wrap"><small>Next project</small><strong><span>${next.name}</span><i class="fa-solid fa-arrow-right"></i></strong></div></a>` : ''}`;

  $$('.shots figure').forEach(f => f.onclick = () => { const g = gallery[f.dataset.i]; openLightbox(url(g.src), g.caption); });
  document.querySelector('.frame').onclick = () => openLightbox(url(p.image), p.name);
}
