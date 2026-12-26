// Pages live in /pages and index.html lives in the root, so every URL is built here.
// <body data-root=""> on index.html, <body data-root="../"> on pages/*.html
export const ROOT = document.body.dataset.root || '';
const PAGES = ROOT ? '' : 'pages/';

// Resolve an asset path stored in the JSON files (always relative to the site root).
export const url = p => (p && !/^(https?:|mailto:|tel:|data:)/.test(p) ? ROOT + p : p);

export const link = {
  home: ROOT + 'index.html',
  page: name => PAGES + name,
  project: id => `${PAGES}project.html?id=${id}`
};
