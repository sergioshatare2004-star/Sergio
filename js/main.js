// Entry point: load data, draw the shared layout, render the current page, start the motion.
import { $ } from './lib/dom.js';
import { loadData } from './lib/data.js';
import { renderLayout } from './components/layout.js';
import { initMotion } from './components/motion.js';
import { initCursor } from './components/cursor.js';

const pages = {
  home: () => import('./pages/home.js'),
  projects: () => import('./pages/projects.js'),
  project: () => import('./pages/project.js'),
  about: () => import('./pages/about.js'),
  skills: () => import('./pages/skills.js'),
  experience: () => import('./pages/experience.js')
};

(async function () {
  const main = $('#main');
  let D;
  try {
    D = await loadData();
  } catch (e) {
    main.innerHTML = '<p class="wrap err">Could not load the files in /data. Open the site through a local server, for example VS Code Live Server.</p>';
    return;
  }
  const ctx = { D, P: D.profile, projects: D.projects, main };
  renderLayout(ctx);
  const page = await pages[document.body.dataset.page]();
  page.render(ctx);
  initMotion();
  initCursor();
})();
