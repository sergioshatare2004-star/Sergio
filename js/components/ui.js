// Markup helpers reused by several pages.
export const titleBlock = (title, sub) =>
  `<div class="wrap page-title"><h1>${title}</h1>${sub ? `<p class="lead">${sub}</p>` : ''}</div>`;
