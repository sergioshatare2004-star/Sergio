// Header, navigation, theme switch and footer (shared by every page).
import { $, ext } from '../lib/dom.js';
import { link } from '../lib/paths.js';

const NAV = [['Home', 'home'], ['Projects', 'projects'], ['About', 'about'], ['Skills', 'skills'], ['Experience', 'experience']];
const href = key => (key === 'home' ? link.home : link.page(`${key}.html`));

export function renderLayout({ P }) {
  const page = document.body.dataset.page;
  const current = page === 'project' ? 'projects' : page;

  $('#header').innerHTML = `
    <a class="brand" href="${link.home}">${P.name}</a>
    <nav class="nav" id="nav" aria-label="Main">${NAV.map(([label, key]) => `<a href="${href(key)}"${key === current ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
    <div class="tools">
      <button class="icon-btn" id="theme" aria-label="Switch theme"><i class="fa-solid fa-circle-half-stroke"></i></button>
      <button class="icon-btn menu-btn" id="menu" aria-label="Open menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
    </div><div class="progress" id="prog"></div>`;

  $('#theme').onclick = () => {
    const root = document.documentElement, t = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.classList.add('t-anim');
    root.dataset.theme = t;
    setTimeout(() => root.classList.remove('t-anim'), 600);
    try { localStorage.setItem('theme', t); } catch (e) { }
  };
  $('#menu').onclick = e => {
    const open = $('#nav').classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', open);
    e.currentTarget.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };

  const clock = () => {
    try { return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: P.timezone }).format(new Date()); } catch (e) { return ''; }
  };
  $('#footer').innerHTML = `
    <p class="mute" style="margin-bottom:20px">Have a project in mind?</p>
    <a class="big" href="mailto:${P.email}" data-cursor="Write">${P.email}</a>
    <div class="f-row">
      <span>${P.location}, <span id="clock">${clock()}</span> local time</span>
      <div class="socials">${P.links.map(l => `<a class="icon-btn" href="${l.url}" ${ext} aria-label="${l.label}"><i class="${l.icon}"></i></a>`).join('')}</div>
    </div>
    <p class="mute" style="margin-top:32px;font-size:.9rem">&copy; ${new Date().getFullYear()} ${P.name}</p>`;
  setInterval(() => { $('#clock').textContent = clock(); }, 30000);
}
