import type { RequestHandler } from './$types';
import { getStore } from '@netlify/blobs';

const STORE = 'annotations';
const store = getStore(STORE);
const key = (name:string) => `ann::${encodeURIComponent(name)}`;

export const GET: RequestHandler = async ({ url }) => {
  const name = url.searchParams.get('name');
  if (!name) return new Response('name is required', { status: 400 });
  const json = await store.get(key(name));
  return new Response(json ?? '{}', { headers: { 'content-type': 'application/json' } });
};

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json();
  const { name, updates } = body || {};
  if (!name || !Array.isArray(updates)) return new Response('invalid payload', { status: 400 });
  const k = key(name);
  const current = JSON.parse((await store.get(k)) ?? '{}');
  for (const u of updates) {
    if (typeof u?.num === 'number') current[u.num] = { note: String(u.note ?? ''), updatedAt: Date.now() };
  }
  await store.setJSON(k, current);
  return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } });
};

export const DELETE: RequestHandler = async ({ url }) => {
  const name = url.searchParams.get('name');
  const num = Number(url.searchParams.get('num'));
  if (!name || Number.isNaN(num)) return new Response('invalid query', { status: 400 });
  const k = key(name);
  const current = JSON.parse((await store.get(k)) ?? '{}');
  delete current[num];
  await store.setJSON(k, current);
  return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } });
};
