import { titleBlock } from '../components/ui.js';

export function render({ D, P, main }) {
  document.title = `Skills | ${P.name}`;
  main.innerHTML = titleBlock('Skills', 'The tools I use to design and build for the web.') +
    `<div class="wrap">${D.skills.map(g => `<div class="block"><h2>${g.group}</h2><ul class="tags">${g.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`;
}
