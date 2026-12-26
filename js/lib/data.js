// Loads every JSON file in /data and returns them as one object.
import { ROOT } from './paths.js';

const FILES = ['profile', 'skills', 'experience', 'agencies', 'projects'];

export async function loadData() {
  const parts = await Promise.all(FILES.map(async f => {
    const res = await fetch(`${ROOT}data/${f}.json`);
    if (!res.ok) throw new Error(`Could not load data/${f}.json`);
    return res.json();
  }));
  return Object.fromEntries(FILES.map((f, i) => [f, parts[i]]));
}
