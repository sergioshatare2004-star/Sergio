import { ext } from '../lib/dom.js';
import { link } from '../lib/paths.js';
import { titleBlock } from '../components/ui.js';

export function render({ D, P, projects, main }) {
  document.title = `Experience | ${P.name}`;
  const find = id => projects.find(p => p.id === id);
  const item = x => {
    const a = D.agencies[x.agency];
    const projs = (x.projects || []).map(find).filter(Boolean);
    return `<div class="entry"><h3>${x.title}${x.place ? `, ${x.place}` : ''}</h3>${x.period ? `<div class="when">${x.period}</div>` : ''}<p>${x.text}</p>
      ${projs.length ? `<ul class="tags" style="margin-top:16px">${projs.map(p => `<li><a href="${link.project(p.id)}">${p.name}</a></li>`).join('')}</ul>` : ''}
      ${a ? `<p style="margin-top:16px"><a href="mailto:${a.email}">${a.email}</a><br><a href="tel:${a.tel}">${a.phone}</a></p><div class="socials" style="margin-top:12px">${a.links.map(l => `<a class="icon-btn" href="${l.url}" ${ext} aria-label="${l.label}"><i class="${l.icon}"></i></a>`).join('')}</div>` : ''}</div>`;
  };
  main.innerHTML = titleBlock('Experience') + `<div class="wrap"><div class="block"><h2>Work</h2><div>${D.experience.work.map(item).join('')}</div></div><div class="block"><h2>Education</h2><div>${D.experience.education.map(item).join('')}</div></div></div>`;
}
