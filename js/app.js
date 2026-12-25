(async function () {
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const main = $('#main');
  let D;
  try {
    D = await (await fetch('data/data.json')).json();
  } catch (e) {
    main.innerHTML = '<p class="wrap err">Could not load data/data.json. Open the site through a local server, for example VS Code Live Server.</p>';
    return;
  }
  const P = D.profile, projects = D.projects;
  const nav = [['index.html','Home','home'],['projects.html','Projects','projects'],['about.html','About','about'],['skills.html','Skills','skills'],['experience.html','Experience','experience']];
  const cur = page === 'project' ? 'projects' : page;
  const ext = 'target="_blank" rel="noopener"';

  /* header */
  $('#header').innerHTML = `
    <a class="brand" href="index.html">${P.name}</a>
    <nav class="nav" id="nav" aria-label="Main">${nav.map(n => `<a href="${n[0]}"${n[2] === cur ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav>
    <div class="tools">
      <button class="icon-btn" id="theme" aria-label="Switch theme"><i class="fa-solid fa-circle-half-stroke"></i></button>
      <button class="icon-btn menu-btn" id="menu" aria-label="Open menu" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
    </div>`;
  $('#theme').onclick = () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  };
  $('#menu').onclick = e => {
    const open = $('#nav').classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', open);
    e.currentTarget.firstElementChild.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
  };

  /* footer */
  const clock = () => {
    try { return new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: P.timezone }).format(new Date()); } catch (e) { return ''; }
  };
  $('#footer').innerHTML = `
    <p class="mute" style="margin-bottom:20px">Have a project in mind?</p>
    <a class="big" href="mailto:${P.email}">${P.email}</a>
    <div class="f-row">
      <span>${P.location}, <span id="clock">${clock()}</span> local time</span>
      <div class="socials">${P.links.map(l => `<a class="icon-btn" href="${l.url}" ${ext} aria-label="${l.label}"><i class="${l.icon}"></i></a>`).join('')}</div>
    </div>
    <p class="mute" style="margin-top:32px;font-size:.9rem">&copy; ${new Date().getFullYear()} ${P.name}</p>`;
  setInterval(() => { $('#clock').textContent = clock(); }, 30000);

  const titleBlock = (t, sub) => `<div class="wrap page-title"><h1>${t}</h1>${sub ? `<p class="lead">${sub}</p>` : ''}</div>`;
  const find = id => projects.find(p => p.id === id);
  const slide = p => `<a class="slide swiper-slide" href="project.html?id=${p.id}"><div class="shot"><img src="${p.image}" alt="${p.name} website" loading="lazy"></div><h3>${p.name}</h3><p>${p.type} on ${p.platform}</p></a>`;
  const slider = (list) => `<div class="swiper"><div class="swiper-wrapper">${list.map(slide).join('')}</div></div>
    <div class="ctrl"><button class="icon-btn s-prev" aria-label="Previous"><i class="fa-solid fa-arrow-left"></i></button><button class="icon-btn s-next" aria-label="Next"><i class="fa-solid fa-arrow-right"></i></button></div>`;
  const initSlider = () => new Swiper('.swiper', {
    slidesPerView: 1.12, spaceBetween: 20, grabCursor: true, keyboard: true,
    navigation: { prevEl: '.s-prev', nextEl: '.s-next' },
    breakpoints: { 760: { slidesPerView: 2.1 }, 1100: { slidesPerView: 2.5 } }
  });

  /* pages */
  if (page === 'home') {
    document.title = `${P.name} | ${P.role}`;
    main.innerHTML = `
      <section class="wrap hero"><p class="status">${P.availability}</p><h1>${P.headline}</h1><p class="lead">${P.intro}</p></section>
      <section class="feat"><div class="wrap sec-head"><h2>Featured work</h2><a href="projects.html">All projects</a></div>${slider(projects.filter(p => p.featured))}</section>`;
    initSlider();
  }

  if (page === 'projects') {
    document.title = `Projects | ${P.name}`;
    const types = [...new Set(projects.map(p => p.type))];
    main.innerHTML = titleBlock('Projects', 'Stores, corporate sites and landing pages I have built.') + `
      <section class="wrap">
        <div class="filters" role="group" aria-label="Filter by type">${['All', ...types].map((t, i) => `<button class="chip" aria-pressed="${i === 0}" data-t="${t}">${t}</button>`).join('')}</div>
        <div class="list" id="list">${projects.map(p => `<a class="row" href="project.html?id=${p.id}" data-type="${p.type}" data-img="${p.image}"><h3>${p.name}</h3><span class="meta">${p.type}<br>${p.platform}</span><p class="sum">${p.summary}</p></a>`).join('')}</div>
      </section><div class="preview" id="preview"></div>`;
    document.querySelectorAll('.chip').forEach(c => c.onclick = () => {
      document.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
      document.querySelectorAll('.row').forEach(r => r.hidden = c.dataset.t !== 'All' && r.dataset.type !== c.dataset.t);
    });
    const pv = $('#preview');
    document.querySelectorAll('.row').forEach(r => {
      r.onmouseenter = () => { pv.style.backgroundImage = `url(${r.dataset.img})`; pv.classList.add('on'); };
      r.onmouseleave = () => pv.classList.remove('on');
      r.onmousemove = e => { pv.style.transform = `translate(${Math.min(e.clientX + 24, innerWidth - 364)}px,${e.clientY - 100}px)`; };
    });
  }

  if (page === 'project') {
    const p = find(new URLSearchParams(location.search).get('id'));
    if (!p) { main.innerHTML = titleBlock('Project not found') + '<p class="wrap"><a class="btn" href="projects.html">Back to projects</a></p>'; return; }
    document.title = `${p.name} | ${P.name}`;
    const others = projects.filter(x => x.id !== p.id);
    main.innerHTML = `
      <div class="wrap page-title"><p class="mute"><a href="projects.html">Projects</a></p><h1>${p.name}</h1><p class="lead">${p.summary}</p></div>
      <div class="wrap">
        <dl class="facts"><div><dt>Type</dt><dd>${p.type}</dd></div><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Platform</dt><dd>${p.platform}</dd></div>${D.agencies && D.agencies[p.agency] ? `<div><dt>Agency</dt><dd><a href="${D.agencies[p.agency].url}" ${ext}>${D.agencies[p.agency].name}</a></dd></div>` : ''}</dl>
        <img class="cover" src="${p.image}" alt="${p.name} website screenshot">
        <div class="cols"><div><h2>About</h2><p>${p.description}</p></div>${p.challenge ? `<div><h2>Main challenge</h2><p>${p.challenge}</p></div>` : ''}</div>
        <section><h2 style="margin-bottom:16px">Built with</h2><ul class="tags">${p.stack.map(s => `<li>${s}</li>`).join('')}</ul></section>
        <div class="actions" style="margin-top:0">${p.url ? `<a class="btn" href="${p.url}" ${ext}>Visit site <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}${p.repo ? `<a class="btn ghost" href="${p.repo}" ${ext}><i class="fa-brands fa-github"></i> Repository</a>` : ''}</div>
      </div>
      ${others.length ? `<section class="feat" style="margin-top:80px"><div class="wrap sec-head"><h2>More work</h2></div>${slider(others)}</section>` : ''}`;
    if (others.length) initSlider();
  }

  if (page === 'about') {
    document.title = `About | ${P.name}`;
    main.innerHTML = titleBlock('About') + `
      <section class="wrap about">${P.about.map(t => `<p>${t}</p>`).join('')}</section>
      <div class="wrap">
        <div class="block"><h2>Location</h2><p>${P.location}. ${P.availability}, in Peru or abroad.</p></div>
        <div class="block"><h2>Languages</h2><ul class="tags">${P.languages.map(l => `<li>${l}</li>`).join('')}</ul></div>
        <div class="block"><h2>Contact</h2><div><p><a href="mailto:${P.email}">${P.email}</a></p><div class="actions">${P.links.map(l => `<a class="btn ghost" href="${l.url}" ${ext}><i class="${l.icon}"></i> ${l.label}</a>`).join('')}${P.cv ? `<a class="btn" href="${P.cv}" ${ext}><i class="fa-solid fa-download"></i> Download CV</a>` : ''}</div></div></div>
      </div>`;
  }

  if (page === 'skills') {
    document.title = `Skills | ${P.name}`;
    main.innerHTML = titleBlock('Skills', 'The tools I use to design and build for the web.') +
      `<div class="wrap">${D.skills.map(g => `<div class="block"><h2>${g.group}</h2><ul class="tags">${g.items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('')}</div>`;
  }

  if (page === 'experience') {
    document.title = `Experience | ${P.name}`;
    const e = D.experience, A = D.agencies || {};
    const item = x => {
      const a = A[x.agency];
      const projs = (x.projects || []).map(find).filter(Boolean);
      return `<div class="entry"><h3>${x.title}${x.place ? `, ${x.place}` : ''}</h3>${x.period ? `<div class="when">${x.period}</div>` : ''}<p>${x.text}</p>
        ${projs.length ? `<ul class="tags" style="margin-top:16px">${projs.map(p => `<li><a href="project.html?id=${p.id}">${p.name}</a></li>`).join('')}</ul>` : ''}
        ${a ? `<p style="margin-top:16px"><a href="mailto:${a.email}">${a.email}</a><br><a href="tel:${a.tel}">${a.phone}</a></p><div class="socials" style="margin-top:12px">${a.links.map(l => `<a class="icon-btn" href="${l.url}" ${ext} aria-label="${l.label}"><i class="${l.icon}"></i></a>`).join('')}</div>` : ''}</div>`;
    };
    main.innerHTML = titleBlock('Experience') + `<div class="wrap"><div class="block"><h2>Work</h2><div>${e.work.map(item).join('')}</div></div><div class="block"><h2>Education</h2><div>${e.education.map(item).join('')}</div></div></div>`;
  }
})();
