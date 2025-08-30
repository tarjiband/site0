import type { RequestHandler } from './$types';
export const GET: RequestHandler = async () => new Response(JSON.stringify({ ok: true, t: Date.now() }), { headers: { 'content-type': 'application/json' } });
