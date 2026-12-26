import { $ } from '../lib/dom.js';
import { link } from '../lib/paths.js';
import { slider, initSlider } from '../components/slider.js';

export function render({ P, projects, main }) {
  document.title = `${P.name} | ${P.role}`;
  main.innerHTML = `
    <section class="wrap hero"><p class="status">${P.availability}</p><h1>${P.headline}</h1><p class="lead">${P.intro}</p></section>
    <section class="feat"><div class="wrap sec-head"><h2>Featured work</h2><a href="${link.page('projects.html')}">All projects</a></div>${slider(projects.filter(p => p.featured))}</section>`;
  initSlider($('.swiper'));
}
