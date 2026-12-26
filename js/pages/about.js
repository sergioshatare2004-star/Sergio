import { ext } from '../lib/dom.js';
import { titleBlock } from '../components/ui.js';

export function render({ P, main }) {
  document.title = `About | ${P.name}`;
  main.innerHTML = titleBlock('About') + `
    <section class="wrap about">${P.about.map(t => `<p>${t}</p>`).join('')}</section>
    <div class="wrap">
      <div class="block"><h2>Location</h2><p>${P.location}. ${P.availability}, in Peru or abroad.</p></div>
      <div class="block"><h2>Languages</h2><ul class="tags">${P.languages.map(l => `<li>${l}</li>`).join('')}</ul></div>
      <div class="block"><h2>Contact</h2><div><p><a href="mailto:${P.email}">${P.email}</a></p><div class="actions">${P.links.map(l => `<a class="btn ghost" href="${l.url}" ${ext}><i class="${l.icon}"></i> ${l.label}</a>`).join('')}${P.cv ? `<a class="btn" href="${P.cv}" ${ext}><i class="fa-solid fa-download"></i> Download CV</a>` : ''}</div></div></div>
    </div>`;
}
