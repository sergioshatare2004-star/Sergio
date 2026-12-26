// Small DOM helpers and environment flags shared by every module.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const pad = n => String(n).padStart(2, '0');
export const ext = 'target="_blank" rel="noopener"';
export const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
export const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
