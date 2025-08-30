import { writable } from 'svelte/store';

const KEY = 'op_annotations_v1';

function load() {
  if (typeof localStorage === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); }
  catch { return {}; }
}

export const annotations = writable(load());

annotations.subscribe(v => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(KEY, JSON.stringify(v));
  }
});

export function getNote(obj, name, num) {
  return obj?.[name]?.[num]?.note || '';
}

export function setNote(update, name, num, note) {
  update(curr => {
    const next = { ...curr };
    next[name] = next[name] || {};
    next[name][num] = { ...(next[name][num] || {}), note, updatedAt: Date.now() };
    return next;
  });
}


export function setAllForName(update, name, map) {
  update(curr => {
    const next = { ...curr };
    next[name] = map || {};
    return next;
  });
}
